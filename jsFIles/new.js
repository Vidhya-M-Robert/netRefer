// 1) DetectSymmetry (TypeScript)
export function DetectSymmetry<T>(matrix: T[][]): { horizontal: boolean; vertical: boolean; diagonal: boolean } {
  if (!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0])) {
    throw new Error("Invalid matrix");
  }

  const rows = matrix.length;
  const cols = matrix[0].length;

  let horizontal = true;
  for (let i = 0; i < Math.floor(rows / 2); i++) {
    const top = matrix[i];
    const bottom = matrix[rows - 1 - i];
    if (!Array.isArray(top) || !Array.isArray(bottom) || top.length !== bottom.length) {
      horizontal = false;
      break;
    }
    for (let j = 0; j < top.length; j++) {
      if (top[j] !== bottom[j]) {
        horizontal = false;
        break;
      }
    }
    if (!horizontal) break;
  }

  let vertical = true;
  for (let r = 0; r < rows; r++) {
    const row = matrix[r];
    for (let c = 0; c < Math.floor(cols / 2); c++) {
      if (row[c] !== row[cols - 1 - c]) {
        vertical = false;
        break;
      }
    }
    if (!vertical) break;
  }

  let diagonal = true;
  if (rows !== cols) {
    diagonal = false;
  } else {
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        if (matrix[i][j] !== matrix[j][i]) {
          diagonal = false;
          break;
        }
      }
      if (!diagonal) break;
    }
  }

  return { horizontal, vertical, diagonal };
}


// 2) FindAvailableSeats (TypeScript)
export type Coordinate = { row: number; col: number };
export function FindAvailableSeats(seatGrid: number[][], groupSize: number): Coordinate[] {
  if (!Array.isArray(seatGrid) || seatGrid.length === 0) throw new Error("Invalid seat grid");
  if (!Number.isInteger(groupSize) || groupSize <= 0) throw new Error("Invalid groupSize");

  const rows = seatGrid.length;
  const cols = seatGrid[0].length;
  const results: Coordinate[] = [];

  for (let r = 0; r < rows; r++) {
    let consecutive = 0;
    for (let c = 0; c < cols; c++) {
      const seat = seatGrid[r][c];
      if (seat === 0) {
        consecutive++;
      } else {
        consecutive = 0;
      }

      if (consecutive >= groupSize) {
        results.push({ row: r, col: c - groupSize + 1 });
        // overlapping allowed; to prevent overlaps set consecutive = 0 here
      }
    }
  }

  return results;
}


// 3) SortByScoreRank (TypeScript)
export function SortByScoreRank(scores: number[]): { score: number; rank: number }[] {
  if (!Array.isArray(scores)) throw new Error("Invalid input");

  const uniqueDesc = Array.from(new Set(scores)).sort((a, b) => b - a);
  const rankMap = new Map<number, number>();
  uniqueDesc.forEach((score, idx) => rankMap.set(score, idx + 1));

  return scores.map((s) => {
    const rank = rankMap.get(s);
    if (rank === undefined) throw new Error("Rank mapping error");
    return { score: s, rank };
  });
}


// 4) MultiFieldSorter (TypeScript)
export type SortKey = { key: string; order: 'asc' | 'desc' };
export function MultiFieldSorter<T extends Record<string, unknown>>(data: T[], sortKeys: SortKey[]): T[] {
  if (!Array.isArray(data)) throw new Error("Invalid data");
  if (!Array.isArray(sortKeys)) throw new Error("Invalid sortKeys");

  const arr = [...data];

  const compareValues = (a: unknown, b: unknown): number => {
    if (a == null && b == null) return 0;
    if (a == null) return -1;
    if (b == null) return 1;

    if (typeof a === 'number' && typeof b === 'number') return a - b;
    if (typeof a === 'boolean' && typeof b === 'boolean') return (a === b) ? 0 : (a ? 1 : -1);

    if (typeof a === 'string' && typeof b === 'string') {
      const isoDateRegex = /^\d{4}-\d{2}-\d{2}/;
      if (isoDateRegex.test(a) && isoDateRegex.test(b)) {
        const da = Date.parse(a);
        const db = Date.parse(b);
        if (!Number.isNaN(da) && !Number.isNaN(db)) return da - db;
      }
      const sa = a.toLowerCase();
      const sb = b.toLowerCase();
      if (sa === sb) return (a as string).localeCompare(b as string);
      return sa.localeCompare(sb);
    }

    return String(a).localeCompare(String(b));
  };

  arr.sort((A, B) => {
    for (const { key, order } of sortKeys) {
      const va = A[key];
      const vb = B[key];
      const cmp = compareValues(va, vb);
      if (cmp !== 0) return order === 'asc' ? cmp : -cmp;
    }
    return 0;
  });

  return arr;
}
