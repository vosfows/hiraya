export interface Dish {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  originNote?: string;
  dietary?: string[];
}

export interface MenuCategory {
  id: string;
  tagalog: string;
  english: string;
  subtitle: string;
  featureImage: string;
  featureAlt: string;
  dishes: Dish[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "pampagana",
    tagalog: "Pampagana",
    english: "Starters",
    subtitle:
      "Bright mountain greens, coastal acidity, and crisp heirloom textures to awaken the palate.",
    featureImage: "/images/food-kinilaw.webp",
    featureAlt: "Kinilaw na Tanigue plated with fresh herbs and citrus",
    dishes: [
      {
        id: "lumpiang-sariwa",
        name: "Lumpiang Sariwa",
        price: 280,
        description:
          "Delicate crepe folded around sautéed highland vegetables, sweet garlic sauce, and crushed roasted peanuts.",
        image: "/images/food-lumpia.webp",
        originNote: "Vegetables harvested from neighboring Cordillera slopes.",
        dietary: ["Vegetarian option"],
      },
      {
        id: "ukoy-na-hipon",
        name: "Ukoy na Hipon",
        price: 320,
        description:
          "Lacy golden fritters of small freshwater shrimp, grated kalabasa, and scallions with spiced cane vinegar.",
        image: "/images/food-ukoy.webp",
        originNote: "Inspired by northern Luzon river-valley market stalls.",
      },
      {
        id: "kinilaw-na-tanigue",
        name: "Kinilaw na Tanigue",
        price: 390,
        description:
          "Line-caught Spanish mackerel gently cured in calamansi, palm vinegar, ginger, red onion, and native chili.",
        image: "/images/food-kinilaw.webp",
        originNote: "Balanced with bright lowland citrus and young coconut cream.",
      },
      {
        id: "ensaladang-talong",
        name: "Ensaladang Talong",
        price: 260,
        description:
          "Char-roasted highland eggplant dressed with heirloom tomatoes, shallots, calamansi, and salted duck egg.",
        image: "/images/food-ensalada.webp",
        dietary: ["Vegetarian"],
      },
      {
        id: "tokwat-baboy",
        name: "Tokwa't Baboy",
        price: 290,
        description:
          "Crisp golden tofu and tender braised pork tossed in savory soy-vinegar dressing with garlic and sili.",
        image: "/images/food-tokwa.webp",
      },
    ],
  },
  {
    id: "putahe",
    tagalog: "Mga Pangunahing Putahe",
    english: "Mains",
    subtitle:
      "Slow-simmered clay-pot classics and open-fire roasts rooted in regional Filipino kitchens.",
    featureImage: "/images/food-adobo.webp",
    featureAlt: "Slow-braised Philippine Pork Adobo with garlic and bay leaves",
    dishes: [
      {
        id: "adobong-baboy",
        name: "Adobong Baboy",
        price: 480,
        description:
          "Heritage pork belly braised slowly in cane vinegar, soy, toasted garlic, bay leaf, and cracked black pepper.",
        image: "/images/food-adobo.webp",
        originNote: "Finished over embers until caramelized and deeply aromatic.",
      },
      {
        id: "sinigang-na-baboy",
        name: "Sinigang na Baboy",
        price: 520,
        description:
          "Restorative tamarind broth simmered with pork ribs, kangkong, gabi, radish, and garden green chili.",
        image: "/images/food-sinigang.webp",
        originNote: "A comforting bowl suited for cool Banaue mountain evenings.",
      },
      {
        id: "kare-kare",
        name: "Kare-Kare",
        price: 620,
        description:
          "Slow-braised oxtail and tripe in velvety toasted-peanut and annatto sauce with banana blossom, served with bagoong.",
        image: "/images/food-karekare.webp",
      },
      {
        id: "lechon-kawali",
        name: "Lechon Kawali",
        price: 540,
        description:
          "Crisp blistered pork belly seasoned with lemongrass and star anise, paired with house-made spiced vinegar.",
        image: "/images/food-lechon-kawali.webp",
      },
      {
        id: "crispy-pata",
        name: "Crispy Pata",
        price: 980,
        description:
          "Shareable whole pork knuckle simmered in aromatics and fried until shatteringly crisp; served with soy-calamansi dip.",
        image: "/images/food-crispy-pata.webp",
        originNote: "Ideal for 3–4 guests sharing at the table.",
      },
      {
        id: "pork-sisig",
        name: "Pork Sisig",
        price: 420,
        description:
          "Char-grilled chopped pork tossed with red shallots, bird's eye chili, calamansi, and smoky black pepper on cast iron.",
        image: "/images/food-sisig.webp",
      },
      {
        id: "chicken-inasal",
        name: "Chicken Inasal",
        price: 460,
        description:
          "Half chicken marinated in lemongrass, ginger, calamansi, and annatto oil, slowly grilled over local charcoal.",
        image: "/images/food-inasal.webp",
      },
      {
        id: "beef-caldereta",
        name: "Beef Caldereta",
        price: 580,
        description:
          "Tender beef chuck braised in rich roasted-tomato sauce with potatoes, bell peppers, green olives, and gentle chili warmth.",
        image: "/images/food-caldereta.webp",
      },
      {
        id: "pinikpikan-chicken",
        name: "Pinikpikan-Inspired Chicken",
        price: 520,
        description:
          "A respectful highland-inspired chicken broth gently smoked with mountain ginger, native herbs, and chayote greens.",
        image: "/images/food-pinikpikan.webp",
        originNote:
          "Prepared with contemporary kitchen methods honoring Cordillera flavors.",
      },
      {
        id: "dinakdakan",
        name: "Dinakdakan",
        price: 450,
        description:
          "Northern Luzon grilled pork tossed in bright ginger, calamansi, red onion, charred chili, and creamy dressing.",
        image: "/images/food-dinakdakan.webp",
      },
    ],
  },
  {
    id: "kanin",
    tagalog: "Kanin",
    english: "Rice",
    subtitle:
      "The sacred foundation of every Filipino table, led by heirloom grain grown on the slopes outside our windows.",
    featureImage: "/images/food-heirloom-rice.webp",
    featureAlt: "Steamed Ifugao heirloom rice in a handcrafted wooden bowl",
    dishes: [
      {
        id: "ifugao-heirloom-rice",
        name: "Ifugao Heirloom Rice",
        price: 160,
        description:
          "Nutty, fragrant tinawon rice cultivated once a year on traditional mountain terraces, steamed gently in bamboo.",
        image: "/images/food-heirloom-rice.webp",
        originNote: "Sourced directly from partner farming households in Ifugao.",
        dietary: ["Vegetarian", "Gluten-free"],
      },
      {
        id: "garlic-fried-rice",
        name: "Garlic Fried Rice",
        price: 140,
        description:
          "Day-old jasmine rice wok-tossed with golden toasted garlic cloves, sea salt, and scallion oil.",
        image: "/images/food-sinangag.webp",
        dietary: ["Vegetarian", "Gluten-free"],
      },
      {
        id: "aligue-rice",
        name: "Aligue Rice",
        price: 220,
        description:
          "Fragrant steamed rice folded with rich roasted crab fat, toasted garlic, calamansi zest, and spring onions.",
        image: "/images/food-sinangag.webp",
      },
      {
        id: "tinapa-fried-rice",
        name: "Tinapa Fried Rice",
        price: 190,
        description:
          "Smoked fish flaked into wok-fried rice with salted egg, sweet tomatoes, and crispy fried shallots.",
        image: "/images/food-sinangag.webp",
      },
    ],
  },
  {
    id: "almusal",
    tagalog: "Almusal",
    english: "Breakfast",
    subtitle:
      "Served as the morning mist parts over the valleys — hearty plates meant to warm early travelers.",
    featureImage: "/images/food-tapsilog.webp",
    featureAlt: "Filipino Tapsilog breakfast with garlic rice and fried egg",
    dishes: [
      {
        id: "tapsilog",
        name: "Tapsilog",
        price: 350,
        description:
          "Cured beef tapa seared until caramelized, paired with garlic fried rice, free-range egg, and pickled papaya.",
        image: "/images/food-tapsilog.webp",
      },
      {
        id: "longsilog",
        name: "Longsilog",
        price: 320,
        description:
          "Garlic-forward northern-style longganisa sausages with sinangag, sunny-side egg, and spiced cane vinegar.",
        image: "/images/food-longsilog.webp",
      },
      {
        id: "bangsilog",
        name: "Bangsilog",
        price: 360,
        description:
          "Marinated boneless milkfish fried crisp alongside toasted garlic rice, fried egg, and heirloom tomato salad.",
        image: "/images/food-bangsilog.webp",
      },
      {
        id: "tocilog",
        name: "Tocilog",
        price: 320,
        description:
          "Sweet-savory cured pork belly caramelized in its own glaze with sinangag, egg, and fresh sliced cucumber.",
        image: "/images/food-tocilog.webp",
      },
      {
        id: "champorado-tuyo",
        name: "Champorado with Tuyo",
        price: 260,
        description:
          "Velvety glutinous rice porridge cooked with dark Batangas tablea cacao, drizzled with cream and crisp salted fish.",
        image: "/images/food-champorado.webp",
      },
    ],
  },
  {
    id: "meryenda",
    tagalog: "Meryenda",
    english: "Afternoon Delights",
    subtitle:
      "Sweet rice cakes and warm golden bites crafted for lingering mountain afternoons.",
    featureImage: "/images/food-bibingka.webp",
    featureAlt: "Traditional Filipino Bibingka baked on banana leaves",
    dishes: [
      {
        id: "turon-with-langka",
        name: "Turon with Langka",
        price: 180,
        description:
          "Ripe saba banana and sweet jackfruit wrapped in crisp pastry, glazed lightly with muscovado caramel.",
        image: "/images/food-turon.webp",
        dietary: ["Vegetarian"],
      },
      {
        id: "maruya",
        name: "Maruya",
        price: 160,
        description:
          "Fanned saba banana fritters dusted with raw muscovado sugar and served warm from the skillet.",
        image: "/images/food-maruya.webp",
        dietary: ["Vegetarian"],
      },
      {
        id: "puto-bumbong",
        name: "Puto Bumbong",
        price: 220,
        description:
          "Heirloom purple rice steamed in bamboo cylinders, brushed with butter and finished with coconut and muscovado.",
        image: "/images/food-puto-bumbong.webp",
        dietary: ["Vegetarian", "Gluten-free"],
      },
      {
        id: "bibingka",
        name: "Bibingka",
        price: 240,
        description:
          "Charcoal-baked rice cake nestled in toasted banana leaf, topped with salted duck egg, native cheese, and coconut.",
        image: "/images/food-bibingka.webp",
        dietary: ["Vegetarian"],
      },
      {
        id: "biko",
        name: "Biko",
        price: 180,
        description:
          "Sticky glutinous rice gently caramelized in coconut milk and brown sugar, crowned with toasted latik curds.",
        image: "/images/food-biko.webp",
        dietary: ["Vegetarian", "Gluten-free"],
      },
      {
        id: "suman-with-mango",
        name: "Suman with Mango",
        price: 210,
        description:
          "Banana-leaf steamed sweet rice cake served alongside ripe Philippine mango and warm coconut caramel.",
        image: "/images/food-suman.webp",
        dietary: ["Vegetarian", "Gluten-free"],
      },
    ],
  },
  {
    id: "panghimagas",
    tagalog: "Panghimagas",
    english: "Desserts",
    subtitle:
      "Nostalgic island sweets refined with highland cream, native cacao, and patient craft.",
    featureImage: "/images/food-halohalo.webp",
    featureAlt: "Hiraya Halo-Halo topped with ube and shaved ice",
    dishes: [
      {
        id: "hiraya-halo-halo",
        name: "Hiraya Halo-Halo",
        price: 320,
        description:
          "Silky shaved ice layered with sweetened jackfruit, macapuno, kaong, heirloom ube halaya, leche flan, and toasted pinipig.",
        image: "/images/food-halohalo.webp",
        dietary: ["Vegetarian"],
      },
      {
        id: "buko-pandan",
        name: "Buko Pandan",
        price: 240,
        description:
          "Tender ribbons of young coconut folded with fragrant pandan jelly and lightly sweetened mountain cream.",
        image: "/images/food-buko-pandan.webp",
        dietary: ["Vegetarian", "Gluten-free"],
      },
      {
        id: "leche-flan",
        name: "Leche Flan",
        price: 220,
        description:
          "Velvet egg-yolk custard slowly steamed beneath a deep amber glaze of burnt muscovado sugar.",
        image: "/images/food-leche-flan.webp",
        dietary: ["Vegetarian", "Gluten-free"],
      },
      {
        id: "ube-halaya",
        name: "Ube Halaya",
        price: 220,
        description:
          "Slow-stirred purple yam preserve with coconut milk and butter, topped with toasted coconut crisp.",
        image: "/images/food-ube-halaya.webp",
        dietary: ["Vegetarian", "Gluten-free"],
      },
      {
        id: "tablea-chocolate-cake",
        name: "Tablea Chocolate Cake",
        price: 280,
        description:
          "Flourless dark cacao cake crafted from roasted Philippine tablea discs with a warm ganache glaze.",
        image: "/images/food-tablea-cake.webp",
        dietary: ["Vegetarian"],
      },
    ],
  },
  {
    id: "inumin",
    tagalog: "Inumin",
    english: "Beverages",
    subtitle:
      "Chilled orchard pours for sunlit terraces and slow-brewed warmth as evening settles.",
    featureImage: "/images/food-barako.webp",
    featureAlt: "Freshly brewed Kapeng Barako coffee served warm",
    dishes: [
      {
        id: "fresh-calamansi-juice",
        name: "Fresh Calamansi Juice",
        price: 160,
        description:
          "Hand-squeezed Philippine lime over mountain spring water and raw wildflower honey.",
        image: "/images/food-calamansi.webp",
      },
      {
        id: "fresh-buko-juice",
        name: "Fresh Buko Juice",
        price: 180,
        description:
          "Chilled young green coconut water served with tender spoonable coconut flesh.",
        image: "/images/food-buko-juice.webp",
      },
      {
        id: "salabat",
        name: "Salabat",
        price: 150,
        description:
          "Warming highland ginger infusion simmered with lemongrass, wild honey, and a squeeze of calamansi.",
        image: "/images/food-salabat.webp",
      },
      {
        id: "barako-coffee",
        name: "Barako Coffee",
        price: 180,
        description:
          "Bold, aromatic Liberica coffee freshly brewed to bring out smoky dark cocoa and spice notes.",
        image: "/images/food-barako.webp",
      },
      {
        id: "tsokolate-de-batirol",
        name: "Tsokolate de Batirol",
        price: 220,
        description:
          "Traditional hand-whisked thick cacao drink frothed in wooden batirol with raw cane sugar.",
        image: "/images/food-tsokolate.webp",
      },
      {
        id: "pandan-iced-tea",
        name: "Pandan Iced Tea",
        price: 160,
        description:
          "Slow-steeped aromatic pandan leaves brightened with calamansi and served tall over clear ice.",
        image: "/images/food-pandan-tea.webp",
      },
    ],
  },
];

