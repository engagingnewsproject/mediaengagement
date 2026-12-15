# EOS (Equation Operating System) — provenance

Ninja Forms owns this copy. It is not a dependency to update: upstream has had
no release since 2016, and its v3 line is a namespaced, static API that gives
the same results. Record every local change here; this list is what "known
version" means for this folder.

## Origin

- Upstream: `jlawrence11/eos` (Jon Lawrence), https://github.com/jlawrence11/eos
- Version vendored: 2.2.1 (`Parser.php` docblock), the pre-namespace PHP class set
- License: LGPL-2.1, which permits these modifications
- Added to Ninja Forms with the 3.0 merge (2016-03-14)

## Local changes

| Date | Change | Reference |
|------|--------|-----------|
| 2016-03-14 | Removed `\` namespace separators for PHP 5.2 support | 3.0 merge |
| 2017-07-31 | Prefixed classes `NF_EOS_Parser` / `NF_EOS_Stack` to avoid collisions | #2889 |
| 2017-08-03 | Fixed `NF_ESO_Parser` typo that made empty calculations block submission | 833614d2a |
| 2026-12 | Implied `*` after a closing `)` or `]` (`(2)(3)`, `(2)3`, `sqrt(4)sqrt(9)`), with the same precedence as a written `*` | #6865 |
| 2026-12 | Blank equations no longer reuse the previous equation; unfinished equations (`1+`, `(2)*`) throw instead of emitting `Undefined array key` warnings | #6865 |
| 2026-12 | A leading or unary `+` (`+5`, `3++4`, `(+5)`, the shape a blank field leaves in a formula) is skipped, so it gives the same result as before instead of being treated as unfinished | #6865 |

## Keeping server and screen in agreement

The front end solves calculations with `math-expression-evaluator`; this
parser solves them on the server for stored values, emails, and actions.
`tests/includes/Libraries/EOS/fixtures/calculation-formulas.json` is the shared
formula list. PHPUnit (`tests/includes/Libraries/EOS/Issue6865ParserTest.php`)
checks every entry against this parser; Jest
(`src/tests/calculations/issue6865SharedFormulas.test.js`) checks every entry
not marked `"screen": false` against the front-end library. Entries marked
`"screen": false` are formulas the front-end library cannot solve today.
