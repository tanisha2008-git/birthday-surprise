/* ==================================================
   BIRTHDAY QUEST JAVASCRIPT
================================================== */


/* ==================================================
   GAME SETTINGS
================================================== */

const totalObjects = 7;

let foundObjects = 0;


/* ==================================================
   FOUND ITEMS
================================================== */

const foundItems = {

    teddy: false,

    camera: false,

    cake: false,

    gift: false,

    balloon: false,

    heart: false,

    giraffe: false

};


/* ==================================================
   OBJECT INFORMATION
================================================== */

const objectInformation = {

    teddy: {
        name: "Teddy Bear 🧸",
        message:
            "Aww! You found the cute teddy bear! 🧸💜"
    },

    camera: {
        name: "Camera 📷",
        message:
            "You found the camera! 📷 Maybe it's time to capture another beautiful memory! ✨"
    },

    cake: {
        name: "Birthday Cake 🎂",
        message:
            "Yay! You found the birthday cake! 🎂 Let's celebrate! 🎉"
    },

    gift: {
        name: "Gift Box 🎁",
        message:
            "You found a mysterious gift! 🎁 I wonder what's inside... 👀"
    },

    balloon: {
        name: "Balloon 🎈",
        message:
            "You found the hidden balloon! 🎈 Keep looking! 🔍"
    },

    heart: {
        name: "Purple Heart 💜",
        message:
            "You found the secret heart! 💜 A little love was hiding here! ✨"
    },

    giraffe: {
        name: "Little Giraffe 🦒",
        message:
            "You found the little giraffe! 🦒 Your birthday adventure is almost complete! 🎉"
    }

};


/* ==================================================
   FIND HIDDEN OBJECT
================================================== */

function findObject(objectName) {

    // Prevent clicking the same object twice

    if (foundItems[objectName] === true) {

        return;

    }


    // Mark object as found

    foundItems[objectName] = true;


    // Increase counter

    foundObjects++;


    // Get object element

    const objectElement =
        document.getElementById(
            "hidden-" + objectName
        );


    // Add found animation

    if (objectElement) {

        objectElement.classList.add(
            "found"
        );

    }


    // Update checklist

    updateChecklist(
        objectName
    );


    // Update progress bar

    updateProgress();


    // Create sparkle effect

    createSparkles(
        objectElement
    );


    // Show found popup

    showFoundPopup(
        objectName
    );


    // Check if all objects are found

    if (
        foundObjects === totalObjects
    ) {

        setTimeout(
            function() {

                showCompletePopup();

            },
            1200
        );

    }

}


/* ==================================================
   UPDATE CHECKLIST
================================================== */

function updateChecklist(
    objectName
) {

    const listItem =
        document.getElementById(
            "list-" + objectName
        );


    if (!listItem) {

        return;

    }


    // Mark as found

    listItem.classList.add(
        "found"
    );


    // Find checkbox

    const check =
        listItem.querySelector(
            ".check"
        );


    // Change checkbox

    if (check) {

        check.innerHTML = "☑";

    }

}


/* ==================================================
   UPDATE PROGRESS BAR
================================================== */

function updateProgress() {

    // Update number

    const foundCount =
        document.getElementById(
            "foundCount"
        );

    if (foundCount) {

        foundCount.innerText =
            foundObjects;

    }


    // Calculate percentage

    const percentage =
        (
            foundObjects /
            totalObjects
        ) * 100;


    // Update progress bar

    const progressFill =
        document.getElementById(
            "progressFill"
        );

    if (progressFill) {

        progressFill.style.width =
            percentage + "%";

    }

}


/* ==================================================
   SHOW FOUND POPUP
================================================== */

function showFoundPopup(
    objectName
) {

    const info =
        objectInformation[
            objectName
        ];


    // Update icon

    const foundIcon =
        document.getElementById(
            "foundIcon"
        );

    if (foundIcon) {

        foundIcon.innerHTML =
            getObjectEmoji(
                objectName
            );

    }


    // Update message

    const foundText =
        document.getElementById(
            "foundText"
        );

    if (foundText && info) {

        foundText.innerHTML =
            info.message;

    }


    // Show popup

    const foundPopup =
        document.getElementById(
            "foundPopup"
        );

    if (foundPopup) {

        foundPopup.style.display =
            "flex";

    }

}


/* ==================================================
   CLOSE FOUND POPUP
================================================== */

function closeFoundPopup() {

    const foundPopup =
        document.getElementById(
            "foundPopup"
        );

    if (foundPopup) {

        foundPopup.style.display =
            "none";

    }

}


/* ==================================================
   GET OBJECT EMOJI
================================================== */

function getObjectEmoji(
    objectName
) {

    const emojis = {

        teddy: "🧸",

        camera: "📷",

        cake: "🎂",

        gift: "🎁",

        balloon: "🎈",

        heart: "💜",

        giraffe: "🦒"

    };


    return (
        emojis[objectName] ||
        "🎉"
    );

}


/* ==================================================
   CREATE SPARKLES
================================================== */

