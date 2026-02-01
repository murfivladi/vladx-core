/**
 * VladX - Linguaggio di programmazione con sintassi italiana
 * Export pubblici
 */

const { Lexer, Token } = require('./lexer/lexer.js');
const { TokenType, KEYWORDS } = require('./lexer/tokens.js');
const { Parser, ParserError } = require('./parser/parser.js');
const AST = require('./parser/ast.js');
const { Interpreter, Environment } = require('./interpreter/interpreter.js');
const { REPL, startREPL } = require('./repl/repl.js');

module.exports = {
    // Lexer
    Lexer,
    Token,
    TokenType,
    KEYWORDS,

    // Parser
    Parser,
    ParserError,
    AST,

    // Interpreter
    Interpreter,
    Environment,

    // REPL
    REPL,
    startREPL
};
