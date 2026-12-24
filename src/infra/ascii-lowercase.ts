/**
 * Convert only ASCII uppercase letters (U+0041..U+005A) to lowercase.
 *
 * This follows the WHATWG Infra Standard's ASCII-lowercase algorithm.
 * It deliberately does not perform Unicode case folding or locale-sensitive
 * lowercasing.
 *
 * @see https://infra.spec.whatwg.org/#ascii-lowercase
 */
export function asciiLowercase(input: string): string {
  let output = "";

  for (let index = 0; index < input.length; index += 1) {
    const code = input.charCodeAt(index);

    output += code >= 0x41 && code <= 0x5a
      ? String.fromCharCode(code + 0x20)
      : input[index];
  }

  return output;
}
