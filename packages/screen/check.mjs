/** The rules a screen has to follow, without dependencies: the same file runs in Node, in the browser and in the MCP server.
 *  Rules come from rules.json, which npm run maps writes from the contracts and the code. ADR 020. */

const own = (o, k) => Object.hasOwn(o, k);
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

/** Composition, for a tree from code or from JSON. Reports only what is certain: `maybe` holds parts that may not show, `either` parts where one shows.
 *  Node: { type, props, open?, at, slots: Node[], children: Node[], count? } | { maybe: Node[] } | { either: Node[][] } | { text: true }. `open` means some props are unknown. */
export function checkComposition(roots, rules) {
  const problems = [];
  const boundaries = new Set(Object.values(rules).flatMap((r) => r.composition?.ownView ?? []));
  const report = (node, what, fix) => problems.push({ at: node.at, what, fix });

  const visit = (node, parents) => {
    if (node.maybe) return node.maybe.forEach((n) => visit(n, parents));
    if (node.either) return node.either.flat().forEach((n) => visit(n, parents));
    if (!node.type) return;
    const rule = rules[node.type]?.composition ?? {};
    const outer = rule.notInside?.find((p) => parents.includes(p));
    if (outer) report(node, `${node.type} inside ${outer}`, rules[node.type].useInstead?.[`inside ${outer}`] ?? "take one of them out");
    // A parent written by the product may hold the right one, so only a fully known chain is judged.
    const known = parents.every((p) => rules[p] || /^[a-z]/.test(p));
    if (rule.onlyInside && known && !rule.onlyInside.some((p) => parents.includes(p))) report(node, `${node.type} outside ${rule.onlyInside.join(" or ")}`, `put it in ${rule.onlyInside[0]}`);
    if (rule.needsName && !node.open && known && !parents.includes("FormField") && !own(node.props, "aria-label") && !own(node.props, "aria-labelledby"))
      report(node, `${node.type} has no name`, "put it in a FormField, or give it an aria-label");
    for (const [what, { min = 0, max = Infinity }] of Object.entries(rule.limits ?? {})) {
      const count = what === "children" ? (node.children.some((c) => c.maybe || c.either) || node.open ? undefined : node.children.length) : node.props[what]?.length ?? undefined;
      if (typeof count === "number" && (count < min || count > max)) report(node, `${node.type} has ${count} ${what}`, count < min ? `it needs at least ${min}` : `it takes ${max} at most`);
    }
    for (const n of [...node.slots, ...node.children]) visit(n, [...parents, node.type]);
  };
  roots.forEach((n) => visit(n, []));

  // One per view, over every component that declares the same pair: Button and Link share the primary.
  const shown = (nodes, axis, value, views) => nodes.reduce((found, n) => {
    if (n.maybe) { for (const m of n.maybe) views.push(shown([m], axis, value, views)); return found; } // may not show, but is a whole when it does
    if (n.either) return [...found, ...n.either.map((b) => shown(b, axis, value, views)).reduce((a, b) => (b.length > a.length ? b : a), [])];
    if (!n.type) return found;
    const inside = shown([...n.slots, ...n.children], axis, value, views);
    if (boundaries.has(n.type)) { views.push(inside); return found; }
    const rule = rules[n.type];
    const mine = rule?.composition?.onePerView?.[axis] === value && !(n.open && !own(n.props, axis)) && (own(n.props, axis) ? n.props[axis] : rule.props[axis]?.default) === value;
    return [...found, ...(mine ? [n] : []), ...inside];
  }, []);
  for (const pair of new Set(Object.values(rules).flatMap((r) => Object.entries(r.composition?.onePerView ?? {}).map((p) => p.join("="))))) {
    const [axis, value] = pair.split("=");
    const views = [];
    views.push(shown(roots, axis, value, views));
    for (const view of views) for (const extra of view.slice(1)) report(extra, `a second ${extra.type} with ${axis}="${value}" in one view`, "keep one, make the others secondary or tertiary");
  }
  return problems;
}

