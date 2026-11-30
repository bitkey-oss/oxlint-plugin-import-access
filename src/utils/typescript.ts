import type * as Ast from "typescript/unstable/ast";
import type * as Sync from "typescript/unstable/sync";

// TypeScript 7 may be installed as `typescript` or as `@typescript/native` (e.g. alongside TypeScript 6).
async function loadSync(): Promise<[string, typeof Sync]> {
  try {
    return ["@typescript/native", await import("@typescript/native/unstable/sync" as string)];
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code !== "ERR_MODULE_NOT_FOUND" && code !== "ERR_PACKAGE_PATH_NOT_EXPORTED") {
      throw e;
    }
    return ["typescript", await import("typescript/unstable/sync")];
  }
}

const [pkg, sync] = await loadSync();
const ast: typeof Ast = await import(`${pkg}/unstable/ast`);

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
