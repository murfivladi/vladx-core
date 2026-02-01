/**
 * VladPM - run command
 * Esegue script definiti in vladx.json
 */

const { execSync } = require('child_process');
const { getVladxJson } = require('../utils/config.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

async function execute(args) {
    if (args.length === 0) {
        console.error(colorize('✗ Errore: Specificare il nome dello script da eseguire.', 'red'));
        console.log('Uso: vladpm run <script>');
        showScripts();
        process.exit(1);
    }

    const scriptName = args[0];
    const vladxJson = getVladxJson();

    if (!vladxJson) {
        console.error(colorize('✗ Errore: vladx.json non trovato.', 'red'));
        process.exit(1);
    }

    const scripts = vladxJson.scripts || {};
    const command = scripts[scriptName];

    if (!command) {
        console.error(colorize(`✗ Errore: Script "${scriptName}" non trovato in vladx.json.`, 'red'));
        showScripts(scripts);
        process.exit(1);
    }

    console.log(`\n> ${vladxJson.name}@${vladxJson.version} ${scriptName}`);
    console.log(`> ${command}\n`);

    try {
        // Aggiungiamo il path della bin di vladx locale all'ambiente se necessario
        // Ma per ora assumiamo che vladx sia nel path o eseguito tramite node

        execSync(command, {
            stdio: 'inherit',
            env: { ...process.env, PATH: `${process.env.PATH}:${process.cwd()}/node_modules/.bin` }
        });
    } catch (error) {
        process.exit(error.status || 1);
    }
}

function showScripts(scripts) {
    if (!scripts) {
        const vladxJson = getVladxJson();
        scripts = vladxJson ? vladxJson.scripts : null;
    }

    if (scripts && Object.keys(scripts).length > 0) {
        console.log('\nScript disponibili:');
        for (const name of Object.keys(scripts)) {
            console.log(`  - ${colorize(name, 'cyan')}: ${scripts[name]}`);
        }
    }
}

module.exports = { execute };
