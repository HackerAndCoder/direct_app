import { state } from './state.js';
import { showView, getLoginFields, showLoginError } from './ui.js';

export function initAuth() {

  document.getElementById("login-button").addEventListener("click", (event) => { handleLogin(); })
  
  const savedToken = localStorage.getItem('token');
  
  if (savedToken) {
    state.token = savedToken;
    showView('chatlist-view');
  } else {
    showView('login-view');
  }
}

export async function handleLogin() {
  const { username, password } = getLoginFields();

  alert("test");

  if (!username) {
    showLoginError("Please enter a username");
    return;
  }

  if (!password) {
    showLoginError("Please enter a password");
    return;
  }

  // api call here later
  state.currentUser = username;
  showView('chatlist-view');
}