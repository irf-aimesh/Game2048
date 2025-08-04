# 2048 Game - React Native

A beautiful and engaging 2048 game built with React Native, featuring a friendly UI and smooth gameplay.

## Features

- **Classic 2048 Gameplay**: Slide tiles to combine them and reach 2048
- **Beautiful UI**: Clean, modern design with smooth animations
- **Score Tracking**: Keep track of your current score and best score
- **Game Controls**: Use arrow buttons to move tiles in all directions
- **Win Detection**: Get notified when you reach 2048
- **Game Over Detection**: Automatic game over detection when no moves are possible
- **New Game**: Start fresh games anytime

## Game Rules

1. **Objective**: Combine tiles with the same number to create a tile with double the value
2. **Movement**: Use the arrow buttons to move all tiles in that direction
3. **Combining**: When two tiles with the same number collide, they merge into one
4. **Goal**: Reach the 2048 tile to win the game
5. **Game Over**: The game ends when no more moves are possible

## Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run on Android**:
   ```bash
   npm run android
   ```

3. **Run on iOS**:
   ```bash
   npm run ios
   ```

## Project Structure

```
Game2048/
├── components/
│   └── GameBoard.tsx      # Main game board component
├── App.tsx                # Main app component
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## Game Components

### GameBoard Component
- Handles the 4x4 game grid
- Manages tile movement and merging logic
- Tracks score and game state
- Provides arrow button controls

### App Component
- Main application wrapper
- Displays score and best score
- Handles game over scenarios
- Provides new game functionality

## Dependencies

- **react-native**: Core React Native framework
- **react-native-gesture-handler**: For future swipe gesture support
- **react-native-vector-icons**: For icons (future enhancement)
- **react-native-linear-gradient**: For gradient backgrounds (future enhancement)

## Game Logic

The game implements the classic 2048 algorithm:

1. **Tile Movement**: Tiles slide in the direction of movement
2. **Tile Merging**: Adjacent tiles with the same value merge
3. **Random Tile Generation**: New tiles (2 or 4) appear after each move
4. **Win Condition**: Reaching the 2048 tile
5. **Game Over**: No valid moves remaining

## UI Design

- **Color Scheme**: Warm, friendly colors inspired by the original 2048 game
- **Typography**: Clear, readable fonts with proper contrast
- **Layout**: Responsive design that works on different screen sizes
- **Animations**: Smooth tile movements and transitions

## Future Enhancements

- [ ] Swipe gesture support for mobile
- [ ] Sound effects and haptic feedback
- [ ] Undo functionality
- [ ] Different themes and color schemes
- [ ] Statistics and achievements
- [ ] Multiplayer support

## Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## License

This project is open source and available under the MIT License.

---

Enjoy playing 2048! 🎮
