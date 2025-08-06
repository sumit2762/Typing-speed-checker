const typingText = document.querySelector('.typing-text p')
const input = document.querySelector('.wrapper .input-field')
const time = document.querySelector('.time span b')
const mistakes = document.querySelector('.mistake span')
const wpm = document.querySelector('.wpm span')
const cpm = document.querySelector('.cpm span')
const btn = document.querySelector('button');

//set value
let timer;
let maxTime= 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistake =0;
let isTyping = false;


function loadParagraph(){
    const paragraph= [  "The dog barked loudly as the mailman approached the gate.",
        "She opened the book and smiled. It was her favorite story.",
        "A kite flew high in the sky, dancing with the wind.",
        "The coffee smelled amazing, warm and rich with flavor.",
        "He packed his bag and left for the mountains at dawn.",
        "The stars sparkled like diamonds in the quiet night sky.",
        "They laughed together, forgetting the worries of the day.",
        "The river flowed gently, reflecting the colors of the sunset.",
        "It was a cold morning, and fog covered the fields.",
        "She wrote a note and left it on the kitchen table.",
        "A bird sang from the tree, calling to its mate.",
        "The room was silent, filled only with the sound of typing.",
        "The cat stretched lazily in the warm patch of sunlight.",
        "Rain tapped on the window as the wind howled outside.",
        "His shoes were muddy, but he didn’t care anymore.",
        "The cake was soft, sweet, and full of chocolate chips.",
        "A bell rang, and the students rushed out of class.",
        "She tied her hair back and got ready to run.",
        "The wind chimes tinkled softly in the morning breeze.",
        "A new day began, full of hopes and fresh ideas."
];

const randomIndex = Math.floor(Math.random()*paragraph.length);
typingText.innerHTML='';
for(const char of paragraph[randomIndex]){
console.log(char);
typingText.innerHTML+= `<span>${char}</span>`;
}
typingText.querySelectorAll('span')[0].classList.add('active');
document.addEventListener('keydown',()=>input.focus());
typingText.addEventListener("click",()=>{
    input.focus()})
}

//Handle user input
function initTyping(){
    const char= typingText.querySelectorAll('span');
    const typedChar = input.value.charAt(charIndex);
    if(charIndex < char.length && timeLeft >0){

        if(!isTyping){
            timer = setInterval(initTime,1000);
            isTyping=true;
        }

        if(char[charIndex].innerText === typedChar){
            char[charIndex].classList.add('correct');
            console.log("correct");
        }
        else{
            mistake++ ;
            char[charIndex].classList.add('incorrect');
            console.log("incorrect");
        }
        charIndex++;
        char[charIndex].classList.add('active');

        mistakes.innerText = mistake;
        cpm.innerText = charIndex- mistake;
    }
    else{
clearInterval(timer);
input.value='';
    }
}

function initTime(){
    if(timeLeft>0){
        timeLeft--;
        time.innerText=timeLeft;
        let wpmVal = Math.round(((charIndex - mistake)/5) /(maxTime - timeLeft)*60);
        wpm.innerText = wpmVal;
    }
    else{
        clearInterval(timer);
    }
}

function reset(){
    loadParagraph();
    clearInterval(timer);
    timeLeft = maxTime;
    time.innerText= timeLeft;
    input.value='';
    charIndex = 0;
    mistake =0;
    isTyping = false;
    wpm.innerText=0;
    cpm.innerText=0;
    mistakes.innerText=0;
}


input.addEventListener("input",initTyping);
btn.addEventListener("click",reset);
loadParagraph();