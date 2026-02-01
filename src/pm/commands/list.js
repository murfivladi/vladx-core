/**
 * VladPM - list command
 */

const fs = require('fs');
const path = require('path');
const { getVladxJson, getModulesDir } = require('../utils/config.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    cyan: '\x1b[36m',
    dim: '\x1b[2m',
    yellow: '\x1b[33m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

async function execute(args) {
    const modulesDir = getModulesDir();
    const vladxJson = getVladxJson();

    console.log(colorize('\n📦 Pacchetti installati\n', 'bright'));

    if (!fs.existsSync(modulesDir)) {
        console.log(colorize('Nessun pacchetto installato.', 'dim'));
        console.log(`Usa ${colorize('vladpm install <pacchetto>', 'bright')} per installare.\n`);
        return;
    }

    const packages = fs.readdirSync(modulesDir, { withFileTypes: true })
        .filter(d => d.isDirectory())
        .map(d => d.name);

    if (packages.length === 0) {
        console.log(colorize('Nessun pacchetto installato.', 'dim'));
        return;
    }

    const deps = vladxJson?.dependencies || {};

    for (const name of packages) {
        const pkgPath = path.join(modulesDir, name, 'vladx.json');
        let version = '?';
        let description = '';

        if (fs.existsSync(pkgPath)) {
            try {
                const pkgJson = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
                version = pkgJson.version || '?';
                description = pkgJson.description || '';
            } catch (e) {
                // Ignore
            }
        }

        const inDeps = deps[name] ? colorize(' (dipendenza)', 'dim') : '';
        console.log(`  ${colorize(name, 'cyan')}@${version}${inDeps}`);
        if (description && args.includes('-l')) {
            console.log(colorize(`    ${description}`, 'dim'));
        }
    }

    console.log(colorize(`\nTotale: ${packages.length} pacchetti\n`, 'dim'));
}

module.exports = { execute };
