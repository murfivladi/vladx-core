/**
 * VladPM - publish command
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const api = require('../utils/api.js');
const { getVladxJson, getToken } = require('../utils/config.js');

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

function getAllFiles(dir, baseDir = dir, files = []) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        const relativePath = path.relative(baseDir, fullPath);

        // Skip node_modules, vladx_modules, and hidden files
        if (entry.name.startsWith('.') ||
            entry.name === 'node_modules' ||
            entry.name === 'vladx_modules') {
            continue;
        }

        if (entry.isDirectory()) {
            getAllFiles(fullPath, baseDir, files);
        } else {
            files.push({
                path: relativePath,
                content: fs.readFileSync(fullPath, 'utf8')
            });
        }
    }

    return files;
}

async function execute(args) {
    console.log(colorize('\n📦 Pubblicazione pacchetto\n', 'bright'));

    // Check if logged in
    const token = getToken();
    if (!token) {
        console.log(colorize('✗ Devi effettuare il login prima di pubblicare.', 'red'));
        console.log(`Usa ${colorize('vladpm login', 'bright')} per accedere.`);
        process.exit(1);
    }

    // Read vladx.json
    const vladxJson = getVladxJson();
    if (!vladxJson) {
        console.log(colorize('✗ vladx.json non trovato.', 'red'));
        console.log(`Usa ${colorize('vladpm init', 'bright')} per inizializzare il progetto.`);
        process.exit(1);
    }

    console.log(`Nome: ${colorize(vladxJson.name, 'cyan')}`);
    console.log(`Versione: ${colorize(vladxJson.version, 'cyan')}`);

    // Collect all files
    const files = getAllFiles(process.cwd());
    console.log(`File: ${files.length}`);

    // Create package data
    const packageData = {
        name: vladxJson.name,
        version: vladxJson.version,
        description: vladxJson.description || '',
        main: vladxJson.main || 'index.vx',
        keywords: vladxJson.keywords || [],
        author: vladxJson.author || '',
        license: vladxJson.license || 'MIT',
        dependencies: vladxJson.dependencies || {},
        files: files
    };

    // Compress
    const compressed = zlib.gzipSync(JSON.stringify(packageData));
    const base64Data = compressed.toString('base64');

    try {
        console.log('\nPubblicazione in corso...');
        await api.publishPackage({
            name: vladxJson.name,
            version: vladxJson.version,
            description: vladxJson.description,
            main: vladxJson.main,
            keywords: vladxJson.keywords,
            author: vladxJson.author,
            license: vladxJson.license,
            dependencies: vladxJson.dependencies,
            tarball: base64Data
        });

        console.log(colorize(`\n✓ Pubblicato ${vladxJson.name}@${vladxJson.version}`, 'green'));
    } catch (error) {
        console.log(colorize(`\n✗ Pubblicazione fallita: ${error.message}`, 'red'));
        process.exit(1);
    }
}

module.exports = { execute };
