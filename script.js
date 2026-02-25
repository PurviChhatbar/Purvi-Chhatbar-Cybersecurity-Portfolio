const yearNode = document.getElementById('year');
const form = document.getElementById('contact-form');
const confirmation = document.getElementById('confirmation');

yearNode.textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name')?.toString().trim() || 'there';
  confirmation.textContent = `Thanks ${name}, our security team will contact you shortly.`;
  form.reset();
});
