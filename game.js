/* ========================================
   GAME VARIABLES
======================================== */

let score = 0;

let timeLeft = 30;

let gameTimer;

let itemSpawner;

let gameRunning = false;



/* ========================================
   START GAME
======================================== */

function startGame() {


    // Reset values

    score = 0;

    timeLeft = 30;

    gameRunning = true;


    // Update display

    document.getElementById(
        "score"
    ).innerText = score;


    document.getElementById(
        "timer"
    ).innerText = timeLeft;


    // Hide intro

    document.getElementById(
        "gameIntro"
    ).style.display = "none";


    // Hide game over

    document.getElementById(
        "gameOver"
    ).style.display = "none";


    // Show game area

    document.getElementById(
        "gameArea"
    ).style.display = "block";


    // Start timer

    gameTimer = setInterval(

        updateTimer,

        1000

    );


    // Create falling items

    itemSpawner = setInterval(

        createFallingItem,

        700

    );

}



/* ========================================
   TIMER
======================================== */

function updateTimer() {


    timeLeft--;


    document.getElementById(
        "timer"
    ).innerText = timeLeft;


    if (timeLeft <= 0) {

        endGame();

    }

}



/* ========================================
   CREATE FALLING ITEM
======================================== */

function createFallingItem() {


    if (!gameRunning) {

        return;

    }


    const item =
        document.createElement(
            "div"
        );


    item.classList.add(
        "falling-item"
    );


    // Random emojis

    const emojis = [

        "💜",

        "💗",

        "⭐",

        "✨",

        "🎀"

    ];


    const randomEmoji =

        emojis[
            Math.floor(
                Math.random()
                * emojis.length
            )
        ];


    item.innerText =
        randomEmoji;


    // Random horizontal position

    item.style.left =

        Math.random() * 95 + "%";


    // Random fall speed

    const fallDuration =

        Math.random() * 2 + 2;


    item.style.animationDuration =

        fallDuration + "s";


    // Click item

    item.addEventListener(

        "click",

        function() {


            if (!gameRunning) {

                return;

            }


            score++;


            document.getElementById(
                "score"
            ).innerText = score;


            // Remove item

            item.remove();


        }

    );


    document
        .getElementById(
            "gameArea"
        )
        .appendChild(item);


    // Remove after animation

    setTimeout(

        function() {

            item.remove();

        },

        fallDuration * 1000

    );

}



/* ========================================
   END GAME
======================================== */

function endGame() {


    gameRunning = false;


    // Stop timer

    clearInterval(
        gameTimer
    );


    // Stop creating items

    clearInterval(
        itemSpawner
    );


    // Remove remaining items

    const items =

        document.querySelectorAll(
            ".falling-item"
        );


    items.forEach(

        function(item) {

            item.remove();

        }

    );


    // Hide game

    document.getElementById(
        "gameArea"
    ).style.display = "none";


    // Show game over

    document.getElementById(
        "gameOver"
    ).style.display = "block";


    // Show final score

    document.getElementById(
        "finalScore"
    ).innerText = score;


    // Score message

    let message;


    if (score < 10) {

        message =
            "Aww! Try again and catch more hearts! 💜";

    }


    else if (score < 20) {

        message =
            "Not bad! You're getting there! ✨";

    }


    else {

        message =
            "WOW! You're a Birthday Champion! 🏆🎂";

    }


    document.getElementById(
        "scoreMessage"
    ).innerText = message;


    createConfetti();

}



/* ========================================
   RESTART GAME
======================================== */

function restartGame() {


    // Remove old confetti

    document
        .querySelectorAll(
            ".game-confetti"
        )
        .forEach(

            function(item) {

                item.remove();

            }

        );


    startGame();

}



/* ========================================
   CONFETTI
======================================== */

function createConfetti() {


    const emojis = [

        "🎉",

        "✨",

        "💜",

        "🎊",

        "⭐"

    ];


    for (

        let i = 0;

        i < 30;

        i++

    ) {


        const confetti =

            document.createElement(
                "div"
            );


        confetti.classList.add(
            "game-confetti"
        );


        confetti.innerText =

            emojis[
                Math.floor(
                    Math.random()
                    * emojis.length
                )
            ];


        confetti.style.position =
            "fixed";


        confetti.style.left =

            Math.random() * 100 + "%";


        confetti.style.top =
            "-50px";


        confetti.style.fontSize =

            Math.random() * 20 + 15 + "px";


        confetti.style.zIndex =
            "1000";


        confetti.style.animation =

            "gameConfettiFall 4s linear forwards";


        document.body.appendChild(
            confetti
        );


        setTimeout(

            function() {

                confetti.remove();

            },

            4000

        );

    }

}



/* ========================================
   BACK TO MAIN WEBSITE
======================================== */

function goBackToBirthday() {

    window.location.href =
        "index.html";

}