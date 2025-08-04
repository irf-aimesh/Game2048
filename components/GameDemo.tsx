import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GameDemo: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>2048 Game Demo</Text>
      <Text style={styles.description}>
        This is a fully functional 2048 game built with React Native!
      </Text>
      
      <View style={styles.features}>
        <Text style={styles.featureTitle}>Features:</Text>
        <Text style={styles.feature}>• Classic 2048 gameplay</Text>
        <Text style={styles.feature}>• Beautiful, friendly UI</Text>
        <Text style={styles.feature}>• Score tracking</Text>
        <Text style={styles.feature}>• Arrow button controls</Text>
        <Text style={styles.feature}>• Win detection (2048 tile)</Text>
        <Text style={styles.feature}>• Game over detection</Text>
        <Text style={styles.feature}>• New game functionality</Text>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>How to Play:</Text>
        <Text style={styles.instruction}>1. Use the arrow buttons to move tiles</Text>
        <Text style={styles.instruction}>2. Combine tiles with the same number</Text>
        <Text style={styles.instruction}>3. Reach 2048 to win!</Text>
        <Text style={styles.instruction}>4. Try to get the highest score</Text>
      </View>

      <View style={styles.gameInfo}>
        <Text style={styles.infoTitle}>Game Information:</Text>
        <Text style={styles.info}>• 4x4 grid board</Text>
        <Text style={styles.info}>• Tiles spawn with values 2 or 4</Text>
        <Text style={styles.info}>• Merge tiles to double their value</Text>
        <Text style={styles.info}>• Game ends when no moves are possible</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#faf8ef',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#776e65',
    textAlign: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: '#776e65',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  features: {
    marginBottom: 30,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#776e65',
    marginBottom: 10,
  },
  feature: {
    fontSize: 14,
    color: '#776e65',
    marginBottom: 5,
    paddingLeft: 10,
  },
  instructions: {
    marginBottom: 30,
  },
  instructionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#776e65',
    marginBottom: 10,
  },
  instruction: {
    fontSize: 14,
    color: '#776e65',
    marginBottom: 5,
    paddingLeft: 10,
  },
  gameInfo: {
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#776e65',
    marginBottom: 10,
  },
  info: {
    fontSize: 14,
    color: '#776e65',
    marginBottom: 5,
    paddingLeft: 10,
  },
});

export default GameDemo; 