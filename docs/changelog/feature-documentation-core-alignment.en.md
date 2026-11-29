# Documentation and Host Contracts

**Feature Branch:** feature-documentation-core-alignment

## Shared Contributor Structure

Contributor guidance follows the merged X SSO baseline, with module-specific requirements kept in its own section. Authoring scaffolds and documentation validation use the same role-specific structure. XML formatting uses four-space indentation without changing translation values. Route metadata validation requires explicit path and access descriptors; existing module-specific safety checks remain in place.

## Role-Specific Authoring Templates

Contributor scaffolds identify README, USAGE and TECHNICAL in their titles and visible authoring prompts. Each section explains its own audience and required content. Validation rejects unfilled authoring markers in published documentation, including comments and code examples; tests also reject repeated or incorrectly typed template guidance.

## Component-Specific Documentation

The Info, Usage and Technical views describe this module’s actual tasks, setup, public interfaces and operational limits in all four supported languages. Usage includes concrete procedures and expected results; Technical identifies administrator fields, installed command syntax and owned source files. Marketplace links resolve into the same bundle. Validation rejects stock filler and checks documented fields and commands against the manifest and real CLI registration.

## Structured documentation

Info, Usage and Technical are complete localized document families declared by the module manifest. User introductions, practical procedures and current API/configuration contracts have separate views. Strict layout, reference and filename checks run in the standalone suite and CI. Source-file links follow the default branch; changelog labels retain concise commit references.

## Gateway diagnostics

Runtime diagnostics follow the host logging gateway and its output policy. Command reports use terminal streams, and a native-console guard checks module JavaScript, including aliases and computed access. Existing provider ownership, authorization and tutorial completion identities are preserved.

## Reports Fit Compact Screens

Report rows use Composer’s compact presentation to place event bars below labels and counts. Totals and filters wrap, and fixed-proportion event tables allow timestamps to wrap on narrow screens while preserving host typography and theme settings.

## Descriptive bindings

Syntax-tree naming validation scans JavaScript and TypeScript source, tooling, tests and fixtures without baselines or per-file exemptions. It checks runtime bindings, signature labels, private members, owned composite type names and methods. Conventional short forms remain valid as direct names such as `db`, `this.db`, `args` and LDAP `dn`. Composites expand non-unit abbreviations, including names inherited from upstream: `DatabaseExecutor`, `KeyringDatabaseExecutor`, `createDatabaseExecutor`, `baseDistinguishedName` and `registerStaticDirectory`. Opaque shorthand, numbered placeholders and consumed ignored bindings fail validation. Unused, unexported `_`, `id` and arithmetic `i`/`j`/`k` counters retain their defined roles; generic type parameters, canonical dependency/platform names and public payload keys retain their contracts. Owned API declarations, imports, exports and callers use one consistent name; naming-only aliases, including type aliases, fail validation. Regression fixtures protect the direct/composite distinction and canonical platform APIs. Localized technical manuals, contributor guidance, module versions, lockfiles and packaged hashes are synchronized. Measurement-unit tokens such as `ms`, `sec`, `px`, `rad` and `deg` stay abbreviated inside composites; timing and pixel expansions are restored to forms such as `INVITE_EXPIRY_MS`, `timeoutMs` and `widthPx`. Regression fixtures enforce the unit exception without admitting opaque neighboring words.

## Commits

- [3e91917](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/3e9191776d8df2cb1a3e0f57b18efd76a124b894)
- [5cf0109](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/5cf0109d1f912d473d87a82758ac2aca033a8ddf)
- [278e8c9](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/278e8c9371ad3dd631671314d29ef1fce8b541c3)
- [9ae1d59](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/9ae1d590121911358a6a7aa6666d1b8e5f3299b7)
- [c0cf61b](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/c0cf61b731fc0a709e187fef06067d98b9375aee)
- [d6f2060](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/d6f2060e9b2c06821febc6bc94fc4798b5f4cae2)
- [44c7fc6](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/44c7fc6b349718ccee1fc1e8f63f29479a0474a5)
- [53ed596](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/53ed596f1fcaede0f2ba17699167e74bc9d73aa4)
- [7809a08](https://github.com/Cognis-Labs-HQ/cognis-module-analytics/commit/7809a089fc4a7f221b5b8b467df5e4c5b417705f)
