# Tests Results

## Context

Commit: [2656935](https://github.com/ivmartel/jsonqa2md/commit/2656935e475368f46d7ca865b1ce2bb31e6402f0)

Date: Thu Dec 10 2026 17:12:16 GMT+0100 (Central European Standard Time)

Environement: jsdom ^31.0.1

## Summary
Results: 86% (6) ✅ - 14% (1) ❌

Total tests: 7 (skipped: 0, total time: 7ms)

71% (5) tests with requirement(s), 14% (1) test with no requirement, 14% (1) test with bad requirement reference

20% (1 / 5) tested requirements

## Tests details

### math

| Test | Result | Requirement | Code |
| --- | :---: | --- | --- |
| Add int small numbers | ✅ | URS [#JQ2MD-001 (Add two numbers)](/tutorials/user-stories#jq2md-001-add-two-numbers) | [math.test.js:17](/source/vitest/math-test-js/#L17) |
| Add int big numbers | ✅ | URS [#JQ2MD-001 (Add two numbers)](/tutorials/user-stories#jq2md-001-add-two-numbers) | [math.test.js:25](/source/vitest/math-test-js/#L25) |
| Add int zero | ✅ | URS [#JQ2MD-001 (Add two numbers)](/tutorials/user-stories#jq2md-001-add-two-numbers) | [math.test.js:33](/source/vitest/math-test-js/#L33) |
| Add int negative | ✅ | URS [#JQ2MD-001 (Add two numbers)](/tutorials/user-stories#jq2md-001-add-two-numbers) | [math.test.js:40](/source/vitest/math-test-js/#L40) |
| Add float numbers | ❌ | URS [#JQ2MD-001 (Add two numbers)](/tutorials/user-stories#jq2md-001-add-two-numbers) | [math.test.js:49](/source/vitest/math-test-js/#L49) |
| Add two numbers0 | ✅ | ⚠️ No requirement reference | [math.test.js:56](/source/vitest/math-test-js/#L56) |
| Add two numbers1 | ✅ | URS #JQ2MD-002 Add two numbers (⚠️ Unknown) | [math.test.js:63](/source/vitest/math-test-js/#L63) |

## Traceability

### math

| Requirement | Test | Result |
| --- | --- | :---: |
| URS [#JQ2MD-001 (Add two numbers)](/tutorials/user-stories#jq2md-001-add-two-numbers) | Add int small numbers | ✅ |
|  | Add int big numbers | ✅ |
|  | Add int zero | ✅ |
|  | Add int negative | ✅ |
|  | Add float numbers | ❌ |
| URS [#JQ2MD-002 (Substract two numbers)](/tutorials/user-stories#jq2md-002-substract-two-numbers) | ⚠️ No tests |  |
| URS [#JQ2MD-002 (Multiply two numbers)](/tutorials/user-stories#jq2md-002-multiply-two-numbers) | ⚠️ No tests |  |
| URS [#JQ2MD-003 (Multiply two numbers)](/tutorials/user-stories#jq2md-003-multiply-two-numbers) | ⚠️ No tests |  |
| URS [#JQ2MD-004 (Divide two numbers)](/tutorials/user-stories#jq2md-004-divide-two-numbers) | ⚠️ No tests |  |

