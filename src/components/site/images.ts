import logo from "@tandos-images/website_assets/tandos_logo.png";
import bottomBun from "@tandos-images/website_assets/burger_bottom_bun.webp";
import chicken from "@tandos-images/website_assets/burger_grilled_chicken.webp";
import tomato from "@tandos-images/website_assets/burger_tomato.webp";
import jalapeno from "@tandos-images/website_assets/burger_jalapeno.webp";
import lettuce from "@tandos-images/website_assets/burger_lettuce.webp";
import topBun from "@tandos-images/website_assets/burger_top_bun.webp";
import mandi from "@tandos-images/website_assets/chicken_mandi.webp";
import wrap from "@tandos-images/website_assets/chicken_wrap.webp";
import shawarma from "@tandos-images/website_assets/chicken_shawarma.webp";
import grill from "@tandos-images/website_assets/flame_grill.webp";
import platter from "@tandos-images/website_assets/grilled_chicken_platter.webp";
import shop from "@tandos-images/website_assets/shop.PNG";
import chilliDried from "@tandos-images/website_assets/deco_chilli_dried.webp";
import chilliFlakes from "@tandos-images/website_assets/deco_chilli_flakes.webp";
import chilliFresh from "@tandos-images/website_assets/deco_chilli_fresh.webp";
import chilliFresh2 from "@tandos-images/website_assets/deco_chilli_fresh_2.webp";
import coriander from "@tandos-images/website_assets/deco_coriander.webp";
import coriander2 from "@tandos-images/website_assets/deco_coriander_2.webp";
import garlic from "@tandos-images/website_assets/deco_garlic.webp";
import peppercorns from "@tandos-images/website_assets/deco_peppercorns.webp";
import rice from "@tandos-images/website_assets/deco_rice_grains.webp";

export type Pic = { src: string; w: number; h: number };
const pic = (src: string, w: number, h: number): Pic => ({ src, w, h });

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
  shop: pic(shop, 1011, 1237),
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
