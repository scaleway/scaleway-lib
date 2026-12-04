---
'@scaleway/oxlint-config': minor
---

Enable new rules:

- `typescript/no-generated-empty-object-type`
- `typescript/no-unsafe-class-instance-assignment`
- `typescript/no-unsafe-enum-assignment`
- `vitest/padding-around-after-each-blocks`
- `vitest/padding-around-all`
- `vitest/padding-around-before-all-blocks`
- `vitest/padding-around-before-each-blocks`
- `vitest/padding-around-describe-blocks`
- `vitest/padding-around-expect-groups`

All are set to `error`, so code that previously passed may now fail lint until fixed.
