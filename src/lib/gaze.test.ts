import assert from "node:assert/strict";
import { test } from "node:test";
import { gazeOffset, MAX_GAZE } from "./gaze.ts";

test("the iris never moves further than its limit", () => {
  for (const [dx, dy] of [[5000, 0], [-900, 700], [0, -3000], [130, 130]]) {
    const { x, y } = gazeOffset(dx, dy, 1);
    assert.ok(Math.hypot(x, y) <= MAX_GAZE + 1e-9);
  }
});

test("a mirrored penguin still looks towards the visitor", () => {
  const right = gazeOffset(500, -200, 1);
  const mirrored = gazeOffset(500, -200, -1);
  assert.ok(right.x > 0);
  assert.equal(mirrored.x, -right.x);
  assert.equal(mirrored.y, right.y);
});

test("a close target moves the iris less, and a target on the eye centres it", () => {
  assert.ok(gazeOffset(20, 0, 1).x < gazeOffset(400, 0, 1).x);
  assert.deepEqual(gazeOffset(0, 0, 1), { x: 0, y: 0 });
});
