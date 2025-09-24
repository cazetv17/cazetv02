const form = document.getElementById('water-form');
const resultSection = document.getElementById('result');
const litersSaved = document.getElementById('liters-saved');
const annualSaved = document.getElementById('annual-saved');

form.addEventListener('submit', e => {
  e.preventDefault();

  let total = 0;

  if(document.getElementById('shower').checked) total += 12;
  if(document.getElementById('brush').checked) total += 6;
  if(document.getElementById('car').checked) total += 100;
  if(document.getElementById('rain').checked) total += 50;

  litersSaved.textContent = `${total} litros`;
  annualSaved.textContent = (total * 365).toLocaleString();

  resultSection.classList.remove('hidden');
});
