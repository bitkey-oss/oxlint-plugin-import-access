# oxlint-plugin-import-access

> [!NOTE]
> This is not an officially supported product of Bitkey, Inc.

Port of [uhyo/eslint-plugin-import-access](https://github.com/uhyo/eslint-plugin-import-access) for Oxlint powered by TypeScript 7 (typescript-go).

It uses the TypeScript 7 API directly instead of the typescript-eslint API.

It targets Oxlint so we can get better performance.

## Installation

```shell
npm add -D oxlint-plugin-import-access
```

TypeScript 7.1 or later is required as `typescript`. If you need to keep an older `typescript`, install TypeScript 7.1 or later as `@typescript/native` instead:

```shell
npm add -D @typescript/native@npm:typescript@^7.1.0
```

[tsrs](https://github.com/oxc-project/tsrs) is also supported. It is used instead of `typescript` when installed.

When more than one of them is installed, the first one found in the order `tsrs`, `@typescript/native`, `typescript` is used.
Set `OXLINT_IMPORT_ACCESS_TS_BACKEND` to one of them to choose it explicitly.

### Oxlint Configuration

```ts
export default defineConfig({
  jsPlugins: ["oxlint-plugin-import-access"],
  rules: {
    "import-access/jsdoc": "error",
  },
});
```

For more information, refer to the [upstream documentation](https://github.com/uhyo/eslint-plugin-import-access#readme).

## Options

In addition to the [upstream options](https://github.com/uhyo/eslint-plugin-import-access#options), this plugin provides the following options specific to this Oxlint port.

### `projects`

Type: `string[]`

Array of paths to `tsconfig.json` files. When specified, only these projects are loaded as TypeScript projects instead of auto-discovering `tsconfig.json` files under the current working directory.

Relative paths are resolved from the current working directory.

Use this option when auto-discovery is too slow or picks up unwanted tsconfig files.

```ts
export default defineConfig({
  jsPlugins: ["oxlint-plugin-import-access"],
  rules: {
    "import-access/jsdoc": [
      "error",
      {
        projects: ["packages/foo/tsconfig.json", "packages/bar/tsconfig.json"],
      },
    ],
  },
});
```

## Performance

Tested this plugin in a large project with ~6,800 files and ~1,300,000 LOC, on MacBook Pro with M3 Pro chip.
Each time is the mean of 10 runs with only `import-access/jsdoc` enabled and every other rule disabled.
ESLint was run with typescript-eslint 8.76.0 and TypeScript 6.0.3.

| Linter                                                  | Time         | Δ                   |
| ------------------------------------------------------- | ------------ | ------------------- |
| ESLint + uhyo/eslint-plugin-import-access               | 25.70 sec    | -                   |
| Oxlint + oxlint-plugin-import-access (TypeScript 7.1.2) | 7.06 sec     | 3.64x (-72.53%)     |
| Oxlint + oxlint-plugin-import-access (tsrs 7.1.0)       | **5.73 sec** | **4.49x** (-77.70%) |

## Limitation

- This plugin doesn't provide a plugin for the TypeScript Language Service.
