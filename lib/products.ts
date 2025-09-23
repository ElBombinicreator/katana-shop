export type Product = {
  id: string;
  title: string;
  price: number;
  category: string;
  desc: string;
};

export const PRODUCTS: Product[] = [
  { id: "k1", title: "Katana Classic 5.5\"",
    price: 699, category: "classic",
    desc: "Wyważone, codzienne cięcie." },

  { id: "k2", title: "Katana Pro 6.0\"",
    price: 999, category: "pro",
    desc: "Stal VG10, mikro-poler." },

  { id: "k3", title: "Katana Degażówki 6.0\"",
    price: 1099, category: "thinning",
    desc: "40 zębów, miękkie blendy." },

  { id: "k4", title: "Katana Pro Lefty 6.0\"",
    price: 1049, category: "lefty",
    desc: "Wersja leworęczna Pro." },

  { id: "st1", title: "Katana Student 5.5\"",
    price: 349, category: "students",
    desc: "Start dla uczniów." },

  { id: "srv1", title: "Ostrzenie 1 szt.",
    price: 89, category: "sharpen",
    desc: "Solingen: kalibracja + poler." },

  { id: "srv3", title: "Ostrzenie – pakiet 3 szt.",
    price: 239, category: "sharpen",
    desc: "Pakiet oszczędny (3 szt.)." },

  { id: "a1", title: "Etui magnetyczne",
    price: 149, category: "accessories",
    desc: "Bezpieczny transport." },
];

export const CATEGORIES = [
  { key: "classic", name: "Classic" },
  { key: "pro", name: "Pro" },
  { key: "thinning", name: "Degażówki" },
  { key: "lefty", name: "Leworęczne" },
  { key: "students", name: "Dla uczniów" },
  { key: "sharpen", name: "Ostrzenie" },
  { key: "limited", name: "Limited" },
  { key: "accessories", name: "Akcesoria" },
  { key: "leasing", name: "Leasing" },
];

export default PRODUCTS;
