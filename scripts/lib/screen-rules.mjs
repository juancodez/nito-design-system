/** What packages/screen/rules.json holds: every exported component, the props it takes with their kind, and its composition rules. */
import { basename } from "node:path";
import ts from "typescript";

const UNIVERSAL = { id: { type: "string" }, "aria-label": { type: "string" } };

export function screenRules(contracts) {
  const files = contracts.map((c) => `packages/react/${c.name}/${c.name}.tsx`);
  const program = ts.createProgram([...files, "packages/react/css-modules.d.ts"], {
    jsx: ts.JsxEmit.ReactJSX, strict: true, noEmit: true, skipLibCheck: true,
    module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, target: ts.ScriptTarget.ESNext,
  });
  const checker = program.getTypeChecker();
  const kindOf = (type) => {
    const parts = (type.isUnion() ? type.types : [type]).filter((t) => !(t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null)));
    const text = checker.typeToString(type);
    if (/\bReactNode\b|\bReactElement\b/.test(text)) return { type: "node" };
    if (parts.every((t) => t.isStringLiteral() || t.isNumberLiteral())) return { type: "enum", values: parts.map((t) => t.value) };
    if (parts.every((t) => t.flags & ts.TypeFlags.BooleanLike)) return { type: "boolean" };
    if (parts.every((t) => t.getCallSignatures().length)) return { type: "function" };
    if (parts.every((t) => checker.isArrayLikeType(t))) {
      const item = checker.getIndexTypeOfType(parts[0], ts.IndexKind.Number);
      const needed = item && !item.isUnion() && item.flags & ts.TypeFlags.Object ? item.getProperties().filter((p) => !(p.flags & ts.SymbolFlags.Optional)).map((p) => p.name) : [];
      return { type: "array", ...(needed.length && { items: needed }) };
    }
    if (parts.some((t) => t.flags & ts.TypeFlags.StringLike)) return { type: "string" };
    if (parts.every((t) => t.flags & ts.TypeFlags.NumberLike)) return { type: "number" };
    return { type: "any" };
  };
  const rules = {};
  for (const file of files) {
    const contract = contracts.find((c) => c.name === basename(file, ".tsx"));
    const source = program.getSourceFile(file);
    const exportsOf = new Set(checker.getExportsOfModule(checker.getSymbolAtLocation(source)).map((s) => s.name));
    for (const n of source.statements) {
      if (!(ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n)) || !n.name.text.endsWith("Props")) continue;
      const name = n.name.text.slice(0, -5);
      if (!exportsOf.has(name)) continue;
      const main = name === contract.name;
      const type = checker.getTypeAtLocation(n.name);
      const props = { ...UNIVERSAL };
      for (const t of type.isUnion() ? type.types : [type]) for (const p of t.getProperties()) {
        const mine = p.declarations?.some((d) => !d.getSourceFile().fileName.includes("node_modules"));
        // Native attributes count when the contract names them, and for links, whose address is the point.
        if (p.name === "className" || p.name === "style" || (!mine && !(main && contract.props?.[p.name]) && !["href", "children", "placeholder"].includes(p.name))) continue;
        props[p.name] = { ...kindOf(checker.getTypeOfSymbolAtLocation(p, source)), ...(!(p.flags & ts.SymbolFlags.Optional) && { required: true }), ...(main && contract.axes[p.name]?.default !== undefined && { default: contract.axes[p.name].default }) };
      }
      const instead = main && contract.composition?.notInside?.map((o) => [`inside ${o}`, contract.guidance.donts.find((d) => new RegExp(`\\b(inside|within) an? ${o}`, "i").test(d.case))?.useInstead]).filter(([, v]) => v);
      rules[name] = { props, ...(main && contract.composition && { composition: contract.composition }), ...(instead?.length && { useInstead: Object.fromEntries(instead.map(([k, v]) => [k, `use this: ${v}`])) }) };
    }
  }
  return rules;
}
