import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Alert,
  TouchableOpacity,
} from 'react-native';

const { width } = Dimensions.get('window');
const BOARD_SIZE = 4;
const CELL_SIZE = (width - 60) / BOARD_SIZE;
const CELL_MARGIN = 5;

interface Tile {
  id: number;
  value: number;
  x: number;
  y: number;
}

interface GameBoardProps {
  onScoreChange: (score: number) => void;
  onGameOver: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({ onScoreChange, onGameOver }) => {
  const [board, setBoard] = useState<Tile[][]>([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  // Initialize the game board
  const initializeBoard = useCallback(() => {
    const newBoard: Tile[][] = Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(null));
    setBoard(newBoard);
    setScore(0);
    setGameWon(false);
    addRandomTile(newBoard);
    addRandomTile(newBoard);
  }, []);

  // Add a random tile (2 or 4) to the board
  const addRandomTile = (currentBoard: Tile[][]) => {
    const availableCells: { x: number; y: number }[] = [];
    
    for (let x = 0; x < BOARD_SIZE; x++) {
      for (let y = 0; y < BOARD_SIZE; y++) {
        if (!currentBoard[x][y]) {
          availableCells.push({ x, y });
        }
      }
    }

    if (availableCells.length > 0) {
      const randomCell = availableCells[Math.floor(Math.random() * availableCells.length)];
      const value = Math.random() < 0.9 ? 2 : 4;
      const newTile: Tile = {
        id: Date.now() + Math.random(),
        value,
        x: randomCell.x,
        y: randomCell.y,
      };
      currentBoard[randomCell.x][randomCell.y] = newTile;
    }
  };

  // Move tiles in a specific direction
  const moveTiles = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    setBoard(currentBoard => {
      const newBoard = currentBoard.map(row => [...row]);
      let moved = false;
      let newScore = score;

      const moveInDirection = (board: Tile[][], dir: 'up' | 'down' | 'left' | 'right') => {
        let hasMoved = false;

        if (dir === 'left' || dir === 'right') {
          for (let y = 0; y < BOARD_SIZE; y++) {
            const row = board[y].filter(tile => tile !== null);
            if (dir === 'right') row.reverse();

            // Merge tiles
            for (let i = 0; i < row.length - 1; i++) {
              if (row[i] && row[i + 1] && row[i].value === row[i + 1].value) {
                row[i].value *= 2;
                newScore += row[i].value;
                if (row[i].value === 2048 && !gameWon) {
                  setGameWon(true);
                  Alert.alert('Congratulations!', 'You won! Keep playing to reach higher scores!');
                }
                row.splice(i + 1, 1);
                hasMoved = true;
              }
            }

            // Fill the row
            const newRow: Tile[] = [];
            for (let i = 0; i < row.length; i++) {
              if (row[i]) {
                newRow.push({ ...row[i], x: dir === 'left' ? i : BOARD_SIZE - 1 - i, y });
              }
            }

            // Update the board
            for (let x = 0; x < BOARD_SIZE; x++) {
              board[y][x] = newRow[x] || null;
            }

            if (newRow.length !== board[y].filter(tile => tile !== null).length) {
              hasMoved = true;
            }
          }
        } else {
          for (let x = 0; x < BOARD_SIZE; x++) {
            const column = board.map(row => row[x]).filter(tile => tile !== null);
            if (dir === 'down') column.reverse();

            // Merge tiles
            for (let i = 0; i < column.length - 1; i++) {
              if (column[i] && column[i + 1] && column[i].value === column[i + 1].value) {
                column[i].value *= 2;
                newScore += column[i].value;
                if (column[i].value === 2048 && !gameWon) {
                  setGameWon(true);
                  Alert.alert('Congratulations!', 'You won! Keep playing to reach higher scores!');
                }
                column.splice(i + 1, 1);
                hasMoved = true;
              }
            }

            // Fill the column
            const newColumn: Tile[] = [];
            for (let i = 0; i < column.length; i++) {
              if (column[i]) {
                newColumn.push({ ...column[i], x, y: dir === 'up' ? i : BOARD_SIZE - 1 - i });
              }
            }

            // Update the board
            for (let y = 0; y < BOARD_SIZE; y++) {
              board[y][x] = newColumn[y] || null;
            }

            if (newColumn.length !== board.map(row => row[x]).filter(tile => tile !== null).length) {
              hasMoved = true;
            }
          }
        }

        return hasMoved;
      };

      moved = moveInDirection(newBoard, direction);

      if (moved) {
        addRandomTile(newBoard);
        setScore(newScore);
        onScoreChange(newScore);
        
        if (newScore > bestScore) {
          setBestScore(newScore);
        }

        // Check if game is over
        if (isGameOver(newBoard)) {
          onGameOver();
        }
      }

      return newBoard;
    });
  }, [score, bestScore, gameWon, onScoreChange, onGameOver]);

