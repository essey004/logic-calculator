import { LogicSyntaxError, Token, tokenize } from "./tokeniser";

export type Expr =
  | { kind: "var"; name: string }
  | { kind: "not"; operand: Expr }
  | { kind: "and"; left: Expr; right: Expr }
  | { kind: "or"; left: Expr; right: Expr }
  | { kind: "implies"; left: Expr; right: Expr }
  | { kind: "iff"; left: Expr; right: Expr };

let tokens: Token[] = [];
let pos = 0;

function peek(): Token {
  return tokens[pos];
}

function advance(): Token {
  return tokens[pos++];
}

function parseAtom(): Expr {
  const token = peek();

  if (token.type === "VAR") {
    advance();
    return { kind: "var", name: token.value };
  }

  if (token.type === "LPAREN") {
    advance();
    const inner = parseIff();
    if (peek().type !== "RPAREN") {
      throw new LogicSyntaxError("Expected closing parenthesis", peek().pos);
    }
    advance();
    return inner;
  }

  throw new LogicSyntaxError(`Unexpected token '${token.value}'`, token.pos);
}

function parseNot(): Expr {
  if (peek().type === "NOT") {
    advance();
    const inner = parseNot();
    return { kind: "not", operand: inner };
  }
  return parseAtom();
}

function parseAnd(): Expr {
  let left = parseNot();

  while (peek().type === "AND") {
    advance();
    const right = parseNot();
    left = { kind: "and", left: left, right: right };
  }

  return left;
}

function parseOr(): Expr {
  let left = parseAnd();

  while (peek().type === "OR") {
    advance();
    const right = parseAnd();
    left = { kind: "or", left: left, right: right };
  }

  return left;
}

//right associative
function parseImplies(): Expr {
  const left = parseOr();

  if (peek().type === "IMPLIES") {
    advance();
    const right = parseImplies();
    return { kind: "implies", left: left, right: right };
  }

  return left;
}

//left associative
function parseIff(): Expr {
  let left = parseImplies();

  while (peek().type === "IFF") {
    advance();
    const right = parseImplies();
    left = { kind: "iff", left: left, right: right };
  }

  return left;
}

export function parse(input: string): Expr {
  tokens = tokenize(input);
  pos = 0;
  const expr = parseIff();

  if (peek().type !== "EOF") {
    throw new LogicSyntaxError(`Unexpected token '${peek().value}'`, peek().pos);
  }

  return expr;
}