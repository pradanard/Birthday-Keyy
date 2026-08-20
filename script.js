/* ============================================
   ELEMENTS
============================================ */

const opening =
    document.getElementById("opening");

const main =
    document.getElementById("main");

const music =
    document.getElementById("music");

const musicBtn =
    document.getElementById("musicBtn");

let musicPlaying = false;


/* ============================================
   START WEBSITE
============================================ */

document
    .getElementById("startBtn")
    .addEventListener("click", () => {

        opening.style.opacity = "0";

        main.style.opacity = "1";

        setTimeout(() => {

            opening.style.display = "none";

        }, 1500);

        music.volume = 0.4;

        music.play()
            .then(() => {

                musicPlaying = true;

                musicBtn.textContent = "🎵";

            })
            .catch(() => {

                musicPlaying = false;

            });

        startFloatingHearts();

    });


/* ============================================
   MUSIC
============================================ */

musicBtn.addEventListener("click", () => {

    if (musicPlaying) {

        music.pause();

        musicPlaying = false;

        musicBtn.textContent = "🔇";

    } else {

        music.play();

        musicPlaying = true;

        musicBtn.textContent = "🎵";

    }

});


/* ============================================
   CAKE GAME
============================================ */

const flame =
    document.getElementById("flame");

const candleBtn =
    document.getElementById("candleBtn");

const cakeMessage =
    document.getElementById("cakeMessage");


function blowCandle() {

    flame.classList.add("off");

    cakeMessage.innerHTML =
        "Make a wish, Keyy. ✨<br>" +
        "May every beautiful dream find its way to you. ♡";

    createConfetti(80);

}


candleBtn.addEventListener(
    "click",
    blowCandle
);

flame.addEventListener(
    "click",
    blowCandle
);


/* ============================================
   HEART GAME
============================================ */

const heartGame =
    document.getElementById("heartGame");

const scoreDisplay =
    document.getElementById("score");

const timerDisplay =
    document.getElementById("timer");

const startOverlay =
    document.getElementById("gameStartOverlay");

const startHeartGame =
    document.getElementById("startHeartGame");

const heartResult =
    document.getElementById("heartResult");

let score = 0;

let time = 20;

let gameRunning = false;

let heartInterval;

let timerInterval;


/* START HEART GAME */

startHeartGame.addEventListener(
    "click",
    startGame
);


function startGame() {

    score = 0;

    time = 20;

    gameRunning = true;

    scoreDisplay.textContent = score;

    timerDisplay.textContent = time;

    heartResult.textContent = "";

    startOverlay.style.display = "none";


    heartInterval =
        setInterval(
            createFallingHeart,
            600
        );


    timerInterval =
        setInterval(() => {

            time--;

            timerDisplay.textContent =
                time;

            if (time <= 0) {

                endGame();

            }

        }, 1000);

}


/* CREATE HEART */

function createFallingHeart() {

    if (!gameRunning) return;


    const heart =
        document.createElement("div");

    heart.className =
        "falling-heart";

    const hearts = [
        "♡",
        "♥",
        "💗",
        "💖",
        "💘"
    ];

    heart.textContent =
        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];


    const maxLeft =
        heartGame.clientWidth - 40;


    heart.style.left =
        Math.random() *
        maxLeft + "px";


    heart.style.animationDuration =
        (Math.random() * 2 + 2)
        + "s";


    heart.addEventListener(
        "pointerdown",
        () => {

            if (!gameRunning)
                return;

            score++;

            scoreDisplay.textContent =
                score;

            heart.remove();

        }
    );


    heartGame.appendChild(
        heart
    );


    setTimeout(() => {

        heart.remove();

    }, 4500);

}


/* END GAME */

function endGame() {

    gameRunning = false;

    clearInterval(
        heartInterval
    );

    clearInterval(
        timerInterval
    );


    document
        .querySelectorAll(
            ".falling-heart"
        )
        .forEach(
            heart => heart.remove()
        );


    let message = "";


    if (score >= 18) {

        message =
            `You caught ${score} hearts! 💗<br>
             That's a lot of love for one birthday girl. ♡`;

    } else if (score >= 10) {

        message =
            `You caught ${score} hearts! 💕<br>
             Not bad, Keyy!`;

    } else {

        message =
            `You caught ${score} hearts! ♡<br>
             Maybe you were too busy being cute.`;

    }


    heartResult.innerHTML =
        message;


    startOverlay.style.display =
        "flex";

    startHeartGame.textContent =
        "Play Again 💗";

}


/* ============================================
   GIFT GAME
============================================ */

const gifts =
    document.querySelectorAll(".gift");

const giftMessage =
    document.getElementById("giftMessage");


gifts.forEach(gift => {

    gift.addEventListener(
        "click",
        () => {

            const number =
                gift.dataset.gift;


            gifts.forEach(g => {

                g.style.pointerEvents =
                    "none";

            });


            if (number === "2") {

                giftMessage.innerHTML =

                    `You found the special gift! 🎁<br><br>
                     Your real gift is a wish:<br>
                     May your 18th year be filled
                     with happiness, love,
                     and beautiful memories. ♡`;

                createConfetti(100);

            } else {

                giftMessage.innerHTML =

                    `A cute surprise! ✨<br>
                     But there is still one more gift
                     waiting for you...`;

            }

        }
    );

});


/* ============================================
   LETTER
============================================ */

const letterBtn =
    document.getElementById("letterBtn");

const letter =
    document.getElementById("letter");

const letterText =
    document.getElementById("letterText");


const message = `

Happy 18th Birthday, Keyy. ♡


Today is your special day,
and I just want you to know
how incredibly precious you are.


Eighteen years ago,
the world became a little more beautiful
because you were born.


And now, as you begin
this new chapter of your life,
I hope you know how far you've come.


I hope you always have
a reason to smile,
even on the days that feel difficult.


I hope the dreams
you've been quietly chasing
slowly find their way
into reality.


I hope you meet people
who genuinely care about you,
people who appreciate your heart,
your smile, your kindness,
and everything that makes you,
you.


Whenever life feels heavy,
I hope you remember
that you are stronger
than you think.


Don't be afraid to grow.

Don't be afraid to change.

And please never think
that you are not enough.


You have already made it
through so many things
to get here.


So be proud of yourself.


Thank you for being
the Keyy that I know.


Thank you for every smile,
every little moment,
every story,
and every memory
that somehow became special.


I don't know exactly
what the future will look like,


but I hope this new chapter
brings you countless reasons
to laugh,


beautiful moments
to remember,


and dreams worth chasing.


Once again...


Happy 18th Birthday, Keyy. 🎂♡


May this year be kinder,
brighter,
and more beautiful for you.


And wherever life takes you,


I hope you always remember
that you are someone
worth celebrating.


♡
`;


let letterOpened = false;


letterBtn.addEventListener(
    "click",
    () => {

        if (letterOpened)
            return;


        letterOpened = true;

        letter.classList.add("show");

        letterText.textContent = "";

        typeLetter(0);

    }
);


/* TYPEWRITER */

function typeLetter(index) {

    if (
        index >=
        message.length
    ) {

        createConfetti(120);

        return;

    }


    letterText.textContent +=
        message.charAt(index);


    setTimeout(
        () => {

            typeLetter(index + 1);

        },
        20
    );

}


/* ============================================
   FLOATING HEARTS
============================================ */

function startFloatingHearts() {

    setInterval(() => {

        const heart =
            document.createElement("div");


        heart.className =
            "float-heart";


        const list = [
            "♡",
            "♥",
            "💗",
            "💕"
        ];


        heart.textContent =
            list[
                Math.floor(
                    Math.random() *
                    list.length
                )
            ];


        heart.style.left =
            Math.random() *
            100 + "vw";


        heart.style.fontSize =
            Math.random() *
            18 + 15 + "px";


        heart.style.setProperty(
            "--move",
            Math.random() *
            160 - 80 + "px"
        );


        heart.style.animationDuration =
            Math.random() *
            4 + 5 + "s";


        document.body.appendChild(
            heart
        );


        setTimeout(() => {

            heart.remove();

        }, 9000);


    }, 1000);

}


/* ============================================
   CONFETTI
============================================ */

function createConfetti(amount = 100) {

    const colors = [
        "#ed91b6",
        "#ffffff",
        "#ffd166",
        "#d99ac0",
        "#e8c4d4"
    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement("div");


        piece.className =
            "confetti";


        piece.style.left =
            Math.random() *
            100 + "vw";


        piece.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        const animation =
            piece.animate(

                [
                    {
                        transform:
                            "translateY(0) rotate(0)",
                        opacity: 1
                    },

                    {
                        transform:
                            `translateY(110vh)
                             rotate(${Math.random() * 1000}deg)`,
                        opacity: 0
                    }
                ],

                {
                    duration:
                        Math.random() *
                        2500 +
                        2500,

                    easing:
                        "cubic-bezier(.2,.8,.3,1)"
                }

            );


        document.body.appendChild(
            piece
        );


        animation.onfinish =
            () => piece.remove();

    }

}