  // Check if the game is over
  const isGameOver = (board: Tile[][]) => {
    // Check if there are empty cells
    for (let x = 0; x < BOARD_SIZE; x++) {
      for (let y = 0; y < BOARD_SIZE; y++) {
        if (!board[x][y]) return false;
      }
    }

    // Check if any merges are possible
    for (let x = 0; x < BOARD_SIZE; x++) {
      for (let y = 0; y < BOARD_SIZE; y++) {
        const currentTile = board[x][y];
        if (!currentTile) continue;

        // Check right neighbor
        if (x < BOARD_SIZE - 1 && board[x + 1][y] && board[x + 1][y].value === currentTile.value) {
          return false;
        }
        // Check bottom neighbor
        if (y < BOARD_SIZE - 1 && board[x][y + 1] && board[x][y + 1].value === currentTile.value) {
          return false;
        }
      }
    }

    return true;
  };

  // Get tile color based on value
  const getTileColor = (value: number) => {
    const colors: { [key: number]: string[] } = {
      2: ['#eee4da', '#776e65'],
      4: ['#ede0c8', '#776e65'],
      8: ['#f2b179', '#f9f6f2'],
      16: ['#f59563', '#f9f6f2'],
      32: ['#f67c5f', '#f9f6f2'],
      64: ['#f65e3b', '#f9f6f2'],
      128: ['#edcf72', '#f9f6f2'],
      256: ['#edcc61', '#f9f6f2'],
      512: ['#edc850', '#f9f6f2'],
      1024: ['#edc53f', '#f9f6f2'],
      2048: ['#edc22e', '#f9f6f2'],
    };

    return colors[value] || ['#3c3a32', '#f9f6f2'];
  };

  // Render a single tile
  const renderTile = (tile: Tile | null, x: number, y: number) => {
    if (!tile) {
      return (
        <View
          key={`${x}-${y}`}
          style={[
            styles.tile,
            {
              left: x * (CELL_SIZE + CELL_MARGIN * 2) + CELL_MARGIN,
              top: y * (CELL_SIZE + CELL_MARGIN * 2) + CELL_MARGIN,
            },
          ]}
        />
      );
    }

    const [backgroundColor, textColor] = getTileColor(tile.value);

    return (
      <View
        key={tile.id}
        style={[
          styles.tile,
          {
            left: x * (CELL_SIZE + CELL_MARGIN * 2) + CELL_MARGIN,
            top: y * (CELL_SIZE + CELL_MARGIN * 2) + CELL_MARGIN,
            backgroundColor,
          },
        ]}
      >
        <Text style={[styles.tileText, { color: textColor }]}>{tile.value}</Text>
      </View>
    );
  };

  // Initialize game on mount
  useEffect(() => {
    initializeBoard();
  }, [initializeBoard]);

  return (
    <View style={styles.container}>
      <View style={styles.gameContainer}>
        <View style={styles.board}>
          {board.map((row, y) =>
            row.map((tile, x) => renderTile(tile, x, y))
          )}
        </View>
        
        <View style={styles.controls}>
          <TouchableOpacity style={styles.button} onPress={() => moveTiles('up')}>
            <Text style={styles.buttonText}>↑</Text>
          </TouchableOpacity>
          <View style={styles.horizontalControls}>
            <TouchableOpacity style={styles.button} onPress={() => moveTiles('left')}>
              <Text style={styles.buttonText}>←</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => moveTiles('right')}>
              <Text style={styles.buttonText}>→</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.button} onPress={() => moveTiles('down')}>
            <Text style={styles.buttonText}>↓</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gameContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  board: {
    width: BOARD_SIZE * CELL_SIZE + (BOARD_SIZE - 1) * CELL_MARGIN * 2,
    height: BOARD_SIZE * CELL_SIZE + (BOARD_SIZE - 1) * CELL_MARGIN * 2,
    backgroundColor: '#bbada0',
    borderRadius: 8,
    padding: CELL_MARGIN,
    position: 'relative',
  },
  tile: {
    position: 'absolute',
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tileText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  controls: {
    marginTop: 30,
    alignItems: 'center',
  },
  horizontalControls: {
    flexDirection: 'row',
    gap: 20,
  },
  button: {
    width: 50,
    height: 50,
    backgroundColor: '#8f7a66',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 5,
  },
  buttonText: {
    color: '#f9f6f2',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default GameBoard; 