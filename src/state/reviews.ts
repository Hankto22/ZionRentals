export type Review = {
  id: string;
  carId: string;
  name: string;
  rating: number;
  message: string;
  date: string;
};

const KEY = "zion_reviews";

export const reviewState = {
  get(): Review[] {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  },

  add(review: Review) {
    const reviews = this.get();
    reviews.push(review);
    localStorage.setItem(KEY, JSON.stringify(reviews));
  },

  forCar(carId: string): Review[] {
    return this.get().filter((r) => r.carId === carId);
  },
};