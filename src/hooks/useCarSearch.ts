import { useMemo, useState } from "react";
import type { Car } from "../data/carsData";

export type CarFilters = {
  search: string;
  categories: string[];      // multi-select
  minPrice: number;
  maxPrice: number;
  transmission: string[];    // e.g. ["Automatic"]
  seats: number | null;      // minimum seats
  sort: "priceAsc" | "priceDesc" | "powerDesc" | "nameAsc";
};

export const useCarSearch = (cars: Car[]) => {
  const [filters, setFilters] = useState<CarFilters>({
    search: "",
    categories: [],
    minPrice: 0,
    maxPrice: 1000000,
    transmission: [],
    seats: null,
    sort: "priceAsc",
  });

  const update = (patch: Partial<CarFilters>) =>
    setFilters((prev) => ({ ...prev, ...patch }));

  const filtered = useMemo(() => {
    let list = [...cars];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.brand.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }

    if (filters.categories.length) {
      list = list.filter((c) => filters.categories.includes(c.category));
    }

    list = list.filter(
      (c) =>
        c.pricePerDay >= filters.minPrice &&
        c.pricePerDay <= filters.maxPrice
    );

    if (filters.transmission.length) {
      list = list.filter((c) =>
        filters.transmission.includes(c.transmission)
      );
    }

    if (filters.seats) {
      list = list.filter((c) => c.seats >= filters.seats!);
    }

    switch (filters.sort) {
      case "priceAsc":
        list.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case "priceDesc":
        list.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case "powerDesc":
        list.sort((a, b) => (b.powerHP || 0) - (a.powerHP || 0));
        break;
      case "nameAsc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return list;
  }, [cars, filters]);

  return { filters, update, results: filtered };
};