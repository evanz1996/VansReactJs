document.getElementById('enrollForm').addEventListener('submit', function (event) {
  event.preventDefault();

  const name = event.target.name.value.trim();
  const email = event.target.email.value.trim();
  const level = event.target.level.value;
  const goal = event.target.goal.value.trim();
  const messageEl = document.getElementById('message');

  if (!name || !email || !level || !goal) {
    messageEl.textContent = 'Please complete all fields before submitting.';
    messageEl.style.color = '#c03a28';
    return;
  }

  messageEl.textContent = `Thanks ${name}! Your inquiry has been received. We will contact ${email} within 24 hours.`;
  messageEl.style.color = '#1f6a3a';

  event.target.reset();
  // integrate with backend / send to API or email provider here
});

// image fallback handler for any broken external images
window.addEventListener('load', function () {
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      this.src = 'https://via.placeholder.com/800x600?text=Image+Not+Available';
      this.alt = 'Fallback image';
    });
  });
});
