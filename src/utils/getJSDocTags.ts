import type * as ts from "typescript/unstable/ast";

import { SyntaxKind } from "./typescript.js";

export type Tag = {
  name: string;
  text: string;
};

export function getJSDocTags(node: ts.Node): Tag[] | undefined {
  if (!canHaveJsDoc(node)) {
    return undefined;
  }

  return getJsDoc(node).flatMap((jsdoc) => {
    return (
      jsdoc.tags?.map((tag) => {
        return {
          name: tag.tagName.text,
          text: typeof tag.comment === "string" ? tag.comment : tag.comment?.[0].text || "",
        };
      }) ?? []
    );
  });
}

type HasJSDoc =
  | ts.ParameterDeclaration
  | ts.CallSignatureDeclaration
  | ts.ConstructSignatureDeclaration
  | ts.MethodSignatureDeclaration
  | ts.PropertySignatureDeclaration
  | ts.ArrowFunction
  | ts.ParenthesizedExpression
  | ts.SpreadAssignment
  | ts.ShorthandPropertyAssignment
  | ts.PropertyAssignment
  | ts.FunctionExpression
  | ts.LabeledStatement
  | ts.ExpressionStatement
  | ts.VariableStatement
  | ts.FunctionDeclaration
  | ts.ConstructorDeclaration
  | ts.MethodDeclaration
  | ts.PropertyDeclaration
  | ts.GetAccessorDeclaration
  | ts.SetAccessorDeclaration
  | ts.ClassDeclaration
  | ts.ClassExpression
  | ts.InterfaceDeclaration
  | ts.TypeAliasDeclaration
  | ts.EnumMember
  | ts.EnumDeclaration
  | ts.ModuleDeclaration
  | ts.ImportEqualsDeclaration
  | ts.ImportDeclaration
  | ts.NamespaceExportDeclaration
  | ts.ExportAssignment
  | ts.IndexSignatureDeclaration
  | ts.FunctionTypeNode
  | ts.ConstructorTypeNode
  // | ts.JsDocFunctionType
  | ts.ExportDeclaration
  | ts.NamedTupleMember
  | ts.EndOfFile;

function canHaveJsDoc(node: ts.Node): node is HasJSDoc {
  const kind = node.kind;
  switch (kind) {
    case SyntaxKind.Parameter:
    case SyntaxKind.CallSignature:
    case SyntaxKind.ConstructSignature:
    case SyntaxKind.MethodSignature:
    case SyntaxKind.PropertySignature:
    case SyntaxKind.ArrowFunction:
    case SyntaxKind.ParenthesizedExpression:
    case SyntaxKind.SpreadAssignment:
    case SyntaxKind.ShorthandPropertyAssignment:
    case SyntaxKind.PropertyAssignment:
    case SyntaxKind.FunctionExpression:
    case SyntaxKind.LabeledStatement:
    case SyntaxKind.ExpressionStatement:
    case SyntaxKind.VariableStatement:
    case SyntaxKind.FunctionDeclaration:
    case SyntaxKind.Constructor:
    case SyntaxKind.MethodDeclaration:
    case SyntaxKind.PropertyDeclaration:
    case SyntaxKind.GetAccessor:
    case SyntaxKind.SetAccessor:
    case SyntaxKind.ClassDeclaration:
    case SyntaxKind.ClassExpression:
    case SyntaxKind.InterfaceDeclaration:
    case SyntaxKind.TypeAliasDeclaration:
    case SyntaxKind.EnumMember:
    case SyntaxKind.EnumDeclaration:
    case SyntaxKind.ModuleDeclaration:
    case SyntaxKind.ImportEqualsDeclaration:
    case SyntaxKind.ImportDeclaration:
    case SyntaxKind.NamespaceExportDeclaration:
    case SyntaxKind.ExportAssignment:
    case SyntaxKind.IndexSignature:
    case SyntaxKind.FunctionType:
    case SyntaxKind.ConstructorType:
    // case SyntaxKind.JSDocFunctionType:
    case SyntaxKind.ExportDeclaration:
    case SyntaxKind.NamedTupleMember:
    case SyntaxKind.EndOfFile:
      return true;
    default:
      return false;
  }
}

function getJsDoc(node: ts.Node): ts.JSDoc[] {
  if (!node.jsDoc?.length) {
    return [];
  }

  return node.jsDoc.filter((n): n is ts.JSDoc => isJsDoc(n));
}

function isJsDoc(node: ts.Node): node is ts.JSDoc {
  return node.kind === SyntaxKind.JSDoc;
}
