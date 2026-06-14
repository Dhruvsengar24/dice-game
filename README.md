🎲 Dice Game
📌 Overview
This is a simple two‑player dice game built with HTML, CSS, and JavaScript. Players take turns rolling a dice, accumulating points, and deciding whether to "hold" their score or risk rolling again. The first player to reach 20 points wins the game.

🕹️ How to Play
. Start the Game

. Click the New Game button to reset scores and begin fresh.

. Roll the Dice

. Click the Roll Dice button.

. If the dice shows 2–6, the number is added to your current score.

. If the dice shows 1, your turn ends immediately and your current score resets to 0. The other player takes over.

. Hold Your Score

. Click the Hold button to add your current score to your total score.

.Y our turn ends, and the other player takes over.

Winning Condition

. The first player to reach 20 points in their total score wins.

. The dice is hidden and no further rolls or holds are allowed until a new game starts.

⚙️ Features
🎲 Random dice roll between 1–6

👥 Two players with alternating turns

🔄 Active player indicator (highlighted background)

🏆 Winner highlight when a player reaches 20 points

🔁 Reset functionality with New Game button

📂 Project Structure
HTML → Game layout (scores, buttons, dice image).

CSS → Styling for players, active states, and winner highlight.

JavaScript → Game logic:

Dice roll generation (Math.floor(Math.random()*6)+1)

Switching players when rolling a 1

Holding scores and checking for winner

Resetting game state

🚀 How to Run
Clone or download the project files.

Place dice images (dice-1.png, dice-2.png, … dice-6.png) inside an images/ folder.

Open the index.html file in your browser.

Play the game with a friend!
