/* ========================================
   WELCOME → BIRTHDAY
======================================== */

function showBirthday() {

    document.getElementById("welcomeScreen").style.display = "none";

    document.getElementById("birthdayScreen").style.display = "flex";

}


/* ========================================
   BIRTHDAY → GIFTS
======================================== */

function showGifts() {

    document.getElementById("birthdayScreen").style.display = "none";

    document.getElementById("giftScreen").style.display = "flex";

}


/* ========================================
   GIFTS → BIRTHDAY
======================================== */

function goToBirthday() {

    document.getElementById("giftScreen").style.display = "none";

    document.getElementById("birthdayScreen").style.display = "flex";

}


/* ========================================
   OPEN GIFT
======================================== */

function openGift(giftType) {

    if (giftType === "message") {

        document.getElementById("giftScreen").style.display = "none";

        document.getElementById("messageScreen").style.display = "flex";

    }


    else if (giftType === "memories") {

        document.getElementById("giftScreen").style.display = "none";

        document.getElementById("memoriesScreen").style.display = "flex";

    }


    else if (giftType === "surprise") {

        document.getElementById("giftScreen").style.display = "none";

        document.getElementById("surpriseScreen").style.display = "flex";

    }

}


/* ========================================
   OPEN SECRET LETTER
======================================== */

function openLetter() {

    const envelope =
        document.querySelector(".envelope");

    envelope.classList.add("open");

    document.getElementById(
        "openLetterButton"
    ).style.display = "none";


    setTimeout(function() {

        document.getElementById(
            "secretLetter"
        ).style.display = "block";

        typeMessage();

    }, 800);

}


/* ========================================
   TYPING MESSAGE
======================================== */

function typeMessage() {

    const message =
        "I just wanted to remind you how amazing and special you are. I hope this birthday brings you lots of happiness, beautiful memories, endless smiles, and everything you wish for. Thank you for being such a wonderful person. I hope you have the most incredible day! Happiest birthday to the most beautiful gurll! LOVE U BABY!!! 💜✨";


    let index = 0;


    const typingElement =
        document.getElementById(
            "typingMessage"
        );


    typingElement.innerHTML = "";


    function type() {

        if (index < message.length) {

            typingElement.innerHTML +=
                message.charAt(index);

            index++;

            setTimeout(type, 35);

        }

    }


    type();

}


/* ========================================
   SECRET MESSAGE → GIFTS
======================================== */

function goToGifts() {

    document.getElementById(
        "messageScreen"
    ).style.display = "none";


    document.getElementById(
        "giftScreen"
    ).style.display = "flex";

}


/* ========================================
   OPEN MEMORY POPUP
======================================== */

function openMemory(card) {

    const image =
        card.querySelector("img");

    const title =
        card.querySelector("h3");

    const text =
        card.querySelector("p");


    document.getElementById(
        "popupImage"
    ).src = image.src;


    document.getElementById(
        "popupTitle"
    ).innerText = title.innerText;


    document.getElementById(
        "popupText"
    ).innerText = text.innerText;


    document.getElementById(
        "memoryPopup"
    ).style.display = "flex";

}


/* ========================================
   CLOSE MEMORY POPUP
======================================== */

function closeMemory() {

    document.getElementById(
        "memoryPopup"
    ).style.display = "none";

}


/* ========================================
   MEMORIES → GIFTS
======================================== */

function goToGiftsFromMemories() {

    document.getElementById(
        "memoriesScreen"
    ).style.display = "none";


    document.getElementById(
        "giftScreen"
    ).style.display = "flex";

}


/* ========================================
   OPEN FINAL GIFT
======================================== */

function openFinalGift() {

    const gift =
        document.getElementById("finalGift");

    const button =
        document.getElementById("finalGiftButton");

    const message =
        document.getElementById("finalMessage");


    gift.classList.add("gift-open");

    button.style.display = "none";


    setTimeout(function() {

        message.style.display = "block";

        createConfetti();

    }, 1000);

}


/* ========================================
   CREATE CONFETTI
======================================== */

function createConfetti() {

    const emojis = [
        "🎉",
        "✨",
        "💜",
        "🎊",
        "⭐",
        "💫"
    ];


    for (
        let i = 0;
        i < 40;
        i++
    ) {

        const confetti =
            document.createElement("div");


        confetti.classList.add(
            "falling-confetti"
        );


        confetti.innerText =
            emojis[
                Math.floor(
                    Math.random()
                    * emojis.length
                )
            ];


        confetti.style.left =
            Math.random() * 100 + "%";


        confetti.style.animationDelay =
            Math.random() * 2 + "s";


        confetti.style.fontSize =
            Math.random() * 15 + 15 + "px";


        document.body.appendChild(
            confetti
        );


        setTimeout(function() {

            confetti.remove();

        }, 5000);

    }

}


/* ========================================
   FINAL SURPRISE → GIFTS
======================================== */

function goToGiftsFromSurprise() {

    document.getElementById(
        "surpriseScreen"
    ).style.display = "none";


    document.getElementById(
        "giftScreen"
    ).style.display = "flex";

}
/* ========================================
   OPEN BIRTHDAY GAME
======================================== */

function openGame() {

    window.location.href = "game.html";

}

function openQuest() {

    window.location.href = "quest.html";

}