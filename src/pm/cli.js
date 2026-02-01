/**
 * VladPM CLI
 * Package Manager per VladX
 */

const init = require('./commands/init.js');
const login = require('./commands/login.js');
const publish = require('./commands/publish.js');
const install = require('./commands/install.js');
const uninstall = require('./commands/uninstall.js');
const search = require('./commands/search.js');
const list = require('./commands/list.js');
const config = require('./commands/config.js');
const runCmd = require('./commands/run.js');

const VERSION = '1.0.0';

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

function showHelp() {
    console.log(`
${colorize('VladPM', 'bright')} - Package Manager per VladX

${colorize('Uso:', 'cyan')}
  vladpm init                Inizializza un nuovo progetto
  vladpm login               Login al registry
  vladpm logout              Logout dal registry
  vladpm publish             Pubblica il pacchetto
  vladpm install [pkg]       Installa un pacchetto (o tutti da vladx.json)
  vladpm uninstall <pkg>     Rimuove un pacchetto
  vladpm search <query>      Cerca pacchetti
  vladpm list                Lista pacchetti installati
  vladpm run <script>        Esegue uno script definito in vladx.json
  vladpm start               Scorciatoia per "vladpm run start"
  vladpm test                Scorciatoia per "vladpm run test"
  vladpm dev                 Scorciatoia per "vladpm run dev"
  vladpm --help, -h          Mostra questo aiuto
  vladpm --version, -v       Mostra la versione

${colorize('Esempi:', 'cyan')}
  vladpm init
  vladpm install mio-pacchetto
  vladpm publish
`);
}

function showVersion() {
    console.log(`VladPM v${VERSION}`);
}

async function run(args) {
    if (args.length === 0) {
        showHelp();
        return;
    }

    const command = args[0];

    try {
        switch (command) {
            case '--help':
            case '-h':
            case 'help':
                showHelp();
                break;

            case '--version':
            case '-v':
            case 'version':
                showVersion();
                break;

            case 'init':
                await init.execute(args.slice(1));
                break;

            case 'login':
                await login.execute(args.slice(1));
                break;

            case 'logout':
                await login.logout();
                break;

            case 'publish':
                await publish.execute(args.slice(1));
                break;

            case 'install':
            case 'i':
                await install.execute(args.slice(1));
                break;

            case 'uninstall':
            case 'remove':
            case 'rm':
                await uninstall.execute(args.slice(1));
                break;

            case 'search':
                await search.execute(args.slice(1));
                break;

            case 'list':
            case 'ls':
                await list.execute(args.slice(1));
                break;

            case 'config':
                await config.execute(args.slice(1));
                break;

            case 'run':
                await runCmd.execute(args.slice(1));
                break;

            case 'start':
                await runCmd.execute(['start', ...args.slice(1)]);
                break;

            case 'test':
                await runCmd.execute(['test', ...args.slice(1)]);
                break;

            case 'dev':
                await runCmd.execute(['dev', ...args.slice(1)]);
                break;

            default:
                console.error(colorize(`✗ Comando sconosciuto: ${command}`, 'red'));
                console.log('Usa "vladpm --help" per vedere i comandi disponibili.');
                process.exit(1);
        }
    } catch (error) {
        console.error(colorize(`✗ Errore: ${error.message}`, 'red'));
        process.exit(1);
    }
}

module.exports = { run };
