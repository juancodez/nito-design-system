/** Turns the JSX of a file into the tree that checkComposition reads. Only components imported from @nito/react get a name it knows. */
import ts from "typescript";

const LENGTH = /^(padding|margin|gap|rowGap|columnGap|width|height|(min|max)(Width|Height)|inlineSize|blockSize|(min|max)(Inline|Block)Size|inset|top|right|bottom|left|fontSize|borderRadius)/;
const isJsx = (n) => ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n) || ts.isJsxFragment(n);

export function readJsx(file, text) {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const lineOf = (n) => source.getLineAndCharacterOfPosition(n.getStart()).line + 1;
  const names = {};
  for (const s of source.statements) {
    const from = ts.isImportDeclaration(s) && s.moduleSpecifier.text;
    const named = from === "@nito/react" && s.importClause?.namedBindings;
    if (named && ts.isNamedImports(named)) for (const e of named.elements) names[e.name.text] = (e.propertyName ?? e.name).text;
  }

  const styles = [];
  const style = (object) => {
    for (const p of object.properties) {
      if (!ts.isPropertyAssignment(p)) continue;
      const name = p.name.text, v = p.initializer;
      if (ts.isStringLiteralLike(v) && /(?<![\w.-])(?!1px)\d*\.?\d+(px|ms)\b/.test(v.text.replace(/\b0px\b/g, ""))) styles.push({ line: lineOf(p), what: `raw size in an inline style: ${name}: "${v.text}"` });
      else if (ts.isNumericLiteral(v) && Number(v.text) > 1 && LENGTH.test(name)) styles.push({ line: lineOf(p), what: `raw size in an inline style: ${name}: ${v.text}` });
    }
  };

  const outermost = (n, found = []) => {
    if (isJsx(n)) found.push(n); else ts.forEachChild(n, (c) => { outermost(c, found); });
    return found;
  };
  // A page that shows every variant side by side breaks "one per view" on purpose: {/* nito-allow: why */} skips the element after it.
  const children = (nodes) => nodes.flatMap((n, i) => {
    const before = nodes.slice(0, i).findLast((m) => !(ts.isJsxText(m) && !m.text.trim()));
    return before && ts.isJsxExpression(before) && !before.expression && /nito-allow: \S/.test(before.getText()) ? [] : convert(n);
  });
  const convert = (n) => {
    if (!n) return [];
    if (ts.isParenthesizedExpression(n) || ts.isAsExpression(n)) return convert(n.expression);
    if (ts.isJsxText(n)) return n.text.trim() ? [{ text: true }] : [];
    if (ts.isJsxExpression(n)) return convert(n.expression);
    if (ts.isConditionalExpression(n)) return [{ either: [convert(n.whenTrue), convert(n.whenFalse)] }];
    if (ts.isJsxFragment(n)) return children(n.children);
    if (ts.isStringLiteralLike(n) || ts.isNumericLiteral(n)) return [{ text: true }];
    if (!isJsx(n)) return [{ maybe: outermost(n).flatMap(convert) }];
    const open = ts.isJsxElement(n) ? n.openingElement : n;
    const tag = open.tagName.getText();
    // A component of the product keeps a name no rule has, so nothing is claimed about what it does.
    const node = { type: names[tag] ?? (/^[a-z]/.test(tag) ? tag : `(${tag})`), props: {}, open: false, at: lineOf(open), slots: [], children: ts.isJsxElement(n) ? children(n.children) : [] };
    for (const a of open.attributes.properties) {
      if (ts.isJsxSpreadAttribute(a)) { node.open = true; continue; }
      const name = a.name.getText();
      const v = !a.initializer ? true : ts.isJsxExpression(a.initializer) ? a.initializer.expression : a.initializer;
      if (v === true || !v) node.props[name] = true;
      else if (ts.isStringLiteralLike(v)) node.props[name] = v.text;
      else if (ts.isArrayLiteralExpression(v) && !v.elements.some(ts.isSpreadElement)) node.props[name] = [...v.elements];
      else node.props[name] = undefined; // given, value unknown
      if (name === "style" && v !== true && ts.isObjectLiteralExpression(v)) style(v);
      if (v !== true && v && !ts.isStringLiteralLike(v)) node.slots.push(...(isJsx(v) || ts.isConditionalExpression(v) ? convert(v) : [{ maybe: outermost(v).flatMap(convert) }]));
      if (name === "children" && v !== true) node.open = true;
    }
    return [node];
  };
  return { roots: outermost(source).map((n) => convert(n)), styles };
}
