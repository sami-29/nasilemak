export interface MenuItem {
  code: string;
  name: string;
  price: string;
  note: string;
  badge?: string;
  image?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  defaultImage: string;
  items: MenuItem[];
}

export interface Outlet {
  id: string;
  name: string;
  shortCode: string;
  region: "Petaling Jaya" | "Kuala Lumpur" | "Subang & Shah Alam" | "Johor Bahru";
  address: string;
  hours: string;
  halalStatus: "JAKIM Halal Certified" | "Pork-Free · Halal Audit In Progress";
  highlight?: string;
  wazeUrl: string;
  mapsUrl: string;
  isNew?: boolean;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  source: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "nasi-lemak",
    label: "Nasi Lemak",
    subtitle:
      "Served on banana leaf and brown paper with coconut rice, house sambal, crispy ikan bilis, peanuts, egg, and cucumber.",
    defaultImage: "/media/real-nasi-lemak-plate.jpg",
    items: [
      {
        code: "N01",
        name: "Nasi Lemak Ayam Goreng",
        price: "RM 16.90",
        note: "Whole spiced fried chicken leg topped with crunchy kerak crumbs.",
        badge: "Best Seller",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "N02",
        name: "Nasi Lemak Sambal Sotong",
        price: "RM 13.90",
        note: "Squid cooked in our sweet and spicy house sambal.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "N03",
        name: "Nasi Lemak Rendang Beef",
        price: "RM 18.90",
        note: "Tender beef slow-cooked in spiced coconut gravy and kerisik.",
        badge: "Signature",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "N04",
        name: "Nasi Lemak Curry Chicken",
        price: "RM 15.90",
        note: "Classic Malaysian chicken and potato curry cooked with thick coconut milk.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "N05",
        name: "Nasi Lemak Sambal Kerang",
        price: "RM 13.90",
        note: "Cockles simmered in our house sambal tumis.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "N06",
        name: "Nasi Lemak Sambal Udang Petai",
        price: "RM 15.90",
        note: "Prawns stir-fried with petai beans and sambal.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "N07",
        name: "Nasi Lemak Biasa",
        price: "RM 6.80",
        note: "Coconut rice, sambal, crispy ikan bilis, roasted peanuts, cucumber, and egg.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
    ],
  },
  {
    id: "noodles",
    label: "Noodles & Classics",
    subtitle: "Hot local noodle bowls cooked to order all day.",
    defaultImage: "/media/real-spread.jpg",
    items: [
      {
        code: "S01",
        name: "Asam Laksa",
        price: "RM 15.90",
        note: "Tangy tamarind fish broth with mint, pineapple, bunga kantan, and shrimp paste.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S02",
        name: "Prawn Noodles",
        price: "RM 16.90",
        note: "Rich prawn broth with yellow noodles, prawns, kangkung, and fried shallots.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S03",
        name: "Hor Fun Soup",
        price: "RM 15.90",
        note: "Smooth flat rice noodles in clear chicken broth with shredded chicken and prawn oil.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S04",
        name: "Lontong Nasi Impit",
        price: "RM 16.90",
        note: "Pressed rice cakes in turmeric vegetable gravy with sambal and serunding.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S05",
        name: "Mee Siam Curry Chicken",
        price: "RM 16.90",
        note: "Fried beehoon served with a bowl of our spiced chicken curry.",
        badge: "Favorite",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S06",
        name: "Mee Siam Fried Chicken",
        price: "RM 18.90",
        note: "Tangy fried beehoon paired with a whole piece of Ayam Goreng Berempah.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "S07",
        name: "Mee Siam",
        price: "RM 8.90",
        note: "Stir-fried beehoon with sambal, egg strips, and fresh lime.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S08",
        name: "White Curry Mee",
        price: "RM 16.90",
        note: "Creamy coconut soup served with a spoon of house curry chili paste on the side.",
        image: "/media/real-spread.jpg",
      },
    ],
  },
  {
    id: "sides",
    label: "Tea Time & Sides",
    subtitle: "Weekday tea time (Mon–Fri, 2–6PM) snacks and extra dishes to share.",
    defaultImage: "/media/real-rojak.jpg",
    items: [
      {
        code: "T01",
        name: "Fajar Rojak",
        price: "RM 9.90",
        note: "Fresh fruit and crispy fritters tossed in thick petis sauce and crushed peanuts.",
        badge: "Must Order",
        image: "/media/real-rojak.jpg",
      },
      {
        code: "T02",
        name: "Crispy Karipap (Curry Puff)",
        price: "RM 6.90",
        note: "Flaky pastry filled with curried potato and chicken.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "BF01",
        name: "Kaya Butter Toast",
        price: "RM 4.90",
        note: "Toasted kopitiam bread with house kaya and cold slices of butter.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "A01",
        name: "Fried Chicken (À La Carte)",
        price: "RM 10.90",
        note: "One extra whole piece of Ayam Goreng Berempah with kerak.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "A03",
        name: "Beef Rendang (À La Carte)",
        price: "RM 12.90",
        note: "Extra portion of beef rendang for the table.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "A07",
        name: "Telur Goreng",
        price: "RM 3.00",
        note: "Sunny-side-up fried egg with crispy edges.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
    ],
  },
  {
    id: "desserts",
    label: "Cendol & Bingsu",
    subtitle: "Cold desserts to cool down after the sambal.",
    defaultImage: "/media/real-cendol.jpg",
    items: [
      {
        code: "D00",
        name: "Makan Time Cendol",
        price: "RM 8.00",
        note: "Fresh green pandan jelly, real Melaka gula melaka, and thick santan in a chilled steel bowl.",
        badge: "Collab",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D01",
        name: "Mango Bingsu",
        price: "RM 15.90",
        note: "Shaved milk ice topped with sweet mango cubes and mango sauce.",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D02",
        name: "Thai Milk Tea Bingsu",
        price: "RM 15.90",
        note: "Thai milk tea shaved ice finished with condensed milk.",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D03",
        name: "Coconut Bingsu",
        price: "RM 15.90",
        note: "Coconut milk shaved ice with toasted coconut flakes.",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D04",
        name: "Calamansi Bingsu",
        price: "RM 15.90",
        note: "Tart limau kasturi shaved ice. Super refreshing on a hot afternoon.",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D05",
        name: "Chocolate Bingsu",
        price: "RM 15.90",
        note: "Rich chocolate shaved ice.",
        image: "/media/real-cendol.jpg",
      },
    ],
  },
  {
    id: "drinks",
    label: "Kopitiam Drinks",
    subtitle: "Brewed kaw and served in generous chilled steel cups.",
    defaultImage: "/media/real-signboard.jpg",
    items: [
      {
        code: "B02",
        name: "Signature Kopi / Kopi-C",
        price: "RM 4.90",
        note: "Traditional Malaysian kopi, hot or iced in our steel cup.",
        badge: "Kaw",
      },
      {
        code: "B05",
        name: "Teh Tarik / Teh-C",
        price: "RM 4.50",
        note: "Pulled black tea with condensed or evaporated milk.",
      },
      {
        code: "B08",
        name: "Cham",
        price: "RM 5.50",
        note: "Half kopi, half teh.",
      },
      {
        code: "B09",
        name: "Iced Milo",
        price: "RM 5.50",
        note: "Thick, cold Malaysian Milo.",
      },
      {
        code: "B13",
        name: "Fresh Calamansi / Honey Lemon",
        price: "RM 5.50",
        note: "Cold citrus drink that pairs well with spicy sambal.",
      },
    ],
  },
];

export const OUTLETS: Outlet[] = [
  {
    id: "bu4",
    name: "Bandar Utama (BU4)",
    shortCode: "BU",
    region: "Petaling Jaya",
    address: "G10, Oasis Business Centre BU4, Changkat Bandar Utama, 47800 Petaling Jaya, Selangor",
    hours: "Mon–Fri 10AM–10PM · Sat–Sun 9AM–10PM",
    halalStatus: "JAKIM Halal Certified",
    highlight: "Flagship · Sat–Sun 9AM Breakfast",
    wazeUrl: "https://waze.com/ul/hw283bjw3q",
    mapsUrl:
      "https://www.google.com.my/maps/place/nasi+lemak+shop./data=!4m7!3m6!1s0x31cc4f4db1e6cd25:0x3835cb09cb2547b9!8m2!3d3.150664!4d101.6104905!16s%2Fg%2F11kr9j3fc1",
  },
  {
    id: "ss15",
    name: "SS15 Courtyard",
    shortCode: "SS15",
    region: "Subang & Shah Alam",
    address: "G12 & G12A, SS15 Courtyard, Jalan SS 15/4G, 47500 Subang Jaya, Selangor",
    hours: "Daily 10AM – 10PM",
    halalStatus: "JAKIM Halal Certified",
    wazeUrl: "https://waze.com/ul?q=Nasi+Lemak+Shop+SS15+Courtyard",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+SS15+Courtyard",
  },
  {
    id: "jaya-one",
    name: "Jaya One (The Square)",
    shortCode: "J1",
    region: "Petaling Jaya",
    address: "G.008, Block E, The Square, Jaya One, 72A Jalan Prof Diraja Ungku Aziz, 46200 PJ",
    hours: "Daily 10AM – 10PM",
    halalStatus: "JAKIM Halal Certified",
    wazeUrl: "https://waze.com/ul?q=Nasi+Lemak+Shop+Jaya+One",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Jaya+One",
  },
  {
    id: "bangsar-south",
    name: "Nexus Bangsar South",
    shortCode: "BGS",
    region: "Kuala Lumpur",
    address: "G10, Ground Level, Nexus, No. 7 Jalan Kerinchi, Bangsar South, 59200 Kuala Lumpur",
    hours: "Daily 10AM – 10PM",
    halalStatus: "JAKIM Halal Certified",
    wazeUrl: "https://waze.com/ul?q=Nasi+Lemak+Shop+Nexus+Bangsar+South",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Nexus+Bangsar+South",
  },
  {
    id: "mid-valley",
    name: "Mid Valley Megamall",
    shortCode: "MV",
    region: "Kuala Lumpur",
    address: "Lot T-042A & 043A, Third Floor, Mid Valley Megamall, Lingkaran Syed Putra, 58000 KL",
    hours: "Daily 10AM – 10PM",
    halalStatus: "JAKIM Halal Certified",
    wazeUrl: "https://waze.com/ul?q=Mid+Valley+Megamall+Kuala+Lumpur",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Mid+Valley+Megamall",
  },
  {
    id: "pavilion-kl",
    name: "Pavilion Kuala Lumpur",
    shortCode: "PAV",
    region: "Kuala Lumpur",
    address: "Lot 1.52.00, 1.53.00 & P1.08.00, Level 1, Pavilion KL, Jalan Bukit Bintang, 55100 KL",
    hours: "Daily 10AM – 10PM",
    halalStatus: "JAKIM Halal Certified",
    highlight: "Bukit Bintang",
    wazeUrl: "https://waze.com/ul?q=Pavilion+Kuala+Lumpur",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Pavilion+Kuala+Lumpur",
  },
  {
    id: "sunway-163",
    name: "Sunway 163 Mall",
    shortCode: "163",
    region: "Kuala Lumpur",
    address: "1F-17, Sunway 163 Mall, No. 8 Jalan Kiara, Mont Kiara, 50480 Kuala Lumpur",
    hours: "Daily 10AM – 10PM",
    halalStatus: "JAKIM Halal Certified",
    wazeUrl: "https://waze.com/ul?q=Sunway+163+Mall+Mont+Kiara",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Sunway+163+Mall",
  },
  {
    id: "setia-city",
    name: "Setia City Mall",
    shortCode: "SCM",
    region: "Subang & Shah Alam",
    address: "Unit LG-120, Lower Ground Floor, Setia City Mall, Persiaran Setia Dagang, 40170 Shah Alam",
    hours: "Daily 10AM – 10PM",
    halalStatus: "JAKIM Halal Certified",
    wazeUrl: "https://waze.com/ul?q=Setia+City+Mall+Shah+Alam",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Setia+City+Mall",
  },
  {
    id: "sunway-square",
    name: "Sunway Square Mall",
    shortCode: "SQ",
    region: "Petaling Jaya",
    address: "LG1-16, Lower Ground, Sunway Square Mall, Jalan Lagoon Selatan, 47500 Bandar Sunway",
    hours: "Daily 10AM – 10PM",
    halalStatus: "Pork-Free · Halal Audit In Progress",
    wazeUrl: "https://waze.com/ul?q=Sunway+Square+Mall+Bandar+Sunway",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Sunway+Square+Mall",
  },
  {
    id: "southkey-jb",
    name: "Mid Valley Southkey",
    shortCode: "MVS",
    region: "Johor Bahru",
    address: "LG-036, The Mall, Mid Valley Southkey, Persiaran Southkey 1, 80150 Johor Bahru",
    hours: "Daily 10AM – 10PM",
    halalStatus: "Pork-Free · Halal Audit In Progress",
    highlight: "JB First Branch",
    wazeUrl: "https://waze.com/ul?q=The+Mall+Mid+Valley+Southkey+Johor+Bahru",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+Mid+Valley+Southkey",
  },
  {
    id: "aeon-tebrau",
    name: "AEON Mall Tebrau City",
    shortCode: "TEB",
    region: "Johor Bahru",
    address: "Lot 27, Second Floor, AEON Mall Tebrau City, Taman Desa Tebrau, 81100 Johor Bahru",
    hours: "Daily 10AM – 10PM",
    halalStatus: "Pork-Free · Halal Audit In Progress",
    highlight: "New · Opened Dec 2026",
    wazeUrl: "https://waze.com/ul?q=AEON+Mall+Tebrau+City+Johor+Bahru",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Nasi+Lemak+Shop+AEON+Mall+Tebrau+City",
    isNew: true,
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    quote:
      "Rice is fragrant enough to eat on its own. Sambal is sweet, savoury, and spicy — so good I asked for extra, and the kerak made every spoonful better.",
    author: "DanielFoodDiary",
    source: "Mid Valley Southkey, JB",
  },
  {
    id: "r2",
    quote:
      "Crisp berempah skin, juicy meat right to the bone, and a clean air-conditioned space that still feels like a proper Malaysian kopitiam.",
    author: "Google Reviewer",
    source: "Bandar Utama BU4 · 4.5★ (2,000+)",
  },
  {
    id: "r3",
    quote:
      "Quick table QR ordering, big steel cups for iced kopi, and finishing with Makan Time Cendol is hard to beat.",
    author: "Pavilion KL Diner",
    source: "Google Reviews",
  },
];
