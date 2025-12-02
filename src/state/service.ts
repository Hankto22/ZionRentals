export type ServiceRecord = {
  id: string;
  carId: string;
  title: string;
  cost: number;
  date: string;
  status: "pending" | "done";
};

const KEY = "zion_service_records";

export const serviceState = {
  get(): ServiceRecord[] {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  },

  add(rec: ServiceRecord) {
    const list = this.get();
    list.unshift(rec);
    localStorage.setItem(KEY, JSON.stringify(list));
  },

  markDone(id: string) {
    const list = this.get().map((s) =>
      s.id === id ? { ...s, status: "done" } : s
    );
    localStorage.setItem(KEY, JSON.stringify(list));
  },
};