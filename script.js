// script.js
const button = document.getElementById('myButton');
const sound = document.getElementById('clickSound');

button.addEventListener('click', () => {
    // joue le son
    sound.currentTime = 0; // recommence au début si rapide clics
    sound.play();

    // feedback visuel temporaire
    button.classList.add('clicked');
    setTimeout(() => button.classList.remove('clicked'), 100);
});