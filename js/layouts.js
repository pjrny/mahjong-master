export const LAYOUTS = [
  {
    id: 'turtle',
    name: 'Turtle',
    level: 'normal',
    positions: buildTurtleLayout()
  }
];

function buildTurtleLayout() {
  const positions = [];
  
  // Helper function to add rows at a specific z level
  function rows(z, spans) {
    for (const [row, colStart, colEnd] of spans) {
      for (let col = colStart; col <= colEnd; col++) {
        positions.push({ x: 2 * col, y: 2 * row, z });
      }
    }
  }
  
  // z0
  rows(0, [
    [0, 0, 11],
    [1, 2, 9],
    [2, 1, 10],
    [3, 0, 11],
    [4, 0, 11],
    [5, 1, 10],
    [6, 2, 9],
    [7, 0, 11]
  ]);
  
  // Add 3 extra z0 tiles
  positions.push({ x: -2, y: 14, z: 0 });
  positions.push({ x: 24, y: 14, z: 0 });
  positions.push({ x: 26, y: 14, z: 0 });
  
  // z1
  for (let row = 1; row <= 6; row++) {
    for (let col = 3; col <= 8; col++) {
      positions.push({ x: 2 * col, y: 2 * row, z: 1 });
    }
  }
  
  // z2
  for (let row = 2; row <= 5; row++) {
    for (let col = 4; col <= 7; col++) {
      positions.push({ x: 2 * col, y: 2 * row, z: 2 });
    }
  }
  
  // z3
  for (let row = 3; row <= 4; row++) {
    for (let col = 5; col <= 6; col++) {
      positions.push({ x: 2 * col, y: 2 * row, z: 3 });
    }
  }
  
  // z4
  positions.push({ x: 22, y: 14, z: 4 });
  
  return positions;
}

export function getLayout(id) {
  return LAYOUTS.find(layout => layout.id === id) || LAYOUTS[0];
}

export function trimLayout(positions, n) {
  if (positions.length <= n) {
    return [...positions];
  }
  
  // Sort by z ascending, then y ascending, then x ascending
  const sorted = [...positions].sort((a, b) => {
    if (a.z !== b.z) return a.z - b.z;
    if (a.y !== b.y) return a.y - b.y;
    return a.x - b.x;
  });
  
  // Take the first n positions (removes top-most tiles first)
  return sorted.slice(0, n);
}
