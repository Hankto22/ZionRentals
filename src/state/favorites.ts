const KEY = "zionrentals_favs";

export const favorites = {
  get(): string[] {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  },
  toggle(id: string) {
    const f = this.get();
    const exist = f.includes(id);
    const updated = exist ? f.filter((x) => x !== id) : [...f, id];
    localStorage.setItem(KEY, JSON.stringify(updated));
    return updated;
  },
};