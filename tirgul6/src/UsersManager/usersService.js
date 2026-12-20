// שירות משתמשים - מערך המשתמשים נשמר ב- sessionStorage (תרגיל סעיף 1)
const USERS_KEY = 'users';
const CURRENT_KEY = 'currentUser';

const defaultUsers = [
  { id: 1, username: 'jsmith', name: 'John Smith', email: 'jsmith@example.com', role: 'User', password: '1234' },
  { id: 2, username: 'ajones', name: 'Alice Jones', email: 'ajones@example.com', role: 'Admin', password: '1234' },
  { id: 3, username: 'bwilson', name: 'Bob Wilson', email: 'bwilson@example.com', role: 'User', password: '1234' },
];

function loadUsers() {
  const saved = sessionStorage.getItem(USERS_KEY);
  if (saved) return JSON.parse(saved);
  sessionStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  return [...defaultUsers];
}

function saveUsers(users) {
  sessionStorage.setItem(USERS_KEY, JSON.stringify(users));
}

let currentUser = JSON.parse(sessionStorage.getItem(CURRENT_KEY)) || null;

// login - בודק אם המשתמש נמצא במערך ה- users (תרגיל סעיף 3)
export function login(username, password) {
  const users = loadUsers();
  const user = users.find(
    u => (u.username === username || u.email === username) && u.password === password
  );
  if (user) {
    setCurrentUser(user);
    return user;
  }
  return null;
}

// register - משתמש חדש נכנס למערך users שנשמר ב- session storage (תרגיל סעיף 1)
export function register(username, name, email, password) {
  const users = loadUsers();
  if (users.find(u => u.username === username))
    return { error: 'Username already taken.' };
  if (users.find(u => u.email === email))
    return { error: 'Email already registered.' };
  const newId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
  const newUser = { id: newId, username, name, email, role: 'User', password };
  users.push(newUser);
  saveUsers(users);
  return { user: newUser };
}

// עדכון פרטי משתמש (פרופיל + ניהול משתמשים)
export function updateUser(id, changes) {
  const users = loadUsers();
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return { error: 'User not found.' };
  if (changes.username && users.some(u => u.id !== id && u.username === changes.username))
    return { error: 'Username already taken.' };
  if (changes.email && users.some(u => u.id !== id && u.email === changes.email))
    return { error: 'Email already registered.' };
  users[index] = { ...users[index], ...changes };
  saveUsers(users);
  // אם עדכנו את המשתמש המחובר - לעדכן גם אותו
  if (currentUser && currentUser.id === id) setCurrentUser(users[index]);
  return { user: users[index] };
}

export function getUsers() {
  return loadUsers();
}

export function getCurrentUser() {
  return currentUser;
}

export function logout() {
  currentUser = null;
  sessionStorage.removeItem(CURRENT_KEY);
}

export function setCurrentUser(user) {
  currentUser = user;
  sessionStorage.setItem(CURRENT_KEY, JSON.stringify(user));
}
