import React, { useEffect, useState } from 'react';
import { View, StyleSheet, PanResponder, Text, TouchableOpacity, Alert } from 'react-native';
import Tile from './Tile';
import { createEmptyBoard, addRandomTile, move, BoardType, calculateScore, isGameOver } from './GameLogic';

export default function Board() {
  const [board, setBoard] = useState<BoardType>(() =>
    addRandomTile(addRandomTile(createEmptyBoard()))
  );

  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const resetGame = () => {
    const newBoard = addRandomTile(addRandomTile(createEmptyBoard()));
    setBoard(newBoard);
    setScore(0);
    setGameOver(false);
  };

  const handleSwipe = (dir: 'up' | 'down' | 'left' | 'right') => {
    if (gameOver) return;

    const moved = move(dir, board);
    const changed = JSON.stringify(moved) !== JSON.stringify(board);
    if (changed) {
      const newBoard = addRandomTile(moved);
      setBoard(newBoard);
      const newScore = calculateScore(newBoard);
      setScore(newScore);
      
      // Check for game over
      if (isGameOver(newBoard)) {
        setGameOver(true);
        Alert.alert(
          'Game Over!',
          `Your final score: ${newScore}`,
          [
            {
              text: 'Play Again',
              onPress: resetGame,
            },
          ]
        );
      }
    }
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: () => true,
    onPanResponderRelease: (_, gesture) => {
      const { dx, dy } = gesture;
      if (Math.abs(dx) > Math.abs(dy)) {
        handleSwipe(dx > 0 ? 'right' : 'left');
      } else {
        handleSwipe(dy > 0 ? 'down' : 'up');
      }
    },
  });

  return (
    <View {...panResponder.panHandlers} style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.score}>Score: {score}</Text>
        <TouchableOpacity style={styles.restartButton} onPress={resetGame}>
          <Text style={styles.restartText}>Restart</Text>
        </TouchableOpacity>
      </View>
      {gameOver && (
        <View style={styles.gameOverOverlay}>
          <Text style={styles.gameOverText}>Game Over!</Text>
        </View>
      )}
      {board.map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map((val, j) => (
            <Tile key={`${i}-${j}`} value={val} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#121212',
    padding: 10,
    borderRadius: 15,
    shadowColor: '#fff',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
  },
  score: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
  restartButton: {
    backgroundColor: '#8f7a66',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  restartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  gameOverOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    zIndex: 1000,
  },
  gameOverText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
}); 