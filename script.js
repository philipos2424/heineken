(() => {
  const form = document.getElementById('rsvpForm');
  const confirmView = document.getElementById('rsvpConfirm');
  const btnYes = document.getElementById('btnYes');
  const btnNo = document.getElementById('btnNo');
  const errorEl = document.getElementById('formError');
  const fields = {
    name: document.getElementById('fName'),
    email: document.getElementById('fEmail'),
  };

  let attending = null;

  function clearError() {
    errorEl.hidden = true;
    errorEl.textContent = '';
  }

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }

  function setAttending(value) {
    attending = value;
    btnYes.classList.toggle('is-active', value === 'yes');
    btnNo.classList.toggle('is-active', value === 'no');
    clearError();
  }

  btnYes.addEventListener('click', () => setAttending('yes'));
  btnNo.addEventListener('click', () => setAttending('no'));

  form.addEventListener('input', clearError);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!attending) {
      return showError('Please let us know whether you can attend.');
    }
    if (!fields.name.value.trim()) {
      return showError('Please enter your name.');
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(fields.email.value)) {
      return showError('Please enter a valid email address.');
    }

    clearError();

    const isNo = attending === 'no';
    document.getElementById('confirmTitle').textContent = isNo ? "We'll miss you" : 'Thank you!';
    document.getElementById('confirmBody').textContent = isNo
      ? "We're sorry you can't join us — thank you for letting us know. We hope to celebrate with you another time."
      : "Your place is reserved. We can't wait to share this milestone with you. A confirmation will follow by email.";
    document.getElementById('confirmName').textContent = fields.name.value.trim();

    form.hidden = true;
    confirmView.hidden = false;
  });

  document.getElementById('editRsvp').addEventListener('click', () => {
    confirmView.hidden = true;
    form.hidden = false;
  });
})();
