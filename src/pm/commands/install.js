/**
 * VladPM - install command
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const api = require('../utils/api.js');
const {
    getVladxJson,
    saveVladxJson,
    getVladxLock,
    saveVladxLock,
    ensureModulesDir,
    getModulesDir
} = require('../utils/config.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    cyan: '\x1b[36m',
    yellow: '\x1b[33m',
    dim: '\x1b[2m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

async function installPackage(name, version = 'latest', save = true) {
    console.log(colorize(`  ⬇ ${name}${version !== 'latest' ? '@' + version : ''}`, 'dim'));

    try {
        // Fetch package info
        const result = await api.getPackage(name);
        const pkg = result.data;

        if (!pkg) {
            throw new Error(`Pacchetto "${name}" non trovato`);
        }

        // Get version to install
        const versionToInstall = version === 'latest'
            ? pkg.latestVersion || pkg.version
            : version;

        // Get package tarball
        const versionData = await api.getPackageVersion(name, versionToInstall);

        if (!versionData.data || !versionData.data.tarball) {
            throw new Error(`Versione ${versionToInstall} non trovata per ${name}`);
        }

        // Decompress tarball
        const compressed = Buffer.from(versionData.data.tarball, 'base64');
        const decompressed = zlib.gunzipSync(compressed);
        const packageContent = JSON.parse(decompressed.toString());

        // Create package directory
        const modulesDir = ensureModulesDir();
        const packageDir = path.join(modulesDir, name);

        if (fs.existsSync(packageDir)) {
            fs.rmSync(packageDir, { recursive: true });
        }
        fs.mkdirSync(packageDir, { recursive: true });

        // Extract files
        for (const file of packageContent.files || []) {
            const filePath = path.join(packageDir, file.path);
            const dirPath = path.dirname(filePath);

            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
            }

            fs.writeFileSync(filePath, file.content);
        }

        // Create package vladx.json in module folder
        const moduleVladx = {
            name: packageContent.name,
            version: packageContent.version,
            description: packageContent.description,
            main: packageContent.main,
            dependencies: packageContent.dependencies
        };
        fs.writeFileSync(
            path.join(packageDir, 'vladx.json'),
            JSON.stringify(moduleVladx, null, 2)
        );

        // Update vladx.json if --save
        if (save) {
            const vladxJson = getVladxJson() || { dependencies: {} };
            if (!vladxJson.dependencies) vladxJson.dependencies = {};
            vladxJson.dependencies[name] = `^${versionToInstall}`;
            saveVladxJson(vladxJson);
        }

        // Update lock file
        const lock = getVladxLock();
        if (!lock.dependencies) lock.dependencies = {};
        lock.dependencies[name] = {
            version: versionToInstall,
            resolved: `${name}@${versionToInstall}`,
            integrity: Buffer.from(compressed).toString('base64').slice(0, 64)
        };
        saveVladxLock(lock);

        console.log(colorize(`  ✓ ${name}@${versionToInstall}`, 'green'));

        // Install dependencies
        if (packageContent.dependencies) {
            for (const [depName, depVersion] of Object.entries(packageContent.dependencies)) {
                await installPackage(depName, depVersion.replace(/[\^~]/, ''), false);
            }
        }

        return { name, version: versionToInstall };
    } catch (error) {
        console.log(colorize(`  ✗ ${name}: ${error.message}`, 'red'));
        throw error;
    }
}

async function execute(args) {
    console.log(colorize('\n📦 Installazione pacchetti\n', 'bright'));

    if (args.length === 0) {
        // Install all from vladx.json
        const vladxJson = getVladxJson();
        if (!vladxJson) {
            console.log(colorize('✗ vladx.json non trovato.', 'red'));
            console.log(`Usa ${colorize('vladpm init', 'bright')} per inizializzare.`);
            process.exit(1);
        }

        const deps = vladxJson.dependencies || {};
        const depCount = Object.keys(deps).length;

        if (depCount === 0) {
            console.log('Nessuna dipendenza da installare.');
            return;
        }

        console.log(`Installazione di ${depCount} dipendenze...\n`);

        let installed = 0;
        let failed = 0;

        for (const [name, version] of Object.entries(deps)) {
            try {
                await installPackage(name, version.replace(/[\^~]/, ''), false);
                installed++;
            } catch (e) {
                failed++;
            }
        }

        console.log(`\n${colorize(`✓ ${installed} pacchetti installati`, 'green')}`);
        if (failed > 0) {
            console.log(colorize(`✗ ${failed} pacchetti falliti`, 'red'));
        }
    } else {
        // Install specific packages
        const saveDev = args.includes('--save-dev') || args.includes('-D');
        const packages = args.filter(a => !a.startsWith('-'));

        for (const pkg of packages) {
            const [name, version] = pkg.split('@');
            try {
                await installPackage(name, version || 'latest', true);
            } catch (e) {
                // Error already logged
            }
        }
    }

    console.log();
}

module.exports = { execute, installPackage };
