// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to change what the page shows.
//
// To add a couch: copy one { ... }, block, paste it below, change it.
// Photos: save them in the "public/images" folder as
//         something-1.jpg, something-2.jpg ... then write
//         photos("something", 1, 2) in the color they belong to.
//         With no photos, a drawing is shown instead.
// Colors: the first color is the one shown when the page opens.
//         A color can have its own "type" if the fabric is different.
// Any line you don't need can be deleted, except number, name and colors.
// The number is what people text back, so each must be different.
// Don't change numbers after sharing the link.
// To show a store link on a card, add:  link: "https://..."
// (store pages show the price).
// ─────────────────────────────────────────────────────────────

export const PAGE = {
  title: "Pick your couch",
  gift: "A gift for Pooja and Pratheek", // text on the opening gift; delete this line to skip the gift
  style: "marigold", // decorations: "bright", "blush" or "marigold"
  intro: "One of these is going to be yours. Take a look, then message me the number and color of your favourite.",
};

const photos = (name, ...numbers) => numbers.map((n) => `images/${name}-${n}.jpg`);

export const COUCHES = [
  {
    // https://www.urbanladder.com/product/raynor-3-seater-wooden-sofa-finish-amber-walnut-fabric-macadamia-brown-8115797
    // https://www.urbanladder.com/product/raynor-3-seater-wooden-sofa-finish-amber-walnut-fabric-midnight-indigo-blue-8115799
    number: 1,
    name: "Raynor wooden sofa",
    type: "Solid mango wood, fabric cushions",
    seats: "3 seater",
    dimensions: "183 W × 79 D × 81 H cm",
    finish: "Amber Walnut",
    colors: [
      { name: "Macadamia Brown", hex: "#b9ab90", photos: photos("raynor-macadamia-brown", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Midnight Indigo Blue", hex: "#3a506a", photos: photos("raynor-midnight-indigo-blue", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Alphonso Yellow", hex: "#d6ab1c", photos: photos("raynor-alphonso-yellow", 1, 2, 3, 4, 5, 6) },
      { name: "Cloud Burst Grey", hex: "#8e8a89", photos: photos("raynor-cloud-burst-grey", 1, 2, 3, 4, 5, 6) },
    ],
  },
  {
    // https://www.urbanladder.com/product/versatile-3-seater-sofa-cum-bed-in-cream-color-8794757
    number: 2,
    name: "Versatile sofa cum bed",
    type: "Velvet fabric",
    seats: "3 seater",
    dimensions: "197 W × 84 D × 72 H cm",
    notes: "Folds out into a bed.",
    colors: [
      { name: "Cream", hex: "#ddd6c8", photos: photos("versatile-cream", 3, 1, 2, 8) },
      { name: "Blue", hex: "#263c82", photos: photos("versatile-blue", 1, 2, 3, 4, 6) },
      { name: "Green", hex: "#a28d13", photos: photos("versatile-green", 1, 2, 3, 5, 6) },
      { name: "Grey", hex: "#a3a3a5", photos: photos("versatile-grey", 1, 2, 4, 3, 6) },
      { name: "Orange", hex: "#e0741a", photos: photos("versatile-orange", 1, 2, 3, 4, 5, 7) },
      { name: "Pink", hex: "#7d3f45", photos: photos("versatile-pink", 1, 2, 4, 3, 6) },
    ],
  },
  {
    // https://www.urbanladder.com/product/reiti-velvet-3-seater-sofa-cream-color-9477086
    number: 3,
    name: "Reiti velvet sofa",
    type: "Velvet fabric, solid neem wood",
    seats: "3 seater",
    dimensions: "182 W × 81 D × 78 H cm",
    colors: [
      { name: "Cream", hex: "#b8a895", photos: photos("reiti-cream", 1, 2, 3, 4, 5, 6) },
      { name: "Dark Grey", hex: "#434345", photos: photos("reiti-dark-grey", 1, 2, 3, 4, 5, 6) },
      { name: "Green", hex: "#1a3d18", photos: photos("reiti-green", 1, 2, 3, 4, 5, 6) },
      { name: "Grey", hex: "#8c8589", photos: photos("reiti-grey", 1, 2, 3, 4, 5, 6) },
      { name: "Navy Blue", hex: "#17265f", photos: photos("reiti-navy-blue", 1, 2, 3, 4, 5, 6) },
      { name: "Teal Blue", hex: "#0c5259", photos: photos("reiti-teal-blue", 1, 2, 3, 4, 5, 6) },
    ],
  },
  {
    // https://www.urbanladder.com/product/mid-century-fabric-sofa-beige-8374836
    number: 4,
    name: "Mid Century fabric sofa",
    type: "Fabric, solid wood",
    seats: "3 seater",
    dimensions: "213 W × 84 D × 84 H cm",
    colors: [
      { name: "Beige", hex: "#d6cbc4", photos: photos("midcentury-beige", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Black", hex: "#1a1a1c", type: "Velvet fabric, solid wood", photos: photos("midcentury-black", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Brown", hex: "#3b241b", photos: photos("midcentury-brown", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Velvet Brown", hex: "#573323", type: "Velvet fabric, solid wood", photos: photos("midcentury-velvet-brown", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Dark Grey", hex: "#4b4f59", photos: photos("midcentury-dark-grey", 1, 2, 4, 7) },
      { name: "Grey", hex: "#58585a", type: "Velvet fabric, solid wood", photos: photos("midcentury-grey", 1, 2, 3, 4, 5, 6) },
      { name: "Green", hex: "#0d5a29", type: "Velvet fabric, solid wood", photos: photos("midcentury-green", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Red", hex: "#c3161f", type: "Velvet fabric, solid wood", photos: photos("midcentury-red", 1, 2, 3, 4, 5, 6, 7) },
      { name: "Turquoise", hex: "#3590bf", photos: photos("midcentury-turquoise", 1, 2, 3, 4, 5, 6, 7) },
    ],
  },
  {
    // https://www.urbanladder.com/product/neo-fabric-sofa-yellow-7576018
    number: 5,
    name: "Neo fabric sofa",
    type: "Fabric",
    seats: "3 seater",
    // From the store's size drawing; its spec table swaps depth and height.
    dimensions: "184 W × 84 D × 81 H cm",
    colors: [{ name: "Yellow", hex: "#c98a1b", photos: photos("neo", 1, 2, 3, 4, 5, 6) }],
  },
  {
    // https://www.royaloakindia.com/royaloak-muar-malaysian-leatherette-sofa-three-seater-taupe.html
    number: 6,
    name: "Muar leatherette sofa",
    type: "Leatherette, solid wood trim and wooden legs",
    seats: "3 seater",
    dimensions: "198 W × 97 D × 97 H cm",
    colors: [{ name: "Taupe", hex: "#b5a88b", photos: photos("muar-taupe", 1, 2, 3, 4, 5, 6, 7) }],
  },
  {
    // https://www.urbanladder.com/product/korai-plus-three-seater-sofa-finish-teak-fabric-macadamia-brown-hopsack-weave-8504775
    // https://www.urbanladder.com/product/korai-three-seater-sofa-finish-teak-fabric-lagoon-green-futon-8340177
    number: 7,
    name: "Korai wooden sofa",
    type: "Solid wood, fabric cushions",
    seats: "3 seater",
    // Height is from the store's size drawing; its spec table (62.5) leaves out the back cushions.
    dimensions: "162 W × 72 D × 75 H cm",
    finish: "Teak",
    colors: [
      { name: "Macadamia Brown", hex: "#cdc3af", photos: photos("korai-macadamia-brown", 1, 2, 3, 5, 6, 4, 7) },
      { name: "Lagoon Green", hex: "#40977f", photos: photos("korai-lagoon-green", 1, 2, 3, 5, 6, 4, 7) },
    ],
  },
];
