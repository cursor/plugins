import assert from "node:assert/strict";
import { test } from "node:test";
import { readSany } from "../frontends/spec.ts";

for (const position of ["before", "after"]) {
  test(`SANY module references ${position} definitions preserve the root module`, () => {
    const references = `
      <ModuleNodeRef><UID>99</UID></ModuleNodeRef>
      <ModuleNodeRef><UID>1</UID></ModuleNodeRef>
    `;
    const entries = `
      <entry>
        <UID>1</UID>
        <ModuleNode>
          <uniquename>Counter</uniquename>
          <OpDeclNodeRef><UID>2</UID></OpDeclNodeRef>
          <UserDefinedOpKindRef><UID>3</UID></UserDefinedOpKindRef>
        </ModuleNode>
      </entry>
      <entry>
        <UID>2</UID>
        <OpDeclNode><uniquename>x</uniquename><kind>3</kind></OpDeclNode>
      </entry>
      <entry>
        <UID>3</UID>
        <UserDefinedOpKind><uniquename>Init</uniquename><level>1</level></UserDefinedOpKind>
      </entry>
    `;
    const context = position === "before" ? references + entries : entries + references;
    const sany = readSany(`
      <modules><RootModule>Counter</RootModule><context>${context}</context></modules>
    `);
    assert.deepEqual(sany.variables, ["x"]);
    assert.deepEqual([...sany.definitions.keys()], ["x", "Init"]);
    assert.equal(sany.definitions.get("Init")?.tag, "UserDefinedOpKind");
  });
}
