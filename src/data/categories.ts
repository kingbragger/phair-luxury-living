import hairProductsImg from "@/assets/cat/hair-products.png";
import weavesImg from "@/assets/cat/weaves.png";
import makeupImg from "@/assets/cat/makeup.png";
import skincareImg from "@/assets/cat/skincare.png";
import perfumesImg from "@/assets/cat/perfumes.png";
import beautyToolsImg from "@/assets/cat/beauty-tools.png";
import jewelleryImg from "@/assets/cat/jewellery.png";
import handbagsImg from "@/assets/cat/handbags.png";
import womensAccessoriesImg from "@/assets/cat/womens-accessories.png";
import smartWatchesImg from "@/assets/cat/smart-watches.png";
import smartphonesImg from "@/assets/cat/smartphones.png";
import tabletsImg from "@/assets/cat/tablets.png";
import laptopsImg from "@/assets/cat/laptops.png";
import desktopComputersImg from "@/assets/cat/desktop-computers.png";
import camerasImg from "@/assets/cat/cameras.png";
import computerAccessoriesImg from "@/assets/cat/computer-accessories.png";
import gamingPcsImg from "@/assets/cat/gaming-pcs.png";
import playstationImg from "@/assets/cat/playstation.png";
import xboxImg from "@/assets/cat/xbox.png";
import nintendoImg from "@/assets/cat/nintendo.png";
import gamingAccessoriesImg from "@/assets/cat/gaming-accessories.png";
import headsetsImg from "@/assets/cat/headsets.png";
import audioImg from "@/assets/cat/audio.png";
import smartHomeImg from "@/assets/cat/smart-home.png";
import kitchenImg from "@/assets/cat/kitchen.png";
import officeImg from "@/assets/cat/office.png";
import lifestyleGadgetsImg from "@/assets/cat/lifestyle-gadgets.png";
import personalizedGiftsImg from "@/assets/cat/personalized-gifts.png";

export interface Category {
  slug: string;
  name: string;
  group: string;
  image: string;
  blurb: string;
}

export const categoryGroups: { name: string; slug: string }[] = [
  { name: "Beauty", slug: "beauty" },
  { name: "Fashion", slug: "fashion" },
  { name: "Technology", slug: "technology" },
  { name: "Gaming", slug: "gaming" },
  { name: "Home & Lifestyle", slug: "lifestyle" },
  { name: "Gifts", slug: "gifts" },
];

export const categories: Category[] = [
  { slug: "hair-products", name: "Hair Products", group: "beauty", image: hairProductsImg, blurb: "Salon-grade care" },
  { slug: "weaves", name: "Weaves", group: "beauty", image: weavesImg, blurb: "Luxury lengths" },
  { slug: "makeup", name: "Makeup", group: "beauty", image: makeupImg, blurb: "Colour that lasts" },
  { slug: "skincare", name: "Skincare", group: "beauty", image: skincareImg, blurb: "Glow rituals" },
  { slug: "perfumes", name: "Perfumes", group: "beauty", image: perfumesImg, blurb: "Signature scents" },
  { slug: "beauty-tools", name: "Beauty Tools", group: "beauty", image: beautyToolsImg, blurb: "Pro essentials" },

  { slug: "jewellery", name: "Jewellery", group: "fashion", image: jewelleryImg, blurb: "Fine & everyday" },
  { slug: "handbags", name: "Handbags", group: "fashion", image: handbagsImg, blurb: "Statement carry" },
  { slug: "womens-accessories", name: "Women's Accessories", group: "fashion", image: womensAccessoriesImg, blurb: "Finishing touches" },
  { slug: "smart-watches", name: "Smart Watches", group: "fashion", image: smartWatchesImg, blurb: "Wear the future" },

  { slug: "smartphones", name: "Smartphones", group: "technology", image: smartphonesImg, blurb: "Flagship power" },
  { slug: "tablets", name: "Tablets", group: "technology", image: tabletsImg, blurb: "Create anywhere" },
  { slug: "laptops", name: "Laptops", group: "technology", image: laptopsImg, blurb: "Work & play" },
  { slug: "desktop-computers", name: "Desktop Computers", group: "technology", image: desktopComputersImg, blurb: "Full-scale performance" },
  { slug: "cameras", name: "Cameras", group: "technology", image: camerasImg, blurb: "Capture more" },
  { slug: "computer-accessories", name: "Computer Accessories", group: "technology", image: computerAccessoriesImg, blurb: "Level up your setup" },

  { slug: "gaming-pcs", name: "Gaming PCs", group: "gaming", image: gamingPcsImg, blurb: "Built to dominate" },
  { slug: "playstation", name: "PlayStation", group: "gaming", image: playstationImg, blurb: "Next-gen consoles" },
  { slug: "xbox", name: "Xbox", group: "gaming", image: xboxImg, blurb: "Play everything" },
  { slug: "nintendo", name: "Nintendo", group: "gaming", image: nintendoImg, blurb: "Fun for all" },
  { slug: "gaming-accessories", name: "Gaming Accessories", group: "gaming", image: gamingAccessoriesImg, blurb: "Controllers & gear" },
  { slug: "headsets", name: "Headsets", group: "gaming", image: headsetsImg, blurb: "Immersive audio" },

  { slug: "audio", name: "Audio & Speakers", group: "lifestyle", image: audioImg, blurb: "Room-filling sound" },
  { slug: "smart-home", name: "Smart Home", group: "lifestyle", image: smartHomeImg, blurb: "Connected living" },
  { slug: "kitchen", name: "Kitchen Appliances", group: "lifestyle", image: kitchenImg, blurb: "Cook like a pro" },
  { slug: "office", name: "Office", group: "lifestyle", image: officeImg, blurb: "Focus essentials" },
  { slug: "lifestyle-gadgets", name: "Lifestyle Gadgets", group: "lifestyle", image: lifestyleGadgetsImg, blurb: "Everyday clever" },

  { slug: "personalized-gifts", name: "Personalized Gifts", group: "gifts", image: personalizedGiftsImg, blurb: "Made for every moment" },
];

export const featuredCategories = categories.filter((c) =>
  ["makeup", "perfumes", "weaves", "smart-watches", "smartphones", "laptops", "playstation", "handbags", "audio", "personalized-gifts"].includes(c.slug),
);

export function getCategoryGroupName(group: string): string {
  return categoryGroups.find((g) => g.slug === group)?.name ?? group;
}
