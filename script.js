let totalOvers = 0;
let maxBalls = 0;

let innings = 1;

let team1 = "";
let team2 = "";

let battingFirst = "";
let battingSecond = "";

let runs = 0;
let wickets = 0;
let balls = 0;

let firstInningsScore = 0;

function startMatch() {

    team1 = document.getElementById("team1").value;
    team2 = document.getElementById("team2").value;
    totalOvers = Number(document.getElementById("overs").value);

    let batting = document.getElementById("batting").value;

    if (
        team1 === "" ||
        team2 === "" ||
        totalOvers <= 0 ||
        batting === ""
    ) {
        alert("Fill all fields");
        return;
    }

    if (batting === "team1") {
        battingFirst = team1;
        battingSecond = team2;
    } else {
        battingFirst = team2;
        battingSecond = team1;
    }

    maxBalls = totalOvers * 6;

    document.getElementById("setupScreen").classList.add("hidden");
    document.getElementById("scoreScreen").classList.remove("hidden");

    document.getElementById("battingTeam").innerText = battingFirst;

    updateScore();
}

function addRuns(run) {

    runs += run;
    balls++;

    updateScore();

    checkInningsEnd();
}
function wide() {
    runs += 1;
    updateScore();

    if (innings === 2 && runs > firstInningsScore) {
        showWinner(battingSecond + " Won");
    }
}

function openNoBallModal(){
    document
        .getElementById("noBallModal")
        .classList.remove("hidden");
}

function closeNoBallModal(){
    document
        .getElementById("noBallModal")
        .classList.add("hidden");
}

function addNoBall(batRuns){

    runs += 1 + batRuns;

    updateScore();

    closeNoBallModal();

    if (innings === 2 && runs > firstInningsScore) {
        showWinner(battingSecond + " Won");
    }
}

function wicket() {

    wickets++;
    balls++;

    updateScore();

    checkInningsEnd();
}

function updateScore() {

    document.getElementById("score").innerText =
        runs + "/" + wickets;

    let over = Math.floor(balls / 6);
    let ball = balls % 6;

    document.getElementById("oversDisplay").innerText =
        over + "." + ball;
}

function checkInningsEnd() {

    if (innings === 2) {

        if (runs > firstInningsScore) {
            showWinner(battingSecond + " Won");
            return;
        }

        if (balls >= maxBalls || wickets >= 10) {

            if (runs > firstInningsScore) {
                showWinner(battingSecond + " Won");
            }
            else if (runs < firstInningsScore) {
                showWinner(battingFirst + " Won");
            }
            else {
                showWinner("Match Tied");
            }
        }

        return;
    }

    if (balls >= maxBalls || wickets >= 10) {

        firstInningsScore = runs;

        setTimeout(() => {

            alert(
                battingFirst +
                " scored " +
                firstInningsScore +
                "\nTarget: " +
                (firstInningsScore + 1)
            );

            innings = 2;

            runs = 0;
            wickets = 0;
            balls = 0;

            document.getElementById("battingTeam").innerText =
                battingSecond;

            document.getElementById("targetBox")
                .classList.remove("hidden");

            document.getElementById("target").innerText =
                firstInningsScore + 1;

            updateScore();

        }, 300);
    }
}

function showWinner(message) {

    document.getElementById("scoreScreen").innerHTML = `
        <div class="result">
            🏆 ${message}
        </div>
    `;
}