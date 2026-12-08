export type CatalogProduct = {
  id: number; name: string; sku: string; cat: string; price: number; sale: number | null; status: "Active" | "Inactive" | "Draft";
  img?: string; tile: string; color: string; stock: number[]; tags: string[]; desc: string;
};

export const SIZES = ["S", "M", "L", "XL", "XXL"];

// Product table from the design source.
export const CATALOG: CatalogProduct[] = [
  { id: 1, name: "Bad Influence Tee", sku: "FS-D01-BI-BLK", cat: "T-shirts", price: 1799, sale: null, status: "Active", img: "/products/g-front.png", tile: "#DDD5C6", color: "Black", stock: [14, 22, 18, 9, 0], tags: ["Drop 01", "Embroidered"], desc: "Heavyweight 240 GSM black tee with an embroidered chest mark. Oversized fit, dropped shoulder." },
  { id: 2, name: "Good Intentions Tee", sku: "FS-D01-GI-BNE", cat: "T-shirts", price: 1699, sale: null, status: "Active", img: "/products/g-bone.png", tile: "#1A1817", color: "Bone", stock: [0, 16, 21, 12, 6], tags: ["Drop 01", "Screen print"], desc: "Bone 240 GSM tee, water-based screen print on the back. Oversized fit." },
  { id: 3, name: "Patron of Nothing Tee", sku: "FS-D01-PN-BLK", cat: "T-shirts", price: 1999, sale: null, status: "Active", img: "/products/g-tee.png", tile: "#A23A35", color: "Black", stock: [6, 3, 4, 2, 1], tags: ["Drop 01", "Chain-stitch"], desc: "Chain-stitched graphic on 240 GSM black jersey. Oversized fit." },
  { id: 4, name: "Afterlife Long Sleeve", sku: "FS-D01-AF-INK", cat: "Long sleeves", price: 1899, sale: null, status: "Active", img: "/products/g-long.png", tile: "#CFC6B4", color: "Ink", stock: [8, 12, 10, 0, 4], tags: ["Drop 01"], desc: "Ink long sleeve in 240 GSM jersey with ribbed cuffs." },
  { id: 5, name: "Confession Hoodie", sku: "FS-D00-CH-BLK", cat: "Hoodies", price: 3299, sale: 2799, status: "Active", tile: "#0F0E0D", color: "Black", stock: [3, 7, 5, 2, 0], tags: ["Drop 00", "Fleece"], desc: "400 GSM brushed fleece hoodie with tonal puff print." },
  { id: 6, name: "Altar Tee", sku: "FS-D00-AT-BNE", cat: "T-shirts", price: 1499, sale: 1199, status: "Active", tile: "#DDD5C6", color: "Bone", stock: [10, 18, 20, 14, 7], tags: ["Drop 00", "Core"], desc: "Everyday bone tee in 220 GSM cotton. Regular fit." },
  { id: 7, name: "Penance Crewneck", sku: "FS-D00-PC-GRY", cat: "Sweatshirts", price: 2799, sale: null, status: "Active", tile: "#3A3632", color: "Charcoal", stock: [4, 9, 8, 6, 3], tags: ["Drop 00", "Fleece"], desc: "Charcoal crewneck sweatshirt, 360 GSM loopback." },
  { id: 8, name: "Halo Cap", sku: "FS-ACC-HC-BLK", cat: "Accessories", price: 999, sale: null, status: "Active", tile: "#5E1A24", color: "Black", stock: [42], tags: ["Accessories"], desc: "Six-panel washed cotton cap with embroidered halo." },
  { id: 9, name: "Sinner Socks (2-pack)", sku: "FS-ACC-SS-MIX", cat: "Accessories", price: 549, sale: null, status: "Active", tile: "#CFC6B4", color: "Black / Bone", stock: [8], tags: ["Accessories"], desc: "Two pairs of ribbed crew socks." },
  { id: 10, name: "Martyr Beanie", sku: "FS-ACC-MB-BLK", cat: "Accessories", price: 799, sale: null, status: "Inactive", tile: "#1A1817", color: "Black", stock: [0], tags: ["Accessories", "Seasonal"], desc: "Rib-knit beanie. Seasonal — returns in December." },
  { id: 11, name: "Relic Tote", sku: "FS-ACC-RT-NAT", cat: "Accessories", price: 899, sale: null, status: "Active", tile: "#DDD5C6", color: "Natural", stock: [35], tags: ["Accessories"], desc: "Heavy canvas tote with inside pocket." },
  { id: 12, name: "Vow Shorts", sku: "FS-D00-VS-BLK", cat: "Bottoms", price: 1599, sale: null, status: "Active", tile: "#3A3632", color: "Black", stock: [5, 8, 6, 4, 2], tags: ["Drop 00"], desc: "Fleece shorts with drawcord waist." },
  { id: 13, name: "Requiem Hoodie", sku: "FS-D02-RQ-OXB", cat: "Hoodies", price: 3499, sale: null, status: "Draft", tile: "#5E1A24", color: "Oxblood", stock: [0, 0, 0, 0, 0], tags: ["Drop 02"], desc: "Oxblood heavyweight hoodie. Launching with Drop 02." },
  { id: 14, name: "Gospel Cargo Pants", sku: "FS-D02-GC-OLV", cat: "Bottoms", price: 2999, sale: null, status: "Draft", tile: "#4A443C", color: "Olive", stock: [0, 0, 0, 0, 0], tags: ["Drop 02"], desc: "Relaxed cargo trousers in washed twill." },
];

const LIGHT_TILES = ["#DDD5C6", "#CFC6B4"];
export const thumb = (p: CatalogProduct) => ({
  tile: p.tile, img: p.img,
  ini: p.name.replace(/\(.*\)/, "").split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase(),
  tc: LIGHT_TILES.includes(p.tile) ? "#1A1817" : "#ECE6DA",
});
