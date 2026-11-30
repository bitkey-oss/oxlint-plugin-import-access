import type * as Ast from "typescript/unstable/ast";
import type * as Sync from "typescript/unstable/sync";

// TypeScript 7 may be installed as `typescript`, as `@typescript/native` (e.g. alongside TypeScript 6),
// or replaced by tsrs (a Rust port of TypeScript 7).
const candidates = [
  {
    pkg: "@typescript/native",
    sync: "@typescript/native/unstable/sync",
    ast: "@typescript/native/unstable/ast",
  },
  { pkg: "tsrs", sync: "tsrs/sync", ast: "tsrs/ast" },
  { pkg: "typescript", sync: "typescript/unstable/sync", ast: "typescript/unstable/ast" },
];

// Forces a specific backend instead of picking the first one installed.
const forced = process.env.OXLINT_IMPORT_ACCESS_TS_BACKEND;

async function load(): Promise<[string, typeof Sync, typeof Ast]> {
  const list = forced ? candidates.filter((c) => c.pkg === forced) : candidates;
  if (list.length === 0) {
    throw new Error(
      `Unknown OXLINT_IMPORT_ACCESS_TS_BACKEND: ${forced}. Expected one of: ${candidates.map((c) => c.pkg).join(", ")}`,
    );
  }

  for (const [i, c] of list.entries()) {
    try {
      const sync: typeof Sync = await import(c.sync);
      return [c.pkg, sync, await import(c.ast)];
    } catch (e) {
      const code = (e as { code?: string }).code;
      const notFound = code === "ERR_MODULE_NOT_FOUND" || code === "ERR_PACKAGE_PATH_NOT_EXPORTED";
      if (!notFound || i === list.length - 1) {
        throw e;
      }
    }
  }
  throw new Error("unreachable");
}

const [pkg, sync, ast] = await load();

export const { API } = sync;
export const {
  SyntaxKind,
  isClassDeclaration,
  isExportAssignment,
  isExportDeclaration,
  isFunctionDeclaration,
  isInterfaceDeclaration,
  isSourceFile,
  isTypeAliasDeclaration,
  isVariableStatement,
} = ast;

type UpdateSnapshotParams = Parameters<Sync.API["updateSnapshot"]>[0];

/**
 * tsrs splits TypeScript 7's `updateSnapshot(params)` into `createSnapshot(params)` and `updateSnapshot(base, params)`.
 */
export function updateSnapshot(
  api: Sync.API,
  params: UpdateSnapshotParams,
  base: Sync.Snapshot | undefined,
): Sync.Snapshot {
  if (pkg !== "tsrs") {
    return api.updateSnapshot(params);
  }

  const tsrs = api as any;
  return base ? tsrs.updateSnapshot(base, params) : tsrs.createSnapshot(params);
}