export function generateDownloadableMenuHtml(): string {
  const sections = MENU_CATEGORIES.map(
    (cat) => `
      <section class="cat">
        <h2><span class="tag">${cat.tagalog}</span> — ${cat.english}</h2>
        <p class="sub">${cat.subtitle}</p>
        <div class="list">
          ${cat.dishes
            .map(
              (d) => `
            <div class="item">
              <div class="row">
                <span class="name">${d.name}</span>
                <span class="price">₱${d.price}</span>
              </div>
              <p class="desc">${d.description}</p>
            </div>`
            )
            .join("")}
        </div>
      </section>`
  ).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>HIRAYA — Menu | Banaue, Ifugao</title>
  <style>
    body { font-family: Georgia, serif; background: #F7F2E7; color: #101E1B; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    header { text-align: center; border-bottom: 1px solid #C8BFA9; padding-bottom: 24px; margin-bottom: 36px; }
    h1 { letter-spacing: 0.35em; font-weight: 400; font-size: 32px; margin: 0 0 6px; }
    .meta { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: #546652; }
    .cat { margin-bottom: 36px; page-break-inside: avoid; }
    h2 { font-size: 20px; font-weight: 400; border-bottom: 1px solid #D8CEB8; padding-bottom: 6px; margin-bottom: 8px; }
    .tag { font-style: italic; color: #233D2B; }
    .sub { font-family: system-ui, sans-serif; font-size: 12px; color: #5C584D; margin: 0 0 14px; }
    .item { margin-bottom: 12px; }
    .row { display: flex; justify-content: space-between; align-items: baseline; font-size: 16px; }
    .name { font-weight: 600; }
    .price { font-family: system-ui, sans-serif; font-size: 14px; color: #8A5A2B; }
    .desc { font-family: system-ui, sans-serif; font-size: 12px; color: #4A473E; margin: 2px 0 0; }
    footer { text-align: center; margin-top: 48px; padding-top: 18px; border-top: 1px solid #C8BFA9; font-style: italic; color: #546652; font-size: 13px; }
  </style>
</head>
<body>
  <header>
    <h1>HIRAYA</h1>
    <div class="meta">A Taste Above the Clouds · Banaue, Ifugao, Philippines</div>
  </header>
  ${sections}
  <footer>All prices are in Philippine Peso (₱). Menu offerings follow seasonal Ifugao harvests.</footer>
</body>
</html>`;
}
