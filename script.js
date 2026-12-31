const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const hint = document.getElementById('hint');
const front = letter.querySelector('.front');
const reverse = letter.querySelector('.reverse');

envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  envelope.disabled = true;
  hint.textContent = '';
  setTimeout(() => envelope.classList.add('gone'), 1400);
  setTimeout(() => {
    envelope.hidden = true;
    letter.hidden = false;
    letter.focus({ preventScroll: true });
    hint.textContent = 'Tap the letter to flip it';
  }, 1900);
});

letter.addEventListener('click', () => {
  const flipped = letter.classList.toggle('flipped');
  front.setAttribute('aria-hidden', flipped);
  reverse.setAttribute('aria-hidden', !flipped);
});
