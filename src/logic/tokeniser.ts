export type TokenType = "VAR" | "NOT" | "AND" | "OR" | "IMPLIES" | "IFF" | "RPAREN" | "LPAREN" | "EOF";

export interface Token {
    type: TokenType;
    value: string;
}


export function tokenize(input: string): Token[]{
    const tokens: Token[] = [];

    let position = 0;

    while (position < input.length) {
        const char = input[position];

        //if the character is a whitespace
        if (char === " "){
            position += 1;
            continue
        }
        //checking for variables
        else if (['p', 'q', 's', 'r'].includes(char)){
            tokens.push({ type: "VAR", value: char});
            position +=1;
        }
        //checking for negation
        else if (char === "¬"){
            tokens.push({type: "NOT", value: char});
            position +=1;
        }
        //checking for conjunction
        else if (char === "∧"){
            tokens.push({type: "AND", value: char});
            position+=1;
        }
        //checking for disjunction 
        else if (char === "∨") {
            tokens.push({ type: "OR", value: char });
            position += 1;
        } 
        //checking for conditions
        else if (char === "→") {
            tokens.push({ type: "IMPLIES", value: char });
            position += 1;
        } 
        else if (char === "↔") {
            tokens.push({ type: "IFF", value: char });
            position += 1;
        } 
        //checking for parentheseis
        else if (char === "(") {
            tokens.push({ type: "LPAREN", value: char });
            position += 1;
        } 
        else if (char === ")") {
            tokens.push({ type: "RPAREN", value: char });
            position += 1;
        }
        else{
            throw new LogicSyntaxError(`Unexpected character '${char}'`, position);
        }
    }
    
    tokens.push({type: "EOF", value: ""});
    return tokens;
}

//error case
export class LogicSyntaxError extends Error {
    pos: number;
    constructor(message: string, pos: number){
        super(message);
        this.name = "LogicSyntaxError";
        this.pos = pos;
    }
}
