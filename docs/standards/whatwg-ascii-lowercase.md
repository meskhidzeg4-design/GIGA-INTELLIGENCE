# WHATWG Infra — ASCII lowercase

**Implementation:** `src/infra/ascii-lowercase.ts`  
**Tests:** `tests/infra/ascii-lowercase.test.ts`  
**Normative reference:** https://infra.spec.whatwg.org/#ascii-lowercase

## Behavior

The algorithm replaces each ASCII uppercase code point, U+0041 through U+005A
(`A`–`Z`), with the corresponding lowercase code point by adding 0x20.
Every other code point is left unchanged.

This is intentionally narrower than JavaScript's `String.prototype.toLowerCase()`:
it does not perform Unicode case mapping, Unicode case folding, or
locale-sensitive conversion.

## Ownership

- Repository: `meskhidzeg4-design/Giga`
- Code owner: `@meskhidzeg4-design`
- Owner name supplied for project governance: Giorgi Meskhidze

The repository's existing `.github/CODEOWNERS` entry assigns all paths to
`@meskhidzeg4-design`.

## Verification

The tests cover the full ASCII uppercase range, unchanged lowercase/digits/
punctuation, non-ASCII characters, mixed input, and the empty string.

Run in a Node.js version with built-in TypeScript type stripping:

```sh
node --test tests/infra/ascii-lowercase.test.ts
```
