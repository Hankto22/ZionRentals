export type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

const KEY = "zion_notifications";

export const notify = {
  get(): Notification[] {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },

  push(title: string, message: string) {
    const list = this.get();
    list.unshift({
      id: Math.random().toString(36).slice(2),
      title,
      message,
      time: new Date().toISOString(),
      read: false,
    });
    localStorage.setItem(KEY, JSON.stringify(list));
  },

  markRead(id: string) {
    const list = this.get().map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    localStorage.setItem(KEY, JSON.stringify(list));
  },

  unreadCount() {
    return this.get().filter((n) => !n.read).length;
  },
};