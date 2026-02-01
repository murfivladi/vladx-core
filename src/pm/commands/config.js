/**
 * VladPM - config command
 */

const { getConfig, saveConfig, getRegistry } = require('../utils/config.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    cyan: '\x1b[36m',
    yellow: '\x1b[33m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

async function execute(args) {
    if (args.length === 0) {
        // Show current config
        console.log(colorize('\n⚙️  Configurazione VladPM\n', 'bright'));
        const config = getConfig();
        console.log(`  Registry: ${colorize(config.registry || 'default', 'cyan')}`);
        if (config.username) {
            console.log(`  Utente:   ${colorize(config.username, 'cyan')}`);
        }
        console.log();
        return;
    }

    const subcommand = args[0];

    if (subcommand === 'set') {
        const key = args[1];
        const value = args[2];

        if (!key || !value) {
            console.log(colorize('Uso: vladpm config set <chiave> <valore>', 'yellow'));
            console.log('\nChiavi disponibili:');
            console.log('  registry   URL del registry (es: http://localhost:3000)');
            return;
        }

        const config = getConfig();

        if (key === 'registry') {
            config.registry = value;
            saveConfig(config);
            console.log(colorize(`✓ Registry impostato a: ${value}`, 'green'));
        } else {
            console.log(colorize(`✗ Chiave sconosciuta: ${key}`, 'yellow'));
        }
    } else if (subcommand === 'get') {
        const key = args[1];
        const config = getConfig();

        if (key === 'registry') {
            console.log(getRegistry());
        } else if (key) {
            console.log(config[key] || '');
        } else {
            console.log(JSON.stringify(config, null, 2));
        }
    } else if (subcommand === 'reset') {
        const config = getConfig();
        delete config.registry;
        saveConfig(config);
        console.log(colorize('✓ Configurazione resettata ai valori di default', 'green'));
    } else {
        console.log(colorize(`Sottocomando sconosciuto: ${subcommand}`, 'yellow'));
        console.log('Usa: vladpm config [set|get|reset]');
    }
}

module.exports = { execute };
