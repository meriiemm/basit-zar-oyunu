let player1, player2, score1=0, score2=0, round=1;

function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

function startGame() {
    player1 = document.getElementById('player1').value || 'Oyuncu1';
    player2 = document.getElementById('player2').value || 'Oyuncu2';
    score1 = 0;
    score2 = 0;
    round = 1;
    document.getElementById('scoreboard').innerHTML = '';
    playRound();
}

function playRound() {
    if(round > 10) {
        declareWinner();
        return;
    }

    let roll1 = rollDice();
    let roll2 = rollDice();

    // Zar görselleştirme
    const diceFaces = ["⚀","⚁","⚂","⚃","⚄","⚅"];

    let result = `<h2>Tur ${round}</h2>`;
    result += `${player1} → ${diceFaces[roll1-1]} (${roll1}) <br>`;
    result += `${player2} → ${diceFaces[roll2-1]} (${roll2}) <br>`;

    if(roll1 > roll2) { 
        result += `🏆 ${player1} kazandı!`; score1++; 
    } else if(roll2 > roll1) { 
        result += `🏆 ${player2} kazandı!`; score2++; 
    } else { 
        result += `🤝 Berabere!`; 
    }

    document.getElementById('scoreboard').innerHTML = result + `<br><button onclick="nextRound()">Sonraki Tur</button>`;
}

function nextRound() {
    round++;
    playRound();
}

function declareWinner() {
    let winner = '';
    if(score1 > score2) winner = player1;
    else if(score2 > score1) winner = player2;
    else winner = 'Berabere';
    document.getElementById('scoreboard').innerHTML += `<h2>Oyun Bitti</h2><p>Skorlar: ${player1}: ${score1} - ${player2}: ${score2}</p><h2>Kazanan: ${winner}</h2>`;
}
