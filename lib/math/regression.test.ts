import { strict as assert } from "node:assert";
import { test } from "node:test";

import { linearRegression, predict } from "./regression";

test("the fitted line reports residual error and explained variance separately", () => {
  // Residuals are -0.5, 1, -0.5 and the total sum of squares is 2.
  const fit = linearRegression([
    { x: 0, y: 1 },
    { x: 1, y: 3 },
    { x: 2, y: 2 },
  ]);

  assert.deepEqual(fit, { slope: 0.5, intercept: 1.5, mse: 0.5, rSquared: 0.25 });
  assert.equal(predict(3, fit.slope, fit.intercept), 3);
});

test("repeated x coordinates fall back to the mean of the observations", () => {
  const { slope, intercept } = linearRegression([
    { x: 2, y: -3 },
    { x: 2, y: 7 },
  ]);

  assert.equal(slope, 0);
  assert.equal(intercept, 2);
});

test("fewer than two points give an empty fit", () => {
  const empty = { slope: 0, intercept: 0, rSquared: 0, mse: 0 };
  assert.deepEqual(linearRegression([]), empty);
  assert.deepEqual(linearRegression([{ x: 1, y: 2 }]), empty);
});
