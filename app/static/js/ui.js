export function showView(id) {
  document.querySelectorAll('.view').forEach((el) => { el.style.display = 'none'; });
  document.getElementById(id).style.display = 'block';
}

export function getLoginFields() {
  return {
    username: document.getElementById("username-input").value,
    password: document.getElementById("password-input").value
  }
}

export function showLoginError(msg) {
  const err = document.getElementById('login-error');
  err.textContent = msg;
  err.style.display = 'block';
}

export function clearLoginError() {
  const err = document.getElementById('login-error');
  err.style.display = 'none';
}