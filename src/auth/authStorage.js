// src/auth/authStorage.js
const KEY = "veriphi_organiser";

export function setOrganiser(obj) {
  localStorage.setItem(KEY, JSON.stringify(obj));
}
export function getOrganiser() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}
export function clearOrganiser() {
  localStorage.removeItem(KEY);
}
export function isAuthed() {
  return !!getOrganiser();
}
