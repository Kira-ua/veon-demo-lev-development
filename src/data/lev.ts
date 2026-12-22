// Facts only from veon/client.json (products_services, contacts, B-F001/B-F005/B-F006/B-F012/B-F018).
// Images: client's own renders from the current site, processed to WebP in public/img/.

export type City = "lviv" | "kyiv" | "bukovel";
export type Kind = "home" | "hotel";
export type Status = "building" | "done";

export interface Project {
  slug: string;
  name: string;
  city: City;
  kind: Kind;
  status: Status;
  address: string;
  /** status line exactly as the client's site shows it */
  statusText: string;
  klass?: string;
  note?: string;
  image: string;
  alt: string;
}

export const phoneMain = { display: "+38 067 120 22 30", href: "tel:+380671202230" };
export const phoneSecond = { display: "+38 067 738 90 04", href: "tel:+380677389004" };
export const email = "marketing@lev-development.com.ua";
export const telegram = "https://t.me/levdevelopment";
export const mapMain = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вул. Малоголосківська, 30");
export const hours = "Пн–Пт 9:00–18:00, Сб 10:00–14:00";

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/lev_development/" },
  { name: "Facebook", href: "https://www.facebook.com/lev.development" },
  { name: "LinkedIn", href: "https://ua.linkedin.com/company/lev-development" },
];

export const cityName: Record<City, string> = { lviv: "Львів", kyiv: "Київ", bukovel: "Буковель" };

export const projects: Project[] = [
  {
    slug: "vero", name: "VERO", city: "lviv", kind: "home", status: "building",
    address: "Львів-Сокільники, вул. Спортивна", statusText: "Будується, здача — 2 квартал 2028",
    klass: "Бізнес-клас", note: "П’ятиповерхові будинки, квартири від 1 до 3 кімнат, формат VERO Living Club.",
    image: "vero-45", alt: "ЖК VERO, Львів-Сокільники, візуалізація",
  },
  {
    slug: "soul-park", name: "SOUL PARK", city: "lviv", kind: "home", status: "building",
    address: "Львів, вул. П. Орлика, 52–60", statusText: "Будується, здача — 2 квартал 2027",
    klass: "Бізнес-клас",
    image: "soul-park-45", alt: "ЖК SOUL PARK, Львів, вулиця П. Орлика, візуалізація",
  },
  {
    slug: "central-hills", name: "Central Hills", city: "kyiv", kind: "home", status: "building",
    address: "Київ, пров. Лисогірський", statusText: "Будується, здача — II квартал 2027",
    image: "central-hills-45", alt: "ЖК Central Hills, Київ, провулок Лисогірський, візуалізація",
  },
  {
    slug: "life-story", name: "Life Story", city: "kyiv", kind: "home", status: "building",
    address: "Київ, вул. Метрологічна", statusText: "Будується",
    image: "life-story-45", alt: "ЖК Life Story, Київ, вулиця Метрологічна, візуалізація",
  },
  {
    slug: "feel-house", name: "FEEL HOUSE", city: "lviv", kind: "home", status: "done",
    address: "Львів-Сокільники, вул. Червоної Калини, 8", statusText: "Введено в експлуатацію",
    image: "feel-sq", alt: "ЖК FEEL HOUSE, Львів-Сокільники",
  },
  {
    slug: "silent-park", name: "SILENT PARK", city: "lviv", kind: "home", status: "done",
    address: "Львів, вул. П. Орлика, 30, 30А", statusText: "Введено в експлуатацію", klass: "Бізнес-клас",
    image: "silent-sq", alt: "ЖК SILENT PARK, Львів, вулиця П. Орлика",
  },
  {
    slug: "hygge-lux", name: "HYGGE LUX", city: "lviv", kind: "home", status: "done",
    address: "Львів, вул. Пимоненка, 14А", statusText: "Введено в експлуатацію",
    image: "hyggelux-sq", alt: "ЖК HYGGE LUX, Львів, вулиця Пимоненка",
  },
  {
    slug: "perfect-life", name: "PERFECT LIFE", city: "lviv", kind: "home", status: "done",
    address: "Львів-Винники, вул. Галицька", statusText: "Введено в експлуатацію",
    image: "perfect-sq", alt: "ЖК PERFECT LIFE, Винники, вулиця Галицька",
  },
  {
    slug: "hygge", name: "HYGGE", city: "lviv", kind: "home", status: "done",
    address: "Львів, вул. Пасічна", statusText: "Введено в експлуатацію",
    image: "hygge-sq", alt: "ЖК HYGGE, Львів, вулиця Пасічна",
  },
  {
    slug: "lev-lifestyle-hotel", name: "LEV Lifestyle Hotel", city: "lviv", kind: "hotel", status: "done",
    address: "Львів, вул. Т. Шевченка", statusText: "Введено в експлуатацію", klass: "Апарт-готель",
    image: "hotel-sq", alt: "LEV Lifestyle Hotel, Львів, вулиця Шевченка, візуалізація",
  },
  {
    slug: "ikon-resort", name: "IKON Resort", city: "bukovel", kind: "hotel", status: "done",
    address: "Поляниця (Буковель), урочище Вишні", statusText: "Введено в експлуатацію", klass: "Курортний готель",
    image: "ikon-sq", alt: "IKON Resort, Поляниця, інтер’єр лобі",
  },
];

export const cityCount = (c: City) => projects.filter((p) => p.city === c).length;
