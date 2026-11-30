# Pre-move practicer

A website that helps you practice premoves in chess.

## The Problem

In chess, a game is normally played with a clock where, if a player's clock reaches 0 (in most cases), they lose. Some players can't win when they have enough material to win but don't have enough time to think about every move.  


## How It Works

When the website loads index.html, the user sees a puzzle which is a forced mate in 2. After the user comes up with a premove strategy for it, they can premove that strategy, press start, and the website will execute that sequence of moves with 1 second in between each move. After an illegal move is detected or the sequence of moves ends, the user will have to opportunity to reset by reloading the page or by pressing the reset button. 

![System diagram](https://github.com/Andrew2192/Chess-pre-move-practicer/blob/main/System%20Diagram.pdf)

## Tech Stack

- **Language:** HTML, JavaScript, Java
- **Libraries:** chessboard-element, Thymeleaf, chess.js
- **External tools:** Gradle, Git, VSCode
- **Frameworks:** Spring Boot

## Setup

```
git clone https://github.com/Andrew2192/Chess-pre-move-practicer
cd Chess-pre-move-practicer
./gradlew bootRun
```

## Usage

1. Start the server with Gradle:
   
```./gradlew bootRun```

2. Go to the local website

```http://localhost:8080/index```

3. Make moves with white pieces:

```Example: 1. Kb6 2. Rh8```

4. Press the start button

5. Reset the puzzle by pressing the reset button after the sequence is over
   
## Roadmap

- [X] Settings button + interface
- [ ] External chess library access
- [ ] Puzzle racer for premoves
- [ ] 2nd puzzles interface with user-made puzzles
- [ ] Auto-generated puzzles
- [ ] Puzzles from a player's real chess.com games
      
## Author

Andrew Wu, github.com/Andrew2192
