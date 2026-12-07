export const LAYOUTS = [
  {
    id: 'turtle',
    name: 'Turtle',
    level: 'normal',
    positions: buildTurtleLayout()
  },
  {
    id: 'easy-rows',
    name: 'Easy Rows',
    level: 'easy',
    positions: buildEasyRowsLayout()
  },
  {
    id: 'pyramid',
    name: 'Pyramid',
    level: 'easy',
    positions: buildPyramidLayout()
  },
  {
    id: 'fortress',
    name: 'Fortress',
    level: 'hard',
    positions: buildFortressLayout()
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

function buildEasyRowsLayout() {
  const positions = [];
  
  // Helper function to add rows at a specific z level
  function rows(z, spans) {
    for (const [row, colStart, colEnd] of spans) {
      for (let col = colStart; col <= colEnd; col++) {
        positions.push({ x: 2 * col, y: 2 * row, z });
      }
    }
  }
  
  // z0 only, 5 rows x 8 columns (cols 0..7) = 40 tiles
  rows(0, [
    [0, 0, 7],
    [1, 0, 7],
    [2, 0, 7],
    [3, 0, 7],
    [4, 0, 7]
  ]);
  
  return positions;
}

function buildPyramidLayout() {
  const positions = [];
  
  // Helper function to add rows at a specific z level
  function rows(z, spans) {
    for (const [row, colStart, colEnd] of spans) {
      for (let col = colStart; col <= colEnd; col++) {
        positions.push({ x: 2 * col, y: 2 * row, z });
      }
    }
  }
  
  // z0 rows 0..3 columns 0..7 (32)
  rows(0, [
    [0, 0, 7],
    [1, 0, 7],
    [2, 0, 7],
    [3, 0, 7]
  ]);
  
  // z1 rows 1..2 columns 2..5 (8)
  rows(1, [
    [1, 2, 5],
    [2, 2, 5]
  ]);
  
  // z2 row 1.5 i.e. y=3, columns 3..4 i.e. x=6 and x=8 (2)
  positions.push({ x: 6, y: 3, z: 2 });
  positions.push({ x: 8, y: 3, z: 2 });
  
  return positions;
}

function buildFortressLayout() {
  const positions = [];
  
  // Helper function to add rows at a specific z level
  function rows(z, spans) {
    for (const [row, colStart, colEnd] of spans) {
      for (let col = colStart; col <= colEnd; col++) {
        positions.push({ x: 2 * col, y: 2 * row, z });
      }
    }
  }
  
  // z0 rows 0..6, columns 0..9, skipping the inner hole rows 2..4 columns 3..6 (70-12 = 58 tiles)
  for (let row = 0; row <= 6; row++) {
    for (let col = 0; col <= 9; col++) {
      // Skip the inner hole
      if (row >= 2 && row <= 4 && col >= 3 && col <= 6) {
        continue;
      }
      positions.push({ x: 2 * col, y: 2 * row, z: 0 });
    }
  }
  
  // z1 rows 1..5, columns 1..8, skipping the same hole (40-12 = 28 tiles)
  for (let row = 1; row <= 5; row++) {
    for (let col = 1; col <= 8; col++) {
      // Skip the inner hole
      if (row >= 2 && row <= 4 && col >= 3 && col <= 6) {
        continue;
      }
      positions.push({ x: 2 * col, y: 2 * row, z: 1 });
    }
  }
  
  return positions;
}

export function isLayoutValid(positions) {
  // Check if count is even
  if (positions.length % 2 !== 0) {
    return false;
  }
  
  // Check for duplicate (x,y,z)
  const seen = new Set();
  for (const pos of positions) {
    const key = `${pos.x},${pos.y},${pos.z}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
  }
  
  // For each tile with z > 0, check that at least one tile at z-1 is within |dx|<2 and |dy|<2
  for (const pos of positions) {
    if (pos.z <= 0) continue;
    
    const prevZ = pos.z - 1;
    let found = false;
    
    for (const otherPos of positions) {
      if (otherPos.z === prevZ) {
        const dx = Math.abs(pos.x - otherPos.x);
        const dy = Math.abs(pos.y - otherPos.y);
        if (dx < 2 && dy < 2) {
          found = true;
          break;
        }
      }
    }
    
    if (!found) {
      return false;
    }
  }
  
  return true;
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
