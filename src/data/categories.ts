import {
  Sparkles,
  Scissors,
  Palette,
  Droplets,
  Wind,
  Gem,
  ShoppingBag,
  Watch,
  Smartphone,
  Tablet,
  Laptop,
  Monitor,
  Gamepad2,
  Cpu,
  Headphones,
  Speaker,
  Camera,
  Home,
  ChefHat,
  Briefcase,
  Joystick,
  type LucideIcon,
} from "lucide-react";

export interface Category {
  slug: string;
  name: string;
  group: string;
  icon: LucideIcon;
  blurb: string;
}

export const categoryGroups: { name: string; slug: string }[] = [
  { name: "Beauty", slug: "beauty" },
  { name: "Fashion", slug: "fashion" },
  { name: "Technology", slug: "technology" },
  { name: "Gaming", slug: "gaming" },
  { name: "Home & Lifestyle", slug: "lifestyle" },
];

export const categories: Category[] = [
  { slug: "hair-products", name: "Hair Products", group: "beauty", icon: Scissors, blurb: "Salon-grade care" },
  { slug: "makeup", name: "Makeup", group: "beauty", icon: Palette, blurb: "Colour that lasts" },
  { slug: "skincare", name: "Skincare", group: "beauty", icon: Droplets, blurb: "Glow rituals" },
  { slug: "perfumes", name: "Perfumes", group: "beauty", icon: Wind, blurb: "Signature scents" },
  { slug: "beauty-tools", name: "Beauty Tools", group: "beauty", icon: Sparkles, blurb: "Pro essentials" },

  { slug: "jewellery", name: "Jewellery", group: "fashion", icon: Gem, blurb: "Fine & everyday" },
  { slug: "handbags", name: "Handbags", group: "fashion", icon: ShoppingBag, blurb: "Statement carry" },
  { slug: "womens-accessories", name: "Women's Accessories", group: "fashion", icon: Sparkles, blurb: "Finishing touches" },
  { slug: "smart-watches", name: "Smart Watches", group: "fashion", icon: Watch, blurb: "Wear the future" },

  { slug: "smartphones", name: "Smartphones", group: "technology", icon: Smartphone, blurb: "Flagship power" },
  { slug: "tablets", name: "Tablets", group: "technology", icon: Tablet, blurb: "Create anywhere" },
  { slug: "laptops", name: "Laptops", group: "technology", icon: Laptop, blurb: "Work & play" },
  { slug: "desktop-computers", name: "Desktop Computers", group: "technology", icon: Monitor, blurb: "Full-scale performance" },
  { slug: "cameras", name: "Cameras", group: "technology", icon: Camera, blurb: "Capture more" },
  { slug: "computer-accessories", name: "Computer Accessories", group: "technology", icon: Cpu, blurb: "Level up your setup" },

  { slug: "gaming-pcs", name: "Gaming PCs", group: "gaming", icon: Cpu, blurb: "Built to dominate" },
  { slug: "playstation", name: "PlayStation", group: "gaming", icon: Gamepad2, blurb: "Next-gen consoles" },
  { slug: "xbox", name: "Xbox", group: "gaming", icon: Gamepad2, blurb: "Play everything" },
  { slug: "nintendo", name: "Nintendo", group: "gaming", icon: Joystick, blurb: "Fun for all" },
  { slug: "gaming-accessories", name: "Gaming Accessories", group: "gaming", icon: Joystick, blurb: "Controllers & gear" },
  { slug: "headsets", name: "Headsets", group: "gaming", icon: Headphones, blurb: "Immersive audio" },

  { slug: "audio", name: "Audio & Speakers", group: "lifestyle", icon: Speaker, blurb: "Room-filling sound" },
  { slug: "smart-home", name: "Smart Home", group: "lifestyle", icon: Home, blurb: "Connected living" },
  { slug: "kitchen", name: "Kitchen Appliances", group: "lifestyle", icon: ChefHat, blurb: "Cook like a pro" },
  { slug: "office", name: "Office", group: "lifestyle", icon: Briefcase, blurb: "Focus essentials" },
  { slug: "lifestyle-gadgets", name: "Lifestyle Gadgets", group: "lifestyle", icon: Sparkles, blurb: "Everyday clever" },
];

export const featuredCategories = categories.filter((c) =>
  ["makeup", "perfumes", "smart-watches", "smartphones", "laptops", "playstation", "handbags", "audio"].includes(c.slug),
);

export function getCategoryGroupName(group: string): string {
  return categoryGroups.find((g) => g.slug === group)?.name ?? group;
}
