import type { Car } from "../data/carsData";

const KEY = "zion_fleet";

export const fleet = {
  get(): Car[] {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  },
  save(list: Car[]) {
    localStorage.setItem(KEY, JSON.stringify(list));
  },
  add(car: Car) {
    const list = this.get();
    list.push(car);
    this.save(list);
  },
  remove(id: string) {
    this.save(this.get().filter((c) => c.id !== id));
  },
  update(updated: Car) {
    const list = this.get().map((c) => (c.id === updated.id ? updated : c));
    this.save(list);
  },
};