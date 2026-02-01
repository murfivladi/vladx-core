/**
 * VladPM - init command
 * Inizializza un nuovo progetto VladX
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { VLADX_JSON, saveVladxJson, saveVladxLock } = require('../utils/config.js');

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

function prompt(question) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise(resolve => {
        rl.question(question, answer => {
            rl.close();
            resolve(answer);
        });
    });
}

async function execute(args) {
    const cwd = process.cwd();
    const existingJson = path.join(cwd, VLADX_JSON);

    if (fs.existsSync(existingJson) && !args.includes('-y') && !args.includes('--yes')) {
        const overwrite = await prompt(colorize('vladx.json già esiste. Sovrascrivere? (s/N): ', 'yellow'));
        if (overwrite.toLowerCase() !== 's' && overwrite.toLowerCase() !== 'si') {
            console.log('Operazione annullata.');
            return;
        }
    }

    console.log(colorize('\n📦 Inizializzazione nuovo progetto VladX\n', 'bright'));

    let packageData;

    if (args.includes('-y') || args.includes('--yes')) {
        // Default values
        const dirName = path.basename(cwd);
        packageData = {
            name: dirName,
            version: '1.0.0',
            description: '',
            main: 'index.vx',
            scripts: {
                start: 'vladx index.vx',
                test: 'vladx test.vx'
            },
            keywords: [],
            author: '',
            license: 'MIT',
            dependencies: {}
        };
    } else {
        const dirName = path.basename(cwd);

        const name = await prompt(`Nome pacchetto: (${dirName}) `) || dirName;
        const version = await prompt('Versione: (1.0.0) ') || '1.0.0';
        const description = await prompt('Descrizione: ') || '';
        const main = await prompt('Entry point: (index.vx) ') || 'index.vx';
        const author = await prompt('Autore: ') || '';
        const license = await prompt('Licenza: (MIT) ') || 'MIT';
        const keywordsStr = await prompt('Keywords (separate da virgola): ') || '';
        const keywords = keywordsStr ? keywordsStr.split(',').map(k => k.trim()).filter(k => k) : [];

        packageData = {
            name,
            version,
            description,
            main,
            scripts: {
                start: `vladx ${main}`,
                test: 'vladx test.vx'
            },
            keywords,
            author,
            license,
            dependencies: {}
        };
    }

    // Save vladx.json
    saveVladxJson(packageData);
    console.log(colorize(`\n✓ Creato ${VLADX_JSON}`, 'green'));

    // Create empty vladx-lock.json
    saveVladxLock({
        lockfileVersion: 1,
        requires: true,
        dependencies: {}
    });
    console.log(colorize('✓ Creato vladx-lock.json', 'green'));

    // Create main file if it doesn't exist
    const mainFile = path.join(cwd, packageData.main);
    if (!fs.existsSync(mainFile)) {
        fs.writeFileSync(mainFile, `// ${packageData.name} - Entry Point
// Scrivi il tuo codice VladX qui

stampa("Ciao da ${packageData.name}!");
`);
        console.log(colorize(`✓ Creato ${packageData.main}`, 'green'));
    }

    console.log(colorize('\n✨ Progetto inizializzato con successo!\n', 'cyan'));
    console.log('Prossimi passi:');
    console.log(`  1. Modifica ${colorize(packageData.main, 'bright')}`);
    console.log(`  2. Esegui con ${colorize('vladx ' + packageData.main, 'bright')}`);
    console.log(`  3. Pubblica con ${colorize('vladpm publish', 'bright')}`);
    console.log();
}

module.exports = { execute };
