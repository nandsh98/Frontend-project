// DATA LAYER: the curated dataset (same idea as a JSON file).
// Palette order: [wall, trim/rug, main furniture, 2nd furniture, floor, accent]

const rooms = {
  "Living Room":  { icon: "🛋️", items: ["sofa", "coffee table", "TV unit", "accent chair"],  tip: "Arrange seating around one central point so conversation feels natural." },
  "Bedroom":      { icon: "🛏️", items: ["bed", "wardrobe", "bedside table", "dresser"],       tip: "Use warm, dimmable lights for a calm and restful mood." },
  "Kitchen":      { icon: "🍳", items: ["cabinets", "island", "bar stools", "open shelves"],  tip: "Add under-cabinet task lighting for bright and safe cooking." },
  "Bathroom":     { icon: "🛁", items: ["vanity", "mirror", "towel rack", "storage cabinet"], tip: "Choose moisture-resistant fixtures and good light around the mirror." },
  "Office/Study": { icon: "📚", items: ["desk", "chair", "bookshelf", "filing drawers"],     tip: "Place the desk near natural light and add a task lamp." },
  "Dining Room":  { icon: "🍽️", items: ["dining table", "dining chairs", "sideboard", "bench"], tip: "Hang the main light about 30 inches above the table." }
};

const themes = {
  "Modern": {
    mood: "Clean lines, neutral base and one bold accent.", style: "Sleek metal-and-glass",
    palette: ["#ECEEF0", "#C9CFD6", "#3F4B5B", "#7C8A9C", "#A89A8C", "#E0703A"],
    decor: ["Abstract canvas wall art", "Geometric area rug", "One large indoor plant", "Black-framed mirror"],
    lighting: ["Recessed LED downlights", "Arc floor lamp", "Slim linear pendant"]
  },
  "Minimalist": {
    mood: "Less is more: calm, open and clutter-free.", style: "Simple light-wood",
    palette: ["#F7F5F0", "#E8E3D9", "#8E8678", "#B9B2A6", "#D8CBB4", "#2E2E2E"],
    decor: ["One large monochrome print", "Plain wool rug", "Small succulent in a white pot", "Single ceramic vase"],
    lighting: ["Hidden LED cove strips", "Simple paper pendant", "Slim table lamp"]
  },
  "Luxury": {
    mood: "Rich colors, velvet textures and gold details.", style: "Velvet-and-marble",
    palette: ["#22304A", "#B89B5E", "#6B2737", "#EDE3CF", "#3B2F2A", "#D4AF37"],
    decor: ["Gold-framed paintings", "Silk Persian-style rug", "Crystal vase with orchids", "Velvet drapes"],
    lighting: ["Crystal chandelier", "Gold wall sconces", "Dimmable cove lighting"]
  },
  "Scandinavian": {
    mood: "Bright, cozy and natural with light wood.", style: "Light birch-wood",
    palette: ["#F4F6F6", "#DCE5E6", "#8FA9B0", "#C9A57A", "#DDC7A0", "#E3B448"],
    decor: ["Black-and-white framed prints", "Chunky knit throws", "Potted ferns", "Sheepskin rug"],
    lighting: ["Wooden-shade pendant", "Paper globe lamp", "Warm fairy lights"]
  },
  "Bohemian": {
    mood: "Colorful, layered and full of handmade character.", style: "Rattan and cane",
    palette: ["#F2E4D0", "#C8553D", "#2F6F6B", "#8B4A6B", "#8A5A3C", "#E8A838"],
    decor: ["Macramé wall hanging", "Layered kilim rugs", "Hanging plants", "Patterned cushions"],
    lighting: ["Rattan pendant lamps", "String fairy lights", "Moroccan lanterns"]
  },
  "Industrial": {
    mood: "Raw, urban look with metal and reclaimed wood.", style: "Iron-and-reclaimed-wood",
    palette: ["#B8B8B4", "#8E9196", "#2F3237", "#7A5A3C", "#54504C", "#C0662B"],
    decor: ["Vintage metal signs", "Dark jute rug", "Cactus in metal planters", "Exposed-brick accents"],
    lighting: ["Edison bulb pendants", "Metal cage lights", "Adjustable track spotlights"]
  },
  "Traditional": {
    mood: "Classic, warm and elegant with timeless pieces.", style: "Carved mahogany",
    palette: ["#EFE3CB", "#B7A27A", "#7B2D3B", "#4E2F20", "#9C7A55", "#2F5D4A"],
    decor: ["Framed landscape paintings", "Persian-style rug", "Porcelain vases", "Antique clock"],
    lighting: ["Brass chandelier", "Ceramic-base table lamps", "Pleated-shade wall sconces"]
  },
  "Coastal": {
    mood: "Light, airy and relaxed like a beach house.", style: "Whitewashed wicker",
    palette: ["#F4F1E8", "#CFE3E8", "#4C8FA8", "#F0E8D2", "#BFA77E", "#E6735C"],
    decor: ["Seascape prints", "Jute rug", "Seashell and driftwood accents", "Light linen curtains"],
    lighting: ["Rope-wrapped pendant", "Glass lantern lights", "White wicker table lamp"]
  }
};

// RECOMMENDATION ENGINE (rule-based): room + theme  ->  one complete design
function getDesign(room, theme) {
  const r = rooms[room];
  const t = themes[theme];
  return {
    room: room,
    theme: theme,
    palette: t.palette,
    furniture: r.items.map(item => t.style + " " + item),  // theme style + room item
    decor: t.decor,
    lighting: t.lighting,
    tip: r.tip
  };
}
