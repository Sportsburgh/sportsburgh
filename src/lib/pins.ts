import { create } from "zustand";
import { persist } from "zustand/middleware";
import { safeJSONStorage } from "@/lib/storage";

type Pins = {
  slugs: string[];
  toggle: (slug: string) => void;
};

export const usePins = create<Pins>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const has = get().slugs.includes(slug);
        set({
          slugs: has
            ? get().slugs.filter((item) => item !== slug)
            : [...get().slugs, slug],
        });
      },
    }),
    { name: "three-rivers-pins", storage: safeJSONStorage },
  ),
);
