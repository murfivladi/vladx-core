/**
 * VladX Lexer
 * Tokenizzatore per il linguaggio VladX
 */

const { TokenType, KEYWORDS } = require('./tokens.js');

class Token {
    constructor(type, value, line, column) {
        this.type = type;
        this.value = value;
        this.line = line;
        this.column = column;
    }

    toString() {
        return `Token(${this.type}, "${this.value}", riga:${this.line}, col:${this.column})`;
    }
}

class Lexer {
    constructor(source) {
        this.source = source;
        this.tokens = [];
        this.current = 0;
        this.line = 1;
        this.column = 1;
    }

    peek() {
        if (this.isAtEnd()) return '\0';
        return this.source[this.current];
    }

    peekNext() {
        if (this.current + 1 >= this.source.length) return '\0';
        return this.source[this.current + 1];
    }

    advance() {
        const char = this.source[this.current];
        this.current++;
        if (char === '\n') {
            this.line++;
            this.column = 1;
        } else {
            this.column++;
        }
        return char;
    }

    isAtEnd() {
        return this.current >= this.source.length;
    }

    match(expected) {
        if (this.isAtEnd()) return false;
        if (this.source[this.current] !== expected) return false;
        this.advance();
        return true;
    }

    addToken(type, value) {
        this.tokens.push(new Token(type, value, this.line, this.column));
    }

    skipWhitespaceAndComments() {
        while (!this.isAtEnd()) {
            const char = this.peek();

            if (char === ' ' || char === '\t' || char === '\r' || char === '\n') {
                this.advance();
                continue;
            }

            if (char === '/' && this.peekNext() === '/') {
                while (this.peek() !== '\n' && !this.isAtEnd()) {
                    this.advance();
                }
                continue;
            }

            if (char === '/' && this.peekNext() === '*') {
                this.advance();
                this.advance();
                while (!this.isAtEnd()) {
                    if (this.peek() === '*' && this.peekNext() === '/') {
                        this.advance();
                        this.advance();
                        break;
                    }
                    this.advance();
                }
                continue;
            }

            break;
        }
    }

    readNumber() {
        const startColumn = this.column;
        let value = '';

        while (this.isDigit(this.peek())) {
            value += this.advance();
        }

        if (this.peek() === '.' && this.isDigit(this.peekNext())) {
            value += this.advance();
            while (this.isDigit(this.peek())) {
                value += this.advance();
            }
        }

        this.tokens.push(new Token(TokenType.NUMERO, parseFloat(value), this.line, startColumn));
    }

    readString(quote) {
        const startColumn = this.column;
        const startLine = this.line;
        this.advance();
        let value = '';

        while (!this.isAtEnd() && this.peek() !== quote) {
            if (this.peek() === '\\' && !this.isAtEnd()) {
                this.advance();
                const escaped = this.peek();
                switch (escaped) {
                    case 'n': value += '\n'; break;
                    case 't': value += '\t'; break;
                    case 'r': value += '\r'; break;
                    case '\\': value += '\\'; break;
                    case '"': value += '"'; break;
                    case "'": value += "'"; break;
                    default: value += escaped;
                }
                this.advance();
            } else {
                value += this.advance();
            }
        }

        if (this.isAtEnd()) {
            throw new Error(`Stringa non terminata alla riga ${startLine}`);
        }

        this.advance();
        this.tokens.push(new Token(TokenType.STRINGA, value, startLine, startColumn));
    }

    readIdentifier() {
        const startColumn = this.column;
        let value = '';

        while (this.isAlphaNumeric(this.peek())) {
            value += this.advance();
        }

        const type = KEYWORDS[value.toLowerCase()] || TokenType.IDENTIFICATORE;
        this.tokens.push(new Token(type, value, this.line, startColumn));
    }

    isDigit(char) {
        return char >= '0' && char <= '9';
    }

    isAlpha(char) {
        return (char >= 'a' && char <= 'z') ||
            (char >= 'A' && char <= 'Z') ||
            char === '_' ||
            'àèéìòùÀÈÉÌÒÙ'.includes(char);
    }