function createSparkles(
    objectElement
) {

    if (!objectElement) {

        return;

    }


    const rect =
        objectElement.getBoundingClientRect();


    // Create 6 sparkles

    for (
        let i = 0;
        i < 6;
        i++
    ) {

        const sparkle =
            document.createElement(
                "div"
            );


        sparkle.className =
            "found-effect";


        sparkle.innerHTML =
            "✨";


        sparkle.style.left =
            (
                rect.left +
                Math.random() *
                rect.width
            ) + "px";


        sparkle.style.top =
            (
                rect.top +
                Math.random() *
                rect.height
            ) + "px";


        document.body.appendChild(
            sparkle
        );


        // Remove sparkle

        setTimeout(
            function() {

                sparkle.remove();

            },
            1000
        );

    }

}


/* ==================================================
   SHOW HINT
================================================== */

function showHint() {

    let hintMessage = "";


    if (
        !foundItems.teddy
    ) {

        hintMessage =
            "Look near the sofa... 🛋️ Something cute is hiding there!";

    }

    else if (
        !foundItems.camera
    ) {

        hintMessage =
            "Look carefully near the left side of the room... 📷";

    }

    else if (
        !foundItems.cake
    ) {

        hintMessage =
            "The birthday cake is waiting near the table! 🎂";

    }

    else if (
        !foundItems.gift
    ) {

        hintMessage =
            "A mysterious gift box is hiding somewhere near the table! 🎁";

    }

    else if (
        !foundItems.balloon
    ) {

        hintMessage =
            "Look up! 🎈 Something is floating above you!";

    }

    else if (
        !foundItems.heart
    ) {

        hintMessage =
            "A little purple heart is hiding on the wall... 💜";

    }

    else if (
        !foundItems.giraffe
    ) {

        hintMessage =
            "Look down near the corner of the room... 🦒";

    }

    else {

        hintMessage =
            "You found everything! 🎉";

    }


    // Put hint inside popup

    const hintText =
        document.getElementById(
            "hintText"
        );

    if (hintText) {

        hintText.innerHTML =
            hintMessage;

    }


    // Show hint popup

    const hintPopup =
        document.getElementById(
            "hintPopup"
        );

    if (hintPopup) {

        hintPopup.style.display =
            "flex";

    }

}


/* ==================================================
   CLOSE HINT
================================================== */

function closeHint() {

    const hintPopup =
        document.getElementById(
            "hintPopup"
        );

    if (hintPopup) {

        hintPopup.style.display =
            "none";

    }

}


/* ==================================================
   SHOW QUEST COMPLETE POPUP
================================================== */

function showCompletePopup() {

    const completePopup =
        document.getElementById(
            "completePopup"
        );


    if (completePopup) {

        completePopup.style.display =
            "flex";

    }


    // Start confetti

    createConfetti();

}


/* ==================================================
   CONTINUE TO PUZZLE
================================================== */

function continueQuest() {

    // Hide complete popup

    const completePopup =
        document.getElementById(
            "completePopup"
        );


    if (completePopup) {

        completePopup.style.display =
            "none";

    }


    // Show puzzle popup

    const puzzlePopup =
        document.getElementById(
            "puzzlePopup"
        );


    if (puzzlePopup) {

        puzzlePopup.style.display =
            "flex";

    }
    else {

        console.error(
            "ERROR: puzzlePopup was not found in quest.html"
        );

        alert(
            "Puzzle popup is missing from quest.html!"
        );

        return;

    }


    // Clear previous answer

    const puzzleAnswer =
        document.getElementById(
            "puzzleAnswer"
        );


    if (puzzleAnswer) {

        puzzleAnswer.value = "";

    }


    // Clear previous message

    const puzzleMessage =
        document.getElementById(
            "puzzleMessage"
        );


    if (puzzleMessage) {

        puzzleMessage.innerHTML = "";

    }

}


/* ==================================================
   CHECK PUZZLE ANSWER
================================================== */

function checkPuzzle() {

    // Get user's answer

    const answer =
        document.getElementById(
            "puzzleAnswer"
        ).value
        .trim()
        .toUpperCase();


    // Get message element

    const message =
        document.getElementById(
            "puzzleMessage"
        );


    // Correct answer

    if (
        answer === "BIRTHDAY"
    ) {

        message.innerHTML =
            "🎉 Correct! You solved the puzzle!";


        message.className =
            "puzzle-message correct";


        // Open treasure chest

        setTimeout(
            function() {

                openTreasureChest();

            },
            1200
        );

    }

    else {

        message.innerHTML =
            "❌ Not quite! Try again! 💜";


        message.className =
            "puzzle-message wrong";

    }

}


/* ==================================================
   OPEN TREASURE CHEST
================================================== */

function openTreasureChest() {

    // Hide puzzle popup

    const puzzlePopup =
        document.getElementById(
            "puzzlePopup"
        );


    if (puzzlePopup) {

        puzzlePopup.style.display =
            "none";

    }


    // Show treasure popup

    const treasurePopup =
        document.getElementById(
            "treasurePopup"
        );


    if (treasurePopup) {

        treasurePopup.style.display =
            "flex";

    }


    // Confetti

    createConfetti();

}



