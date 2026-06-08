const FOCUS_TIME = 25;
const SHORT_BREAK_TIME = 5;
const LONG_BREAK_TIME = 15;

// const FOCUS_TIME = 25 * 60;
// const SHORT_BREAK_TIME = 5 * 60;
// const LONG_BREAK_TIME = 15 * 60;

const context = {
    '1': FOCUS_TIME,
    '2': SHORT_BREAK_TIME,
    '3': LONG_BREAK_TIME
}

const timerDisplay = document.querySelector('.timer-card__time')
const timerForm = document.querySelector('.timer-card__form')

const timerButtonIcon = document.querySelector('.timer-card__form .icon')
const timerButton = timerForm.querySelector('.button')

let currentMode = '1'
let remainingSeconds = FOCUS_TIME;
let intervalId = null

function startTimer() {
    timerButton.lastChild.textContent = 'Pausar'
    timerButtonIcon.classList.replace('icon--play', 'icon--pause')
    intervalId = setInterval(() => {
        remainingSeconds--
        timerDisplay.textContent = formatTimer(remainingSeconds)
        if (remainingSeconds < 0) {
            pauseTimer()
            resetTimer(currentMode)
        }
    }, 1000)
}

function pauseTimer() {
    timerButton.lastChild.textContent = 'Começar'
    timerButtonIcon.classList.replace('icon--pause', 'icon--play')
    clearInterval(intervalId)
    intervalId = null
}


timerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (intervalId) {
        pauseTimer()
    } else {
        startTimer()
    }
})


function formatTimer(seconds) {

    const date = new Date(seconds * 1000);

    return date.toLocaleTimeString('pt-BR', {
        minute: '2-digit',
        second: '2-digit',
        timeZone: 'UTC'
    })
}

// 1, 2 ou 3
export function resetTimer(mode) {
    currentMode = mode;
    if (intervalId) {
        pauseTimer()
    }
    remainingSeconds = context[mode]
    timerDisplay.textContent = formatTimer(remainingSeconds)
}

resetTimer(1)