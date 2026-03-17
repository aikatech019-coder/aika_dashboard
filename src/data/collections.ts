
export interface CollectionItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
}

const collections: CollectionItem[] = [
  // ── Example items (replace with real collection photos) ──
  {
    id: "1",
    src: "/collections/item-1.jpg",
    alt: "Elegant beige evening gown from Aika collection",
    title: "Evening Elegance",
    category: "dresses",
  },
 
  {
    id: "2",
    src: "/collections/item-2.jpg",
    alt: "Minimal white linen top by Aika",
    title: "Linen Whisper",
    category: "tops",
  },
  {
    id: "3",
    src: "/collections/item-3.jpg",
    alt: "Hand-crafted gold statement earrings",
    title: "Golden Hour Earrings",
    category: "accessories",
  },
  {
    id: "4",
    src: "/collections/item-4.jpg",
    alt: "Flowing silk skirt in champagne tone",
    title: "Silk Cascade",
    category: "dresses",
  },
  {
    id: "5",
    src: "/collections/item-5.jpg",
    alt: "Structured cotton blazer in ivory",
    title: "Ivory Structure",
    category: "outerwear",
  },
  {
    id: "6",
    src: "/collections/item-6.jpg",
    alt: "Delicate pearl bracelet set",
    title: "Pearl Trio",
    category: "accessories",
  },
];

export default collections;