/* ==================================================
   OPEN FINAL TREASURE
================================================== */

function openFinalTreasure() {

    // Change chest icon

    const treasureChest =
        document.getElementById(
            "treasureChest"
        );


    if (treasureChest) {

        treasureChest.innerHTML =
            "🎂";

    }


    // Change button

    const button =
        document.getElementById(
            "openChestButton"
        );


    if (button) {

        button.innerHTML =
            "🎂 Make a Wish";


        // Connect button to cake

        button.onclick =
            function() {

                openCake();

            };

    }

}
    

/* ==================================================
   FINAL SURPRISE
================================================== */

function showFinalSurprise() {

    // Hide treasure popup

    const treasurePopup =
        document.getElementById(
            "treasurePopup"
        );


    if (treasurePopup) {

        treasurePopup.style.display =
            "none";

    }


    // Temporary final message

    alert(
        "🎉💜 Congratulations! You completed the Birthday Quest! 💜🎉"
    );

}


/* ==================================================
   BACK TO SURPRISES
================================================== */

function goBackToSurprises() {

    window.location.href =
        "index.html";

}


/* ==================================================
   CONFETTI EFFECT
================================================== */

function createConfetti() {

    const confettiSymbols = [

        "🎉",

        "✨",

        "💜",

        "🎈",

        "⭐",

        "🎂",

        "🎁"

    ];


    // Create 30 confetti pieces

    for (
        let i = 0;
        i < 30;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );


        confetti.innerHTML =
            confettiSymbols[
                Math.floor(
                    Math.random() *
                    confettiSymbols.length
                )
            ];


        confetti.style.position =
            "fixed";


        confetti.style.left =
            Math.random() *
            100 +
            "%";


        confetti.style.top =
            "-30px";


        confetti.style.fontSize =
            (
                20 +
                Math.random() *
                20
            ) +
            "px";


        confetti.style.zIndex =
            "3000";


        confetti.style.pointerEvents =
            "none";


        const duration =
            2 +
            Math.random() *
            3;


        confetti.animate(

            [

                {

                    transform:
                        "translateY(0) rotate(0deg)",

                    opacity: 1

                },

                {

                    transform:
                        "translateY(110vh) rotate(720deg)",

                    opacity: 0

                }

            ],

            {

                duration:
                    duration *
                    1000,

                easing:
                    "ease-in"

            }

        );


        document.body.appendChild(
            confetti
        );


        // Remove confetti

        setTimeout(

            function() {

                confetti.remove();

            },

            duration *
            1000

        );

    }

}


/* ==================================================
   CLOSE POPUPS BY CLICKING OUTSIDE
================================================== */

document.addEventListener(

    "click",

    function(event) {


        // Hint popup

        const hintPopup =
            document.getElementById(
                "hintPopup"
            );


        if (
            event.target ===
            hintPopup
        ) {

            closeHint();

        }


        // Found popup

        const foundPopup =
            document.getElementById(
                "foundPopup"
            );


        if (
            event.target ===
            foundPopup
        ) {

            closeFoundPopup();

        }

    }

);

/* ==================================================
   OPEN BIRTHDAY CAKE
================================================== */

function openCake() {

    // Hide treasure chest

    const treasurePopup =
        document.getElementById(
            "treasurePopup"
        );


    if (treasurePopup) {

        treasurePopup.style.display =
            "none";

    }


    // Show cake popup

    const cakePopup =
        document.getElementById(
            "cakePopup"
        );


    if (cakePopup) {

        cakePopup.style.display =
            "flex";

    }

}

/* ==================================================
   MAKE A WISH
================================================== */

function makeWish() {

    // Get all candles

    const candles =
        document.querySelectorAll(
            ".candle"
        );


    // Blow out candles

    candles.forEach(

        function(candle) {

            candle.classList.add(
                "blown"
            );

        }

    );


    // Change instruction

    const instruction =
        document.getElementById(
            "cakeInstruction"
        );


    if (instruction) {

        instruction.innerHTML =
            "✨ Your wish has been sent into the universe! ✨";

    }


    // Hide wish button

    const wishButton =
        document.getElementById(
            "wishButton"
        );


    if (wishButton) {

        wishButton.style.display =
            "none";

    }


    // Show wish result

    setTimeout(

        function() {

            const wishResult =
                document.getElementById(
                    "wishResult"
                );


            if (wishResult) {

                wishResult.style.display =
                    "block";

            }


            // Confetti

            createConfetti();

        },

        1000

    );

}

/* ==================================================
   GO TO FINAL SURPRISE
================================================== */

function goToFinalSurprise() {

    // Hide cake

    const cakePopup =
        document.getElementById(
            "cakePopup"
        );


    if (cakePopup) {

        cakePopup.style.display =
            "none";

    }


    // Show final surprise

    showFinalSurprise();

}