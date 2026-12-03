const WHITESPACE = /\s+/;

/**
 * Evaluates an expression written in Reverse Polish Notation.
 *
 * @param postfix The postfix expression, with tokens separated by whitespace.
 * @returns The result of evaluating `postfix`, or `0` if it is empty.
 * @throws {Error} If an operator does not have two values to operate on, or if
 *   the expression has values left over after evaluation.
 *
 * @example
 * ```ts
 * rpn('3 4 +');
 * // => 7
 * ```
 */
export function rpn(postfix: string): number {
  if (postfix.length === 0) {
    return 0;
  }

  // Split into array of tokens
  const tokens = postfix.split(WHITESPACE);

  const stack: number[] = [];

  for (const token of tokens) {
    // Token is a value, push it onto the stack
    if (Number.isNaN(+token)) {
      // Every operation requires two arguments
      if (stack.length < 2) {
        throw new Error('Insufficient values in expression.');
      }

      // Pop two items from the top of the stack and push the result of the
      // operation onto the stack.
      const y = stack.pop();
      const x = stack.pop();
      // biome-ignore lint/security/noGlobalEval: operators are evaluated as JavaScript
      stack.push(eval(`${x}${token} ${y}`));
    } else {
      stack.push(Number.parseFloat(token));
    }
  }

  if (stack.length > 1) {
    throw new Error('Inputted expression has too many values.');
  }

  return stack.pop() as number;
}
