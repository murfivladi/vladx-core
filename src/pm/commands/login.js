/**
 * VladPM - login command
 */

const readline = require('readline');
const api = require('../utils/api.js');
const { setToken, clearToken, getConfig, getRegistry } = require('../utils/config.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    cyan: '\x1b[36m',
    yellow: '\x1b[33m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

function prompt(question, hidden = false) {
    return new Promise(resolve => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        if (hidden) {
            process.stdout.write(question);
            const stdin = process.stdin;
            stdin.setRawMode(true);
            stdin.resume();
            stdin.setEncoding('utf8');

            let password = '';
            const handler = (char) => {
                if (char === '\n' || char === '\r' || char === '\u0004') {
                    stdin.setRawMode(false);
                    stdin.removeListener('data', handler);
                    console.log();
                    rl.close();
                    resolve(password);
                } else if (char === '\u0003') {
                    process.exit();
                } else if (char === '\u007F' || char === '\b') {
                    if (password.length > 0) {
                        password = password.slice(0, -1);
                        process.stdout.write('\b \b');
                    }
                } else {
                    password += char;
                    process.stdout.write('*');
                }
            };
            stdin.on('data', handler);
        } else {
            rl.question(question, answer => {
                rl.close();
                resolve(answer);
            });
        }
    });
}

async function execute(args) {
    console.log(colorize('\n🔐 Login a VladPM Registry\n', 'bright'));
    console.log(`Registry: ${colorize(getRegistry(), 'cyan')}\n`);

    const isRegister = args.includes('--register') || args.includes('-r');

    if (isRegister) {
        // Registration flow
        const username = await prompt('Username: ');
        const email = await prompt('Email: ');
        const password = await prompt('Password: ', true);
        const confirmPassword = await prompt('Conferma Password: ', true);

        if (password !== confirmPassword) {
            console.log(colorize('\n✗ Le password non corrispondono', 'red'));
            process.exit(1);
        }

        try {
            const result = await api.register(username, email, password);
            console.log(colorize(`\n✓ Registrazione completata! Benvenuto ${username}`, 'green'));

            // Auto-login after registration
            const loginResult = await api.login(username, password);
            setToken(loginResult.data.token, username);
            console.log(colorize('✓ Login automatico eseguito', 'green'));
        } catch (error) {
            console.log(colorize(`\n✗ Registrazione fallita: ${error.message}`, 'red'));
            process.exit(1);
        }
    } else {
        // Login flow
        const username = await prompt('Username: ');
        const password = await prompt('Password: ', true);

        try {
            const result = await api.login(username, password);
            setToken(result.data.token, username);
            console.log(colorize(`\n✓ Login effettuato come ${username}`, 'green'));
        } catch (error) {
            console.log(colorize(`\n✗ Login fallito: ${error.message}`, 'red'));
            console.log(`\nNon hai un account? Usa ${colorize('vladpm login --register', 'bright')}`);
            process.exit(1);
        }
    }
}

async function logout() {
    const config = getConfig();
    if (config.token) {
        const username = config.username || 'utente';
        clearToken();
        console.log(colorize(`✓ Logout effettuato (${username})`, 'green'));
    } else {
        console.log(colorize('Non sei loggato.', 'yellow'));
    }
}

module.exports = { execute, logout };
