#!/usr/bin/env node
/** Runs the codemod on what agents really write. */
import assert from "node:assert/strict";
import { transform } from "./other-names.mjs";

const run = (jsx, imports = "Stack, Button, Notice, Dialog as Modal") => {
  const head = `import { ${imports} } from "@nito/react";\n`;
  const r = transform(head + jsx);
  return { ...r, code: r.code.slice(head.length) };
};
assert.equal(run("<Stack spacing={4} alignItems='center' />").code, "<Stack gap={4} align='center' />");
assert.equal(run("<Button color={bad ? 'danger' : 'neutral'} onClick={go}>x</Button>").code, "<Button variant={bad ? 'danger' : 'neutral'} onPress={go}>x</Button>");
assert.equal(run("<Modal isOpen={open} />").code, "<Modal open={open} />", "renamed imports are followed");

const kept = (jsx, why) => { const r = run(jsx); assert.equal(r.code, jsx); assert.match(r.notes.join(), why); };
kept("<Notice severity='error' title='x' />", /no value "error"/);
kept("<Stack justifyContent='space-between' />", /no value "space-between"/);
kept("<Stack spacing={n} />", /Check the value/);
kept("<Stack gap={2} spacing={4} />", /Remove one/);
kept("<Modal onClose={shut} />", /by hand/);
assert.equal(run("<Box color='red' /><div onClick={go} />").code, "<Box color='red' /><div onClick={go} />", "only Nito's components");
assert.match(run("<TextField />", "TextField").notes.join(), /TextField is Input/);
console.log("codemod: 10 cases, 0 problems");
