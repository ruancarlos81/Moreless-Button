var buttom = document.querySelector('#read-button');
button.addEventListener('Click', function() {
  var card = document.querySelector('.card');
  card.classList.toggle('active');

  if(card.classList.contains('active')) {
    return button.textContent = 'Read less';
  }
  button.textContent = 'Read more':
});