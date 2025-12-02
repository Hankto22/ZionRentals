export type User = {
  name: string;
  email: string;
  password: string;
};

const KEY = "zionrentals_user";

export const auth = {
  getUser(): User | null {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  },

  register(user: User) {
    localStorage.setItem(KEY, JSON.stringify(user));
  },

  login(email: string, password: string): boolean {
    const user = this.getUser();
    if (!user) return false;
    return user.email === email && user.password === password;
  },

  logout() {
    localStorage.removeItem(KEY);
  },
};