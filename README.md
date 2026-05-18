# Basketball Game 🏀

A fun, interactive basketball game built with vanilla JavaScript and HTML5 Canvas!

## Features

- **Player vs AI Gameplay**: Compete against an AI opponent
- **Realistic Physics**: Ball physics with gravity, friction, and collision detection
- **Scoring System**: Make baskets by shooting the ball into the opponent's hoop
- **60-Second Game**: Fast-paced gameplay with a countdown timer
- **Smooth Controls**: Keyboard-based movement and shooting
- **Responsive Design**: Works on different screen sizes

## How to Play

### Controls
- **Arrow Keys** or **WASD** - Move your player
- **SPACE** - Shoot the ball towards the opponent's hoop
- **R** - Reset the game

### Objective
- Shoot the ball into the AI's hoop (left side) to score 2 points
- Defend your hoop (right side) from the AI's shots
- Score more points than the AI before the 60-second timer runs out!

## Installation

1. Clone the repository:
```bash
git clone https://github.com/joen-boi/basketball-game.git
cd basketball-game
```

2. Open `index.html` in your web browser

That's it! No build process or dependencies needed.

## Game Mechanics

### Player
- Red player character
- Can move left/right and jump
- Automatically picks up the ball when close
- Shoots towards the AI's hoop

### AI Opponent
- Cyan colored AI player
- Chases the ball intelligently
- Attempts to score on your hoop
- Makes shooting decisions based on ball proximity

### Ball Physics
- Gravity-based movement
- Bounce collision with boundaries
- Friction to realistic ball movement
- Collision detection with players and hoops

## Scoring
- **2 Points** for each successful basket
- Game ends when timer reaches 0
- Winner is determined by final score

## Technologies Used
- HTML5
- CSS3
- Vanilla JavaScript
- HTML5 Canvas API

## Future Enhancements
- Two-player local multiplayer mode
- Power-ups (speed boost, bigger hoop, etc.)
- Different difficulty levels
- Sound effects and music
- Combo system for consecutive baskets
- Different game modes (HORSE, 3-point contest, etc.)

## License
Free to use and modify for personal or educational purposes.

## Enjoy the Game! 🎮

Have fun playing and feel free to customize the game code to add your own features!