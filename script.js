/*=====================================================
  HAPPY BIRTHDAY MY LOVE
  SCRIPT.JS (PART 3A)
=====================================================*/

/* --------------------------
   DOM ELEMENTS
-------------------------- */

const typing = document.getElementById("typing");

const startBtn = document.getElementById("startBtn");

const secretBtn = document.getElementById("song2");

const music1 = document.getElementById("music1");

const music2 = document.getElementById("music2");

const slide = document.getElementById("slideImage");

const video = document.getElementById("bgVideo");


/* --------------------------
   LOVE LETTER
-------------------------- */

const message =

`My Dearest Wife,

Happy Birthday to the love of my life.

Every sunrise reminds me how blessed I am to have you.

Thank you for standing beside me through every season.

You are my best friend,
my peace,
my answered prayer,
and the greatest gift God has ever given me.

May this birthday bring you endless joy,
good health,
success,
and happiness.

I love you today...

I love you tomorrow...

I will love you forever.

❤️ Happy Birthday My Queen ❤️`;

let index = 0;

function typeWriter(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter,45);

    }

}


/* --------------------------
   PHOTO SLIDESHOW
-------------------------- */

const photos = [
"1.jpg",
"2.jpg",
"3.jpg",
"4.jpg",
"5.jpg",
"6.jpg",
"7.jpg",
"8.jpg",
"9.jpg",
"10.jpg"
];

let current = 0;

function nextPhoto(){

current++;

if(current >= photos.length){

current = 0;

}

slide.style.opacity = 0;

setTimeout(()=>{

slide.src = photos[current];

slide.style.opacity = 1;

},500);

}

setInterval(nextPhoto,3500);


/* --------------------------
   START BUTTON
-------------------------- */

startBtn.onclick = () => {

    // Pause the background video
    video.pause();

    // Stop Music 2 if it was playing
    music2.pause();
    music2.currentTime = 0;

    // Play Music 1
    music1.play();

    // Change button text
    startBtn.innerHTML = "❤️ Enjoy Our Journey ❤️";

    // Start typing effect
    if(index === 0){
        typeWriter();
    }

};

/* --------------------------
   FALLING ROSES
-------------------------- */

function createRose(){

const rose = document.createElement("div");

rose.className="rose";

rose.innerHTML="🌹";

rose.style.left=Math.random()*100+"vw";

rose.style.animationDuration=

(5+Math.random()*4)+"s";

rose.style.fontSize=

(20+Math.random()*20)+"px";

document.body.appendChild(rose);

setTimeout(()=>{

rose.remove();

},9000);

}

setInterval(createRose,250);


/* --------------------------
   FLOATING HEARTS
-------------------------- */

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=

(20+Math.random()*20)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,600);


/* --------------------------
   SPARKLES
-------------------------- */

function createSparkle(){

const star=document.createElement("div");

star.className="sparkle";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},2000);

}

setInterval(createSparkle,180);


/* --------------------------
   SECRET BUTTON
-------------------------- */

let running = true;

setTimeout(()=>{

running = false;

},10000);


// -----------------------------
// RUN AWAY BUTTON
// -----------------------------

let canRun = true;

// Stop running after 20 seconds
setTimeout(() => {
    canRun = false;
}, 20000);

// Distance before it escapes
const escapeDistance = 120;

document.addEventListener("mousemove", (e) => {

    if (!running) return;

    const rect = secretBtn.getBoundingClientRect();

    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const dx = e.clientX - buttonCenterX;
    const dy = e.clientY - buttonCenterY;

    const distance = Math.sqrt(dx * dx + dy * dy);

    // Cursor is close
    if (distance < escapeDistance) {

        const x = Math.random() * (window.innerWidth - rect.width);
        const y = Math.random() * (window.innerHeight - rect.height);

        secretBtn.style.position = "fixed";
        secretBtn.style.left = x + "px";
        secretBtn.style.top = y + "px";
    }

});


/* --------------------------
   MOBILE SUPPORT
-------------------------- */

secretBtn.addEventListener("touchstart",(e)=>{

if(!running) return;

e.preventDefault();

const x=Math.random()*

(window.innerWidth-180);

const y=Math.random()*

(window.innerHeight-100);

secretBtn.style.position="fixed";

secretBtn.style.left=x+"px";

secretBtn.style.top=y+"px";

});


/* --------------------------
   AFTER 10 SECONDS
-------------------------- */

setTimeout(()=>{

secretBtn.innerHTML="🎵 Click Me Now ❤️";

secretBtn.style.position="relative";

secretBtn.style.left="0";

secretBtn.style.top="0";

},10000);


/* --------------------------
   SECOND SONG
-------------------------- */

secretBtn.onclick = () => {

    // Stop Music 1
    music1.pause();
    music1.currentTime = 0;

    // Keep the video paused
    video.pause();

    // Play Music 2
    music2.play();

alert("❤️ Surprise! This song is especially for you. ❤️");

};