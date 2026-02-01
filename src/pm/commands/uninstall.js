/**
 * VladPM - uninstall command
 */

const fs = require('fs');
const path = require('path');
const {
    getVladxJson,
    saveVladxJson,
    getVladxLock,
    saveVladxLock,
    getModulesDir
} = require('../utils/config.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

async function execute(args) {
    if (args.length === 0) {
        console.log(colorize('✗ Specificare il nome del pacchetto da rimuovere.', 'red'));
        console.log('Uso: vladpm uninstall <pacchetto>');
        process.exit(1);
    }

    const packages = args.filter(a => !a.startsWith('-'));

    console.log(colorize('\n🗑️  Rimozione pacchetti\n', 'bright'));

    for (const name of packages) {
        const modulesDir = getModulesDir();
        const packageDir = path.join(modulesDir, name);

        // Remove from filesystem
        if (fs.existsSync(packageDir)) {
            fs.rmSync(packageDir, { recursive: true });
            console.log(colorize(`  ✓ Rimosso ${name}`, 'green'));
        } else {
            console.log(colorize(`  ⚠ ${name} non installato`, 'yellow'));
        }

        // Update vladx.json
        const vladxJson = getVladxJson();
        if (vladxJson && vladxJson.dependencies && vladxJson.dependencies[name]) {
            delete vladxJson.dependencies[name];
            saveVladxJson(vladxJson);
        }

        // Update lock file
        const lock = getVladxLock();
        if (lock.dependencies && lock.dependencies[name]) {
            delete lock.dependencies[name];
            saveVladxLock(lock);
        }
    }

    console.log();
}

module.exports = { execute };
