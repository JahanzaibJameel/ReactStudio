import { readStorage, writeStorage } from '../utils/localStorageHelpers';
import { nanoid } from 'nanoid';

export function getAppState() {
  return readStorage();
}

export function getUsers() {
  const s = readStorage();
  return s.users || [];
}

export function getPosts() {
  const s = readStorage();
  return s.posts || [];
}

export function getUserByEmail(email) {
  const s = readStorage();
  return (s.users || []).find(u => u.email === email);
}

export function createUser({ name, email, password }) {
  const s = readStorage();
  if ((s.users || []).some(u => u.email === email)) {
    throw new Error('Email exists');
  }
  const user = { id: nanoid(), name, email, password, role: 'user' };
  s.users.push(user);
  s.currentUser = { id: user.id, name: user.name, email: user.email, role: user.role };
  writeStorage(s);
  return s.currentUser;
}

export function loginUser({ email, password }) {
  const s = readStorage();
  const user = (s.users || []).find(u => u.email === email && u.password === password);
  if (!user) throw new Error('Invalid credentials');
  s.currentUser = { id: user.id, name: user.name, email: user.email, role: user.role };
  writeStorage(s);
  return s.currentUser;
}

export function logoutUser() {
  const s = readStorage();
  s.currentUser = null;
  writeStorage(s);
}

export function updateProfile({ id, name, email, password }) {
  const s = readStorage();
  const idx = (s.users || []).findIndex(u => u.id === id);
  if (idx === -1) throw new Error('User not found');
  s.users[idx] = { ...s.users[idx], name, email, password: password || s.users[idx].password };
  s.currentUser = { id: s.users[idx].id, name: s.users[idx].name, email: s.users[idx].email, role: s.users[idx].role };
  writeStorage(s);
  return s.currentUser;
}

export function createPost({ title, content, authorId }) {
  const s = readStorage();
  const post = { id: nanoid(), title, content, authorId, createdAt: Date.now() };
  s.posts.unshift(post);
  writeStorage(s);
  return post;
}

export function updatePost({ id, title, content }) {
  const s = readStorage();
  const idx = (s.posts || []).findIndex(p => p.id === id);
  if (idx === -1) throw new Error('Post not found');
  s.posts[idx] = { ...s.posts[idx], title, content };
  writeStorage(s);
  return s.posts[idx];
}

export function deletePost(id) {
  const s = readStorage();
  s.posts = (s.posts || []).filter(p => p.id !== id);
  writeStorage(s);
}

export function changeUserRole(userId, role) {
  const s = readStorage();
  s.users = (s.users || []).map(u => u.id === userId ? { ...u, role } : u);
  writeStorage(s);
}

export function setTheme(theme) {
  const s = readStorage();
  s.theme = theme;
  writeStorage(s);
  return theme;
}

export function getTheme() {
  const s = readStorage();
  return s.theme || 'light';
}