// Browsers drop tabs, line breaks and control characters from an address, so "java\tscript:" runs too. They go before the test.
const unsafe = (address) => /^(?!https?:|mailto:|tel:)[^/?#]*:/i.test(address.replace(/[\u0000-\u0020\u007f-\u00a0]/g, ""));

/** Checks a screen written as JSON before anything renders. `allow` is what the product offers to this person:
 *  { data: { employees: ["id", "name"] }, actions: ["addPerson"] }. Without it, names of data and actions are not checked. */
export function checkScreen(screen, rules, allow) {
  const problems = [];
  const report = (at, what, fix) => problems.push({ at, what, fix });
  const offered = (names) => (names.length ? `use one of: ${names.join(", ")}` : "the product offers none here");
  if (!isObject(screen) || typeof screen.screen !== "string" || !isObject(screen.root)) return [{ at: "screen", what: "not a screen", fix: 'write { "screen": "Name", "root": { "type": … } }' }];

  const field = (at, data, name) => {
    const fields = allow?.data && own(allow.data, data) ? allow.data[data] : undefined;
    if (fields && !fields.includes(name)) report(at, `no field "${name}" in ${data}`, offered(fields));
  };
  const source = (at, name) => {
    if (typeof name !== "string") return report(at, "the name of the data is missing", "write a name");
    if (allow && !own(allow.data ?? {}, name)) report(at, `no data called "${name}"`, offered(Object.keys(allow.data ?? {})));
  };

  const content = (value, at) => {
    if (typeof value === "string" || typeof value === "number") return { text: true };
    if (isObject(value)) return element(value, at);
    report(at, "neither text nor a component", 'write text or { "type": … }');
    return { text: true };
  };
  const contents = (value, at) => (Array.isArray(value) ? value.map((v, i) => content(v, `${at}[${i}]`)) : [content(value, at)]);

  const address = (value, at) => {
    if (typeof value === "string" && unsafe(value)) report(at, `address "${value}" is not allowed`, "use a page of the product, or https");
  };
  // Lists hold plain values. A component in there would reach React as an object.
  const list = (items, at, keys) => items.forEach((item, i) => {
    const where = `${at}[${i}]`;
    if (keys && !isObject(item)) return report(where, "not an object", `it needs ${keys.join(" and ")}`);
    for (const k of keys ?? []) if (!own(item, k)) report(where, `no ${k}`, `it needs ${keys.join(" and ")}`);
    if (isObject(item)) for (const [k, v] of Object.entries(item)) {
      if (Array.isArray(v)) list(v, `${where}.${k}`);
      else if (isObject(v)) report(`${where}.${k}`, "an object", "lists hold text, numbers and true or false");
      else if (/^(href|src)$/.test(k)) address(v, `${where}.${k}`);
    }
  });

  const element = (node, at) => {
    const { type, props = {}, children, on = {}, bind, filter, ...rest } = node;
    const made = { type, props: isObject(props) ? props : {}, at, slots: [], children: [] };
    for (const k of Object.keys(rest)) report(at, `unknown key "${k}"`, "a component has type, props, children, on, bind and filter");
    if (typeof type !== "string" || !own(rules, type)) { report(at, `no component called ${JSON.stringify(type)}`, "use find_component to see what exists"); return { text: true }; }
    if (!isObject(props) || !isObject(on)) { report(at, "props and on must be objects", "write {} or leave them out"); return made; }
    const allowed = rules[type].props;

    for (const [name, value] of Object.entries(props)) {
      const where = `${at}.${name}`;
      if (!own(allowed, name)) { report(where, `${type} has no prop "${name}"`, offered(Object.keys(allowed).filter((k) => allowed[k].type !== "function"))); continue; }
      const { type: kind, values } = allowed[name];
      if (kind === "node") { made.slots.push(...contents(value, where)); continue; }
      if (kind === "function" || (type === "Table" && name === "rows")) { report(where, `"${name}" comes from the product`, name === "rows" ? 'name the data in "bind"' : `name an action: "on": { "${name}": … }`); continue; }
      if (kind === "any") { report(where, `${name} of ${type} cannot be written as JSON`, "leave it out"); continue; }
      if (values ? !values.includes(value) : kind === "array" ? !Array.isArray(value) : typeof value !== kind) { report(where, `${JSON.stringify(value)} is not a ${name} of ${type}`, values ? offered(values) : `it takes a ${kind}`); continue; }
      if (/^(href|src)$/.test(name)) address(value, where);
      if (kind === "array" && type !== "Table") list(value, where, allowed[name].items);
    }
    for (const [event, action] of Object.entries(on)) {
      if (!/^on[A-Z]/.test(event) || !own(allowed, event)) report(`${at}.on`, `${type} has no event "${event}"`, offered(Object.keys(allowed).filter((k) => /^on[A-Z]/.test(k))));
      else if (allow && !(allow.actions ?? []).includes(action)) report(`${at}.on`, `no action called "${action}"`, offered(allow.actions ?? []));
    }

    // Data: the screen names it, the product fetches it and decides who sees which field.
    if (type === "Table" && bind === undefined) report(at, "Table has no data", '"bind": the name of data the product offers');
    if (bind !== undefined) {
      if (type !== "Table") report(at, `${type} cannot show data`, "only Table takes bind");
      source(at, bind);
      if (Array.isArray(props.columns)) props.columns.forEach((c, i) => {
        if (!isObject(c) || typeof c.key !== "string" || typeof c.header !== "string") return report(`${at}.columns[${i}]`, "a column needs key and header", '{ "key": "name", "header": "Name" }');
        for (const k of Object.keys(c)) if (!["key", "header", "align", "badge"].includes(k)) report(`${at}.columns[${i}]`, `unknown key "${k}"`, "a column has key, header, align and badge");
        if (c.align !== undefined && !["start", "center", "end"].includes(c.align)) report(`${at}.columns[${i}]`, `${JSON.stringify(c.align)} is not an align`, "use one of: start, center, end");
        if (c.badge !== undefined && !(isObject(c.badge) && Object.values(c.badge).every((v) => rules.Badge.props.variant.values.includes(v)))) report(`${at}.columns[${i}]`, "badge needs a variant for each value", '{ "Paid": "success" }');
        field(`${at}.columns[${i}]`, bind, c.key);
      });
    }
    if (filter !== undefined) {
      if (type !== "Select") report(at, `${type} cannot filter data`, "only Select takes filter");
      if (!isObject(filter) || typeof filter.field !== "string") report(at, "filter needs data and field", '{ "data": "employees", "field": "team" }');
      else { source(at, filter.data); field(at, filter.data, filter.field); }
      if (Array.isArray(props.options) && !props.options.some((o) => o?.value === "all")) report(at, "the filter cannot be cleared", 'add the option { "value": "all", "label": "All" }');
    }
    const given = new Set([...Object.keys(props), ...(children === undefined ? [] : ["children"]), ...(type === "Table" ? ["rows", "rowKey"] : []), ...Object.keys(on)]);
    for (const [name, rule] of Object.entries(allowed)) if (rule.required && !given.has(name)) report(at, `${type} needs ${name}`, name === "children" ? "give it content" : rule.type === "function" ? `name an action: "on": { "${name}": … }` : `it takes a ${rule.type}`);
    if (children !== undefined) {
      if (!own(allowed, "children")) report(at, `${type} takes no children`, "use its props");
      else made.children = contents(children, `${at}.children`);
    }
    return made;
  };

  const tree = element(screen.root, "root");
  return [...problems, ...checkComposition([tree], rules)];
}