    isAlphaNumeric(char) {
        return this.isAlpha(char) || this.isDigit(char);
    }

    scanToken() {
        const char = this.advance();

        switch (char) {
            case '(': this.addToken(TokenType.PARENTESI_APERTA, '('); break;
            case ')': this.addToken(TokenType.PARENTESI_CHIUSA, ')'); break;
            case '{': this.addToken(TokenType.GRAFFA_APERTA, '{'); break;
            case '}': this.addToken(TokenType.GRAFFA_CHIUSA, '}'); break;
            case '[': this.addToken(TokenType.QUADRA_APERTA, '['); break;
            case ']': this.addToken(TokenType.QUADRA_CHIUSA, ']'); break;
            case ',': this.addToken(TokenType.VIRGOLA, ','); break;
            case ';': this.addToken(TokenType.PUNTO_VIRGOLA, ';'); break;
            case '.': this.addToken(TokenType.PUNTO, '.'); break;
            case ':': this.addToken(TokenType.DUE_PUNTI, ':'); break;
            case '?': this.addToken(TokenType.PUNTO_INTERROGATIVO, '?'); break;

            case '+':
                if (this.match('+')) this.addToken(TokenType.INCREMENTA, '++');
                else if (this.match('=')) this.addToken(TokenType.PIU_ASSEGNA, '+=');
                else this.addToken(TokenType.PIU, '+');
                break;

            case '-':
                if (this.match('-')) this.addToken(TokenType.DECREMENTA, '--');
                else if (this.match('=')) this.addToken(TokenType.MENO_ASSEGNA, '-=');
                else this.addToken(TokenType.MENO, '-');
                break;

            case '*': this.addToken(TokenType.MOLTIPLICA, '*'); break;
            case '/': this.addToken(TokenType.DIVIDI, '/'); break;
            case '%': this.addToken(TokenType.MODULO, '%'); break;

            case '=':
                if (this.match('=')) {
                    if (this.match('=')) this.addToken(TokenType.UGUALE_STRETTO, '===');
                    else this.addToken(TokenType.UGUALE, '==');
                } else if (this.match('>')) {
                    this.addToken(TokenType.FRECCIA, '=>');
                } else {
                    this.addToken(TokenType.ASSEGNA, '=');
                }
                break;

            case '!':
                if (this.match('=')) {
                    if (this.match('=')) this.addToken(TokenType.DIVERSO_STRETTO, '!==');
                    else this.addToken(TokenType.DIVERSO, '!=');
                } else {
                    this.addToken(TokenType.NON, '!');
                }
                break;

            case '<':
                if (this.match('=')) this.addToken(TokenType.MINORE_UGUALE, '<=');
                else this.addToken(TokenType.MINORE, '<');
                break;

            case '>':
                if (this.match('=')) this.addToken(TokenType.MAGGIORE_UGUALE, '>=');
                else this.addToken(TokenType.MAGGIORE, '>');
                break;

            case '&':
                if (this.match('&')) this.addToken(TokenType.AND, '&&');
                break;

            case '|':
                if (this.match('|')) this.addToken(TokenType.OR, '||');
                break;

            case '"':
            case "'":
                this.current--;
                this.column--;
                this.readString(char);
                break;

            default:
                if (this.isDigit(char)) {
                    this.current--;
                    this.column--;
                    this.readNumber();
                } else if (this.isAlpha(char)) {
                    this.current--;
                    this.column--;
                    this.readIdentifier();
                } else {
                    this.addToken(TokenType.SCONOSCIUTO, char);
                }
        }
    }

    tokenize() {
        while (!this.isAtEnd()) {
            this.skipWhitespaceAndComments();
            if (!this.isAtEnd()) {
                this.scanToken();
            }
        }

        this.tokens.push(new Token(TokenType.FINE, '', this.line, this.column));
        return this.tokens;
    }
}

module.exports = { Lexer, Token };
