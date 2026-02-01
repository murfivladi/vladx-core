/**
 * VladPM - search command
 */

const api = require('../utils/api.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    cyan: '\x1b[36m',
    dim: '\x1b[2m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

async function execute(args) {
    const query = args.filter(a => !a.startsWith('-')).join(' ');

    if (!query) {
        console.log(colorize('✗ Specificare una query di ricerca.', 'red'));
        console.log('Uso: vladpm search <query>');
        process.exit(1);
    }

    console.log(colorize(`\n🔍 Ricerca: "${query}"\n`, 'bright'));

    try {
        const result = await api.searchPackages(query);
        const packages = result.data.packages || result.data || [];

        if (packages.length === 0) {
            console.log(colorize('Nessun pacchetto trovato.', 'dim'));
            return;
        }

        console.log(`Trovati ${packages.length} pacchetti:\n`);

        for (const pkg of packages) {
            console.log(`${colorize(pkg.name, 'cyan')}@${pkg.version || pkg.latestVersion}`);
            if (pkg.description) {
                console.log(colorize(`  ${pkg.description}`, 'dim'));
            }
            console.log();
        }
    } catch (error) {
        console.log(colorize(`✗ Ricerca fallita: ${error.message}`, 'red'));
        process.exit(1);
    }
}

module.exports = { execute };
