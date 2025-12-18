/* JavaScript form*/
const form = document.querySelector('.contact-form');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // prevent actual form submission
  const name = document.getElementById('name').value;
  alert(`Thank you, ${name}! Your message has been received. Looking forward to getting in touch.`);
  form.reset(); // clear the form after submission
});