// utils/optimizeRoute.js
export const getDistance = (a, b) => {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
};

export const optimizeRoute = (locations) => {
  if (!locations.length) return [];

  const visited = [locations[0]];
  const remaining = [...locations.slice(1)];

  while (remaining.length) {
    const last = visited[visited.length - 1];

    let nearestIndex = 0;
    let minDist = getDistance(last, remaining[0]);

    for (let i = 1; i < remaining.length; i++) {
      const dist = getDistance(last, remaining[i]);
      if (dist < minDist) {
        minDist = dist;
        nearestIndex = i;
      }
    }

    visited.push(remaining[nearestIndex]);
    remaining.splice(nearestIndex, 1);
  }

  return visited;
};