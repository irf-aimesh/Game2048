export type BoardType = number[][];

export const createEmptyBoard = (): BoardType =>
  Array(4).fill(null).map(() => Array(4).fill(0));

export const addRandomTile = (board: BoardType): BoardType => {
  const empty = [];
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++)
      if (board[r][c] === 0) empty.push({ r, c });

  if (empty.length === 0) return board;

  const { r, c } = empty[Math.floor(Math.random() * empty.length)];
  board[r][c] = Math.random() < 0.9 ? 2 : 4;
  return board;
};

const slide = (row: number[]): number[] => {
  const arr = row.filter(n => n);
  for (let i = 0; i < arr.length - 1; i++)
    if (arr[i] === arr[i + 1]) {
      arr[i] *= 2;
      arr[i + 1] = 0;
    }
  return [...arr.filter(n => n), ...Array(4 - arr.filter(n => n).length).fill(0)];
};

export const move = (dir: 'up' | 'down' | 'left' | 'right', board: BoardType): BoardType => {
  const clone = board.map(row => [...row]);

  const rotate = (b: BoardType): BoardType => {
    return b[0].map((_, i) => b.map(row => row[i]));
  };

  let newBoard: BoardType;

  if (dir === 'left') {
    newBoard = clone.map(row => slide(row));
  } else if (dir === 'right') {
    newBoard = clone.map(row => slide(row.reverse()).reverse());
  } else if (dir === 'up') {
    const rotated = rotate(clone);
    const moved = rotated.map(row => slide(row));
    newBoard = rotate(moved);
  } else {
    const rotated = rotate(clone);
    const moved = rotated.map(row => slide(row.reverse()).reverse());
    newBoard = rotate(moved);
  }

  return newBoard;
};

export const calculateScore = (board: BoardType): number => {
  let score = 0;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      score += board[r][c];
    }
  }
  return score;
};

export const isGameOver = (board: BoardType): boolean => {
  // Check if there are any empty cells
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) return false;
    }
  }

  // Check if any merges are possible
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const current = board[r][c];
      // Check right neighbor
      if (c < 3 && board[r][c + 1] === current) return false;
      // Check bottom neighbor
      if (r < 3 && board[r + 1][c] === current) return false;
    }
  }

  return true;
}; 