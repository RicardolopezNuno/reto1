import test from "node:test";
import assert from "node:assert/strict";

test("fallo intencionado para probar CI", () => {
  assert.equal(1, 2);
});
