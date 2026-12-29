import { strict as assert } from "node:assert";
import { test } from "node:test";

import { assignClusters, kMeansStep } from "./clustering";

test("points at equal distance stay with the first centroid", () => {
  const centroids = [
    { x: 1, y: 0 },
    { x: 1, y: 4 },
  ];
  const points = [
    { x: 1, y: 2 },
    { x: 1, y: 3 },
  ];

  assert.deepEqual(assignClusters(points, centroids), [
    { x: 1, y: 2, cluster: 0 },
    { x: 1, y: 3, cluster: 1 },
  ]);
});

test("k-means recomputes both coordinates and stops when the centres stabilise", () => {
  const first = kMeansStep({
    points: [
      { x: 0, y: 0, cluster: 1 },
      { x: 2, y: 4, cluster: 1 },
      { x: 10, y: 8, cluster: 0 },
    ],
    centroids: [
      { x: 0, y: 0, cluster: 0 },
      { x: 10, y: 10, cluster: 1 },
    ],
    iteration: 0,
    converged: false,
  });

  assert.deepEqual(first.centroids, [
    { x: 1, y: 2, cluster: 0 },
    { x: 10, y: 8, cluster: 1 },
  ]);
  assert.equal(first.converged, false);
  const second = kMeansStep(first);
  assert.equal(second.converged, true);
  assert.equal(second.iteration, 2);
});
