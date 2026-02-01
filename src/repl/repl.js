/**
 * VladX REPL
 * Read-Eval-Print Loop interattivo
 */

const readline = require('readline');
const { Lexer } = require('../lexer/lexer.js');
const { Parser } = require('../parser/parser.js');
const { Interpreter } = require('../interpreter/interpreter.js');

const COLORS = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m'
};

function colorize(text, color) {
    return `${COLORS[color]}${text}${COLORS.reset}`;
}

class REPL {
    constructor() {
        this.interpreter = new Interpreter();
        this.history = [];
        this.multilineBuffer = '';
        this.openBraces = 0;
    }

    start() {
        console.log(colorize('\n╔═══════════════════════════════════════════════════╗', 'cyan'));
        console.log(colorize('║', 'cyan') + colorize('         🚀 VladX REPL v1.0.0                      ', 'bright') + colorize('║', 'cyan'));
        console.log(colorize('║', 'cyan') + '   Linguaggio di programmazione con sintassi       ' + colorize('║', 'cyan'));
        console.log(colorize('║', 'cyan') + '   italiana. Digita "aiuto" per la guida.          ' + colorize('║', 'cyan'));
        console.log(colorize('╚═══════════════════════════════════════════════════╝\n', 'cyan'));

        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            prompt: colorize('vladx> ', 'green'),
            historySize: 100
        });

        rl.prompt();

        rl.on('line', (line) => {
            const trimmed = line.trim();

            // Handle special commands
            if (trimmed === 'esci' || trimmed === 'exit') {
                console.log(colorize('\nArrivederci! 👋\n', 'cyan'));
                process.exit(0);
            }

            if (trimmed === 'aiuto' || trimmed === 'help') {
                this.showHelp();
                rl.prompt();
                return;
            }

            if (trimmed === 'pulisci' || trimmed === 'clear') {
                console.clear();
                rl.prompt();
                return;
            }

            if (trimmed === '') {
                rl.prompt();
                return;
            }

            // Handle multiline input
            this.multilineBuffer += line + '\n';
            this.openBraces += (line.match(/{/g) || []).length;
            this.openBraces -= (line.match(/}/g) || []).length;

            if (this.openBraces > 0) {
                rl.setPrompt(colorize('...   ', 'yellow'));
                rl.prompt();
                return;
            }

            // Execute the code
            const code = this.multilineBuffer.trim();
            this.multilineBuffer = '';
            this.openBraces = 0;

            if (code) {
                this.history.push(code);
                this.execute(code);
            }

            rl.setPrompt(colorize('vladx> ', 'green'));
            rl.prompt();
        });

        rl.on('close', () => {
            console.log(colorize('\nArrivederci! 👋\n', 'cyan'));
            process.exit(0);
        });
    }

    execute(code) {
        try {
            const lexer = new Lexer(code);
            const tokens = lexer.tokenize();

            const parser = new Parser(tokens);
            const ast = parser.parse();

            const result = this.interpreter.interpret(ast);

            // Show result if it's not just print statements
            if (result.length === 0 && ast.body.length > 0) {
                const lastStmt = ast.body[ast.body.length - 1];
                if (lastStmt.type === 'ExpressionStatement') {
                    const lexer2 = new Lexer(code);
                    const tokens2 = lexer2.tokenize();
                    const parser2 = new Parser(tokens2);
                    const ast2 = parser2.parse();

                    // Create a fresh interpreter to get the expression value
                    const tempInterpreter = new Interpreter();
                    tempInterpreter.globals = this.interpreter.globals;
                    tempInterpreter.environment = this.interpreter.environment;

                    try {
                        const value = tempInterpreter.evaluate(lastStmt.expression);
                        if (value !== undefined && value !== null) {
                            console.log(colorize('→ ', 'dim') + colorize(this.interpreter.stringify(value), 'yellow'));
                        }
                    } catch (e) {
                        // Ignore
                    }
                }
            }
        } catch (error) {
            console.log(colorize('✗ Errore: ', 'red') + error.message);
        }
    }

    showHelp() {
        console.log(colorize('\n📚 Guida VladX REPL\n', 'bright'));
        console.log(colorize('Comandi REPL:', 'cyan'));
        console.log('  aiuto, help     Mostra questa guida');
        console.log('  pulisci, clear  Pulisce lo schermo');
        console.log('  esci, exit      Esce dal REPL\n');

        console.log(colorize('Sintassi VladX:', 'cyan'));
        console.log('  variabile x = 10     Dichiarazione variabile');
        console.log('  costante PI = 3.14   Dichiarazione costante');
        console.log('  stampa("Ciao!")      Stampa output');
        console.log('  se (cond) { }        Condizionale');
        console.log('  mentre (cond) { }    Ciclo while');
        console.log('  per (init;cond;upd)  Ciclo for');
        console.log('  funzione f(x) { }    Dichiarazione funzione\n');

        console.log(colorize('Operatori logici:', 'cyan'));
        console.log('  e / &&      AND logico');
        console.log('  o / ||      OR logico');
        console.log('  non / !     NOT logico\n');

        console.log(colorize('Valori:', 'cyan'));
        console.log('  vero / falso    Boolean');
        console.log('  nullo           Null\n');
    }
}

function startREPL() {
    const repl = new REPL();
    repl.start();
}

module.exports = { REPL, startREPL };
