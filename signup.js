
  const signupForm = document.querySelector('.signup-form');
  signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Account created successfully!')
    window.location.href = 'login.html';
  });
