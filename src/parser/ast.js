/**
 * VladX AST Node Types
 * Definizioni dei nodi dell'Abstract Syntax Tree
 */

class ASTNode {
    constructor(type) {
        this.type = type;
    }
}

// === Programma ===
class Program extends ASTNode {
    constructor(body) {
        super('Program');
        this.body = body;
    }
}

// === Dichiarazioni ===
class VariableDeclaration extends ASTNode {
    constructor(name, value, isConstant = false) {
        super('VariableDeclaration');
        this.name = name;
        this.value = value;
        this.isConstant = isConstant;
    }
}

class FunctionDeclaration extends ASTNode {
    constructor(name, params, body) {
        super('FunctionDeclaration');
        this.name = name;
        this.params = params;
        this.body = body;
    }
}

// === Statements ===
class BlockStatement extends ASTNode {
    constructor(body) {
        super('BlockStatement');
        this.body = body;
    }
}

class IfStatement extends ASTNode {
    constructor(condition, consequent, alternate = null) {
        super('IfStatement');
        this.condition = condition;
        this.consequent = consequent;
        this.alternate = alternate;
    }
}

class WhileStatement extends ASTNode {
    constructor(condition, body) {
        super('WhileStatement');
        this.condition = condition;
        this.body = body;
    }
}

class ForStatement extends ASTNode {
    constructor(init, condition, update, body) {
        super('ForStatement');
        this.init = init;
        this.condition = condition;
        this.update = update;
        this.body = body;
    }
}

class ReturnStatement extends ASTNode {
    constructor(argument) {
        super('ReturnStatement');
        this.argument = argument;
    }
}

class BreakStatement extends ASTNode {
    constructor() {
        super('BreakStatement');
    }
}

class ContinueStatement extends ASTNode {
    constructor() {
        super('ContinueStatement');
    }
}

class ExpressionStatement extends ASTNode {
    constructor(expression) {
        super('ExpressionStatement');
        this.expression = expression;
    }
}

class PrintStatement extends ASTNode {
    constructor(argument) {
        super('PrintStatement');
        this.argument = argument;
    }
}

class TryStatement extends ASTNode {
    constructor(block, handler, finalizer = null) {
        super('TryStatement');
        this.block = block;
        this.handler = handler;
        this.finalizer = finalizer;
    }
}

class CatchClause extends ASTNode {
    constructor(param, body) {
        super('CatchClause');
        this.param = param;
        this.body = body;
    }
}

class ThrowStatement extends ASTNode {
    constructor(argument) {
        super('ThrowStatement');
        this.argument = argument;
    }
}

// === Espressioni ===
class Identifier extends ASTNode {
    constructor(name) {
        super('Identifier');
        this.name = name;
    }
}

class NumericLiteral extends ASTNode {
    constructor(value) {
        super('NumericLiteral');
        this.value = value;
    }
}

class StringLiteral extends ASTNode {
    constructor(value) {
        super('StringLiteral');
        this.value = value;
    }
}

class BooleanLiteral extends ASTNode {
    constructor(value) {
        super('BooleanLiteral');
        this.value = value;
    }
}

class NullLiteral extends ASTNode {
    constructor() {
        super('NullLiteral');
        this.value = null;
    }
}

class ArrayLiteral extends ASTNode {
    constructor(elements) {
        super('ArrayLiteral');
        this.elements = elements;
    }
}

class ObjectLiteral extends ASTNode {
    constructor(properties) {
        super('ObjectLiteral');
        this.properties = properties;
    }
}

class Property extends ASTNode {
    constructor(key, value) {
        super('Property');
        this.key = key;
        this.value = value;
    }
}

class BinaryExpression extends ASTNode {
    constructor(operator, left, right) {
        super('BinaryExpression');
        this.operator = operator;
        this.left = left;
        this.right = right;
    }
}

class UnaryExpression extends ASTNode {
    constructor(operator, argument, prefix = true) {
        super('UnaryExpression');
        this.operator = operator;
        this.argument = argument;
        this.prefix = prefix;
    }
}

class AssignmentExpression extends ASTNode {
    constructor(operator, left, right) {
        super('AssignmentExpression');
        this.operator = operator;
        this.left = left;
        this.right = right;
    }
}

class CallExpression extends ASTNode {
    constructor(callee, args) {
        super('CallExpression');
        this.callee = callee;
        this.arguments = args;
    }
}

class MemberExpression extends ASTNode {
    constructor(object, property, computed = false) {
        super('MemberExpression');
        this.object = object;
        this.property = property;
        this.computed = computed;
    }
}

class ArrowFunction extends ASTNode {
    constructor(params, body) {
        super('ArrowFunction');
        this.params = params;
        this.body = body;
    }
}

class UpdateExpression extends ASTNode {
    constructor(operator, argument, prefix = false) {
        super('UpdateExpression');
        this.operator = operator;
        this.argument = argument;
        this.prefix = prefix;
    }
}

class LogicalExpression extends ASTNode {
    constructor(operator, left, right) {
        super('LogicalExpression');
        this.operator = operator;
        this.left = left;
        this.right = right;
    }
}

class ExportNamedDeclaration {
    constructor(declaration) {
        this.type = 'ExportNamedDeclaration';
        this.declaration = declaration;
    }
}

class ImportDeclaration {
    constructor(specifiers, source) {
        this.type = 'ImportDeclaration';
        this.specifiers = specifiers; // Array di nomi
        this.source = source; // StringLiteral path
    }
}

class ImportSpecifier {
    constructor(imported, local) {
        this.type = 'ImportSpecifier';
        this.imported = imported;
        this.local = local;
    }
}

module.exports = {
    ASTNode,
    Program,
    VariableDeclaration,
    FunctionDeclaration,
    BlockStatement,
    IfStatement,
    WhileStatement,
    ForStatement,
    ReturnStatement,
    BreakStatement,
    ContinueStatement,
    ExpressionStatement,
    PrintStatement,
    TryStatement,
    CatchClause,
    ThrowStatement,
    ExportNamedDeclaration,
    ImportDeclaration,
    ImportSpecifier,
    Identifier,
    NumericLiteral,
    StringLiteral,
    BooleanLiteral,
    NullLiteral,
    ArrayLiteral,
    ObjectLiteral,
    Property,
    BinaryExpression,
    UnaryExpression,
    AssignmentExpression,
    CallExpression,
    MemberExpression,
    ArrowFunction,
    UpdateExpression,
    LogicalExpression
};
