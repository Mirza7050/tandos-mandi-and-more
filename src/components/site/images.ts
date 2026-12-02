import logo from "@/assets/tandos_logo.png.asset.json";
import bottomBun from "@/assets/burger_bottom_bun.webp.asset.json";
import chicken from "@/assets/burger_grilled_chicken.webp.asset.json";
import tomato from "@/assets/burger_tomato.webp.asset.json";
import jalapeno from "@/assets/burger_jalapeno.webp.asset.json";
import lettuce from "@/assets/burger_lettuce.webp.asset.json";
import topBun from "@/assets/burger_top_bun.webp.asset.json";
import mandi from "@/assets/chicken_mandi.webp.asset.json";
import wrap from "@/assets/chicken_wrap.webp.asset.json";
import shawarma from "@/assets/chicken_shawarma.webp.asset.json";
import grill from "@/assets/flame_grill.webp.asset.json";
import platter from "@/assets/grilled_chicken_platter.webp.asset.json";
import chilliDried from "@/assets/deco_chilli_dried.webp.asset.json";
import chilliFlakes from "@/assets/deco_chilli_flakes.webp.asset.json";
import chilliFresh from "@/assets/deco_chilli_fresh.webp.asset.json";
import chilliFresh2 from "@/assets/deco_chilli_fresh_2.webp.asset.json";
import coriander from "@/assets/deco_coriander.webp.asset.json";
import coriander2 from "@/assets/deco_coriander_2.webp.asset.json";
import garlic from "@/assets/deco_garlic.webp.asset.json";
import peppercorns from "@/assets/deco_peppercorns.webp.asset.json";
import rice from "@/assets/deco_rice_grains.webp.asset.json";

export type Pic = { src: string; w: number; h: number };
const pic = (a: { url: string }, w: number, h: number): Pic => ({ src: a.url, w, h });

export const pics = {
  logo: pic(logo, 720, 555),
  bottomBun: pic(bottomBun, 1000, 334),
  chicken: pic(chicken, 1000, 496),
  tomato: pic(tomato, 1000, 362),
  jalapeno: pic(jalapeno, 1000, 271),
  lettuce: pic(lettuce, 1000, 366),
  topBun: pic(topBun, 1000, 437),
  mandi: pic(mandi, 983, 767),
  wrap: pic(wrap, 1200, 697),
  shawarma: pic(shawarma, 483, 1415),
  grill: pic(grill, 960, 1200),
  platter: pic(platter, 960, 1200),
  chilliDried: pic(chilliDried, 304, 476),
  chilliFlakes: pic(chilliFlakes, 261, 293),
  chilliFresh: pic(chilliFresh, 400, 311),
  chilliFresh2: pic(chilliFresh2, 415, 258),
  coriander: pic(coriander, 277, 365),
  coriander2: pic(coriander2, 314, 300),
  garlic: pic(garlic, 146, 184),
  peppercorns: pic(peppercorns, 225, 184),
  rice: pic(rice, 292, 228),
};
