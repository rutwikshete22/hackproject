// Simple localStorage helpers for persistence
export const storage = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback } catch { return fallback }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch {}
  }
}

export function uid(prefix='id') {
  return `${prefix}_${Math.random().toString(36).slice(2,8)}_${Date.now().toString(36)}`
}
