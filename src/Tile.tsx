import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const tileColors: Record<number, string> = {
  0: '#3e3e3e',
  2: '#eee4da',
  4: '#ede0c8',
  8: '#f2b179',
  16: '#f59563',
  32: '#f67c5f',
  64: '#f65e3b',
  128: '#edcf72',
  256: '#edcc61',
  512: '#edc850',
  1024: '#edc53f',
  2048: '#edc22e',
};

export default function Tile({ value }: { value: number }) {
  return (
    <View style={[styles.tile, { backgroundColor: tileColors[value] || '#3c3a32' }]}>
      {value !== 0 && <Text style={styles.text}>{value}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: 70,
    height: 70,
    margin: 5,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e2e2e',
  },
}); 