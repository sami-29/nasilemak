export interface MenuItem {
  code: string;
  name: string;
  price: string;
  numericPrice?: number;
  note: string;
  badge?: string;
  image?: string;
  video?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  hoursBadge?: string;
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
        numericPrice: 16.9,
        note: "Whole spiced fried chicken leg topped with crunchy kerak crumbs.",
        badge: "Best Seller",
        image: "/media/real-nasi-lemak-plate.jpg",
        video: "/media/video/v-allday.mp4",
      },
      {
        code: "N02",
        name: "Nasi Lemak Sambal Sotong",
        price: "RM 13.90",
        numericPrice: 13.9,
        note: "Squid cooked in our sweet and spicy house sambal.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "N03",
        name: "Nasi Lemak Rendang Beef",
        price: "RM 18.90",
        numericPrice: 18.9,
        note: "Tender beef slow-cooked in spiced coconut gravy and kerisik.",
        badge: "Signature",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "N04",
        name: "Nasi Lemak Curry Chicken",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Classic Malaysian chicken and potato curry cooked with thick coconut milk.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "N05",
        name: "Nasi Lemak Sambal Kerang",
        price: "RM 13.90",
        numericPrice: 13.9,
        note: "Cockles simmered in our house sambal tumis.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "N06",
        name: "Nasi Lemak Sambal Udang Petai",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Prawns stir-fried with petai beans and sambal.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "N07",
        name: "Nasi Lemak Biasa",
        price: "RM 6.90",
        numericPrice: 6.9,
        note: "Coconut rice, sambal, crispy ikan bilis, roasted peanuts, cucumber, and egg.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
    ],
  },
  {
    id: "noodles",
    label: "Noodles",
    subtitle: "Hot local noodle bowls cooked to order all day.",
    defaultImage: "/media/real-spread.jpg",
    items: [
      {
        code: "S01",
        name: "Asam Laksa",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Tangy tamarind fish broth with mint, pineapple, bunga kantan, and shrimp paste.",
        badge: "Recommended",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S02",
        name: "Prawn Noodles",
        price: "RM 16.90",
        numericPrice: 16.9,
        note: "Rich prawn broth with yellow noodles, prawns, kangkung, and fried shallots.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S03",
        name: "Hor Fun Soup",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Smooth flat rice noodles in clear chicken broth with shredded chicken and prawn oil.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S04",
        name: "Lontong Nasi Impit",
        price: "RM 16.90",
        numericPrice: 16.9,
        note: "Pressed rice cakes in turmeric vegetable gravy with sambal and serunding.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S05",
        name: "Mee Siam Curry Chicken",
        price: "RM 16.90",
        numericPrice: 16.9,
        note: "Fried beehoon served with a bowl of our spiced chicken curry.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S06",
        name: "Mee Siam Fried Chicken",
        price: "RM 18.90",
        numericPrice: 18.9,
        note: "Tangy fried beehoon paired with a whole piece of Ayam Goreng Berempah.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "S07",
        name: "Mee Siam",
        price: "RM 8.90",
        numericPrice: 8.9,
        note: "Stir-fried beehoon with sambal, egg strips, and fresh lime.",
        badge: "Recommended",
        image: "/media/real-spread.jpg",
      },
      {
        code: "S08",
        name: "White Curry Mee",
        price: "RM 16.90",
        numericPrice: 16.9,
        note: "Creamy coconut soup served with a spoon of house curry chili paste on the side.",
        badge: "Recommended",
        image: "/media/real-spread.jpg",
      },
    ],
  },
  {
    id: "teatime",
    label: "Tea Time",
    hoursBadge: "14:00 – 18:00 ONLY",
    subtitle:
      "Served exclusively during Tea Time (2:00 PM – 6:00 PM). Afternoon Malaysian classics made for a proper break.",
    defaultImage: "/media/real-cendol.jpg",
    items: [
      {
        code: "TT01",
        name: "Makan Time Cendol",
        price: "Tea Time",
        note: "Official collaboration with Makan Time. Fresh green pandan jelly, real Melaka gula melaka, and thick santan in a chilled steel bowl.",
        badge: "Makan Time Collab",
        image: "/media/real-cendol.jpg",
        video: "/media/video/v-teatime.mp4",
      },
      {
        code: "TT02",
        name: "Karipap",
        price: "Tea Time",
        note: "Flaky golden curry puffs filled with spiced potato and chicken.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "TT03",
        name: "Fajar Rojak",
        price: "Tea Time",
        note: "Fresh fruit and crispy fritters tossed in thick petis sauce and crushed peanuts.",
        badge: "Crowd Favorite",
        image: "/media/real-rojak.jpg",
      },
      {
        code: "TT04",
        name: "Mini Mee Siam",
        price: "Tea Time",
        note: "Afternoon-sized portion of our tangy fried beehoon with sambal and lime.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "TT05",
        name: "Mini Laksa",
        price: "Tea Time",
        note: "Afternoon-sized bowl of Penang Asam Laksa.",
        image: "/media/real-spread.jpg",
      },
    ],
  },
  {
    id: "light-bites-addons",
    label: "Light Bites & Add-Ons",
    subtitle: "Kopitiam toasts, half-boiled eggs, and extra lauk available all day.",
    defaultImage: "/media/real-spread.jpg",
    items: [
      {
        code: "BF01",
        name: "Kaya Butter Toast",
        price: "RM 4.90",
        numericPrice: 4.9,
        note: "Toasted kopitiam bread with house kaya and cold slices of butter.",
        image: "/media/real-spread.jpg",
        video: "/media/video/v-breakfast.mp4",
      },
      {
        code: "BF02",
        name: "Peanut Butter Toast",
        price: "RM 6.90",
        numericPrice: 6.9,
        note: "Warm toasted bread spread thick with creamy peanut butter.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "BF03",
        name: "Curry Chicken Toast",
        price: "RM 12.90",
        numericPrice: 12.9,
        note: "Crisp toast served with a bowl of our chicken curry for dipping.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "BF04",
        name: "Half-Boiled Eggs",
        price: "RM 4.80",
        numericPrice: 4.8,
        note: "Two soft-boiled kampung-style eggs with white pepper and soy sauce.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "BF05",
        name: "Garlic Bread Toast",
        price: "RM 6.90",
        numericPrice: 6.9,
        note: "Crisp buttered garlic toast.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "A01",
        name: "Add-On: Fried Chicken",
        price: "RM 10.90",
        numericPrice: 10.9,
        note: "One extra whole piece of Ayam Goreng Berempah with kerak.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "A02",
        name: "Add-On: Sambal Sotong",
        price: "RM 7.00",
        numericPrice: 7.0,
        note: "Extra portion of sambal sotong.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "A03",
        name: "Add-On: Rendang Beef",
        price: "RM 12.90",
        numericPrice: 12.9,
        note: "Extra portion of beef rendang for the table.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "A04",
        name: "Add-On: Curry Chicken",
        price: "RM 9.90",
        numericPrice: 9.9,
        note: "Extra bowl of Malaysian chicken curry.",
        image: "/media/real-spread.jpg",
      },
      {
        code: "A05",
        name: "Add-On: Sambal Kerang",
        price: "RM 7.00",
        numericPrice: 7.0,
        note: "Extra portion of sambal kerang.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "A06",
        name: "Add-On: Sambal Udang Petai",
        price: "RM 9.90",
        numericPrice: 9.9,
        note: "Extra portion of sambal udang petai.",
        image: "/media/real-kerak-closeup.jpg",
      },
      {
        code: "A07",
        name: "Add-On: Telur Goreng",
        price: "RM 3.00",
        numericPrice: 3.0,
        note: "Sunny-side-up fried egg with crispy edges.",
        image: "/media/real-nasi-lemak-plate.jpg",
      },
      {
        code: "A08",
        name: "Add-On: Rice Only",
        price: "RM 3.90",
        numericPrice: 3.9,
        note: "Extra mound of fragrant coconut rice.",
        image: "/media/real-kerak-closeup.jpg",
      },
    ],
  },
  {
    id: "bingsu",
    label: "Bingsu",
    subtitle: "Fine milk snow shaved ice desserts.",
    defaultImage: "/media/real-cendol.jpg",
    items: [
      {
        code: "D01",
        name: "Mango Bingsu",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Shaved milk ice topped with sweet mango cubes and mango sauce.",
        badge: "Recommended",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D02",
        name: "Thai Milk Tea Bingsu",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Thai milk tea shaved ice finished with condensed milk.",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D03",
        name: "Coconut Bingsu",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Coconut milk shaved ice with toasted coconut flakes.",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D04",
        name: "Calamansi Bingsu",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Tart limau kasturi shaved ice.",
        image: "/media/real-cendol.jpg",
      },
      {
        code: "D05",
        name: "Chocolate Bingsu",
        price: "RM 15.90",
        numericPrice: 15.9,
        note: "Rich chocolate shaved ice.",
        image: "/media/real-cendol.jpg",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    hoursBadge: "ICED +RM 1",
    subtitle:
      "Traditional Malaysian kopitiam drinks. Hot prices listed first; iced drinks add RM 1.00.",
    defaultImage: "/media/real-signboard.jpg",
    items: [
      {
        code: "B01",
        name: "Kopi-O",
        price: "RM 4.30 / 5.30",
        numericPrice: 4.3,
        note: "Traditional black kopi (Hot RM 4.30 · Iced RM 5.30).",
      },
      {
        code: "B02",
        name: "Kopi",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "Classic kopi with condensed milk (Hot RM 5.50 · Iced RM 6.50).",
        badge: "Kaw",
      },
      {
        code: "B03",
        name: "Kopi-C",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "Kopi with evaporated milk (Hot RM 5.50 · Iced RM 6.50).",
      },
      {
        code: "B04",
        name: "Teh-O",
        price: "RM 4.30 / 5.30",
        numericPrice: 4.3,
        note: "Plain black tea (Hot RM 4.30 · Iced RM 5.30).",
      },
      {
        code: "B05",
        name: "Teh",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "Pulled milk tea (Hot RM 5.50 · Iced RM 6.50).",
      },
      {
        code: "B06",
        name: "Teh-C",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "Black tea with evaporated milk (Hot RM 5.50 · Iced RM 6.50).",
      },
      {
        code: "B07",
        name: "Lemon Tea",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "Fresh lemon black tea (Hot RM 5.50 · Iced RM 6.50).",
      },
      {
        code: "B08",
        name: "Cham",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "Half kopi, half teh (Hot RM 5.50 · Iced RM 6.50).",
      },
      {
        code: "B09",
        name: "Milo",
        price: "RM 6.50 / 7.50",
        numericPrice: 6.5,
        note: "Thick Malaysian Milo (Hot RM 6.50 · Iced RM 7.50).",
      },
      {
        code: "B10",
        name: "Barley",
        price: "RM 4.50 / 5.50",
        numericPrice: 4.5,
        note: "House-boiled barley drink (Hot RM 4.50 · Iced RM 5.50).",
      },
      {
        code: "B11",
        name: "Barley Lemon",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "House barley with fresh lemon (Hot RM 5.50 · Iced RM 6.50).",
      },
      {
        code: "B12",
        name: "Mineral Water",
        price: "RM 3.00",
        numericPrice: 3.0,
        note: "Bottled mineral water.",
      },
      {
        code: "B13",
        name: "Fresh Calamansi",
        price: "RM 5.50",
        numericPrice: 5.5,
        note: "Freshly squeezed limau kasturi over ice.",
      },
      {
        code: "B14",
        name: "Soft Drinks",
        price: "RM 4.50",
        numericPrice: 4.5,
        note: "Chilled canned soft drinks.",
      },
      {
        code: "B15",
        name: "Honey Lemon",
        price: "RM 5.50 / 6.50",
        numericPrice: 5.5,
        note: "Fresh lemon and floral honey (Hot or Iced).",
      },
      {
        code: "B16",
        name: "Sirap Bandung",
        price: "RM 5.50",
        numericPrice: 5.5,
        note: "Classic Malaysian rose syrup with chilled milk.",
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
