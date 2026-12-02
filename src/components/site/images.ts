export type Pic = { src: string; w: number; h: number };
// Files live in public/assets/ and are served from /assets/ on any host.
const pic = (file: string, w: number, h: number): Pic => ({ src: `/assets/${file}`, w, h });

export const pics = {
  logo: pic("tandos_logo.png", 720, 555),
  bottomBun: pic("burger_bottom_bun.webp", 1000, 334),
  chicken: pic("burger_grilled_chicken.webp", 1000, 496),
  tomato: pic("burger_tomato.webp", 1000, 362),
  jalapeno: pic("burger_jalapeno.webp", 1000, 271),
  lettuce: pic("burger_lettuce.webp", 1000, 366),
  topBun: pic("burger_top_bun.webp", 1000, 437),
  mandi: pic("chicken_mandi.webp", 983, 767),
  wrap: pic("chicken_wrap.webp", 1200, 697),
  shawarma: pic("chicken_shawarma.webp", 483, 1415),
  grill: pic("flame_grill.webp", 960, 1200),
  platter: pic("grilled_chicken_platter.webp", 960, 1200),
  chilliDried: pic("deco_chilli_dried.webp", 304, 476),
  chilliFlakes: pic("deco_chilli_flakes.webp", 261, 293),
  chilliFresh: pic("deco_chilli_fresh.webp", 400, 311),
  chilliFresh2: pic("deco_chilli_fresh_2.webp", 415, 258),
  coriander: pic("deco_coriander.webp", 277, 365),
  coriander2: pic("deco_coriander_2.webp", 314, 300),
  garlic: pic("deco_garlic.webp", 146, 184),
  peppercorns: pic("deco_peppercorns.webp", 225, 184),
  rice: pic("deco_rice_grains.webp", 292, 228),
};
