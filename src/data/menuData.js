// ============================================================================
// SAN LORENZO MENUKAART DATA (NL / EN / FR / DE)
// ----------------------------------------------------------------------------
// Om een nieuw gerecht toe te voegen:
// 1. Kies een bestaande 'category' uit menuCategories hieronder.
// 2. Voeg een nieuw object toe aan menuItems. Tekstvelden (name, description)
//    mogen een simpele string zijn óf een object { nl, en, fr, de }.
// ============================================================================

export function pickLang(value, lang = 'nl') {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[lang] || value.nl || value.en || ''
}

export const menuCategories = [
  {
    id: 'brood',
    label: { nl: 'Brood', en: 'Bread', fr: 'Pain', de: 'Brot' },
    eyebrow: { nl: 'Brood', en: 'Bread', fr: 'Pain', de: 'Brot' },
  },
  {
    id: 'soepen',
    label: { nl: 'Soepen', en: 'Soups', fr: 'Soupes', de: 'Suppen' },
    eyebrow: { nl: 'Soep', en: 'Soup', fr: 'Soupe', de: 'Suppe' },
  },
  {
    id: 'voorgerechten',
    label: { nl: 'Voorgerechten', en: 'Starters', fr: 'Entrées', de: 'Vorspeisen' },
    eyebrow: { nl: 'Voorgerecht', en: 'Starter', fr: 'Entrée', de: 'Vorspeise' },
  },
  {
    id: 'salades',
    label: { nl: 'Salades', en: 'Salads', fr: 'Salades', de: 'Salate' },
    eyebrow: { nl: 'Salade', en: 'Salad', fr: 'Salade', de: 'Salat' },
  },
  {
    id: 'pasta',
    label: { nl: 'Pasta', en: 'Pasta', fr: 'Pâtes', de: 'Pasta' },
    eyebrow: { nl: 'Pasta', en: 'Pasta', fr: 'Pâtes', de: 'Pasta' },
    note: {
      nl: 'Glutenvrij mogelijk · toeslag € 3,50',
      en: 'Gluten-free available · surcharge € 3.50',
      fr: 'Sans gluten possible · supplément 3,50 €',
      de: 'Glutenfrei möglich · Aufpreis € 3,50',
    },
  },
  {
    id: 'risotto',
    label: { nl: 'Risotto', en: 'Risotto', fr: 'Risotto', de: 'Risotto' },
    eyebrow: { nl: 'Risotto', en: 'Risotto', fr: 'Risotto', de: 'Risotto' },
  },
  {
    id: 'pizza',
    label: { nl: 'Pizza', en: 'Pizza', fr: 'Pizza', de: 'Pizza' },
    eyebrow: { nl: 'Pizza', en: 'Pizza', fr: 'Pizza', de: 'Pizza' },
    note: {
      nl: 'Glutenvrij mogelijk · toeslag € 3,50',
      en: 'Gluten-free available · surcharge € 3.50',
      fr: 'Sans gluten possible · supplément 3,50 €',
      de: 'Glutenfrei möglich · Aufpreis € 3,50',
    },
  },
  {
    id: 'vleesgerechten',
    label: { nl: 'Vleesgerechten', en: 'Meat dishes', fr: 'Viandes', de: 'Fleischgerichte' },
    eyebrow: { nl: 'Vleesgerecht', en: 'Meat dish', fr: 'Viande', de: 'Fleischgericht' },
  },
  {
    id: 'visgerechten',
    label: { nl: 'Visgerechten', en: 'Fish dishes', fr: 'Poissons', de: 'Fischgerichte' },
    eyebrow: { nl: 'Visgerecht', en: 'Fish dish', fr: 'Poisson', de: 'Fischgericht' },
  },
  {
    id: 'kindermenu',
    label: { nl: 'Kindermenu', en: 'Kids menu', fr: 'Menu enfant', de: 'Kindermenü' },
    eyebrow: { nl: 'Kindermenu', en: 'Kids menu', fr: 'Menu enfant', de: 'Kindermenü' },
  },
  {
    id: 'bijgerechten',
    label: { nl: 'Bijgerechten', en: 'Side dishes', fr: 'Accompagnements', de: 'Beilagen' },
    eyebrow: { nl: 'Bijgerecht', en: 'Side dish', fr: 'Accompagnement', de: 'Beilage' },
  },
]

export const categoryDefaultImages = {
  brood: '/image/dishes/focaccia.jpg',
  soepen: '/image/dishes/tomato-soup.jpg',
  voorgerechten: '/image/dishes/carpaccio.jpg',
  salades: '/image/dishes/carpaccio.jpg',
  pasta: '/image/dishes/tortelloni.jpg',
  risotto: '/image/dishes/tortelloni.jpg',
  pizza: '/image/dishes/pizza-margherita.jpg',
  vleesgerechten: '/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg',
  visgerechten: '/image/dishes/branzino.jpg',
  kindermenu: '/image/dishes/pizza-margherita.jpg',
  bijgerechten: '/image/dishes/focaccia.jpg',
}

export function getDishImage(item) {
  return item.image || categoryDefaultImages[item.category] || '/image/dishes/tortelloni.jpg'
}

export const menuItems = [
  // Brood
  {
    id: 'stokbrood',
    category: 'brood',
    name: {
      nl: 'Stokbrood',
      en: 'Artisan bread',
      fr: 'Baguette',
      de: 'Baguette',
    },
    description: {
      nl: 'Stokbrood met kruidenboter en olijven.',
      en: 'Crusty bread served with herb butter and marinated olives.',
      fr: 'Pain croustillant servi avec beurre aux herbes et olives.',
      de: 'Knuspriges Baguette mit Kräuterbutter und Oliven.',
    },
    price: '€ 3,00 p.p.',
    image: '/image/dishes/focaccia.jpg',
  },
  {
    id: 'focaccia',
    category: 'brood',
    name: 'Focaccia',
    description: {
      nl: 'Vers gebakken Italiaans brood met rozemarijn, zeezout en extra vergine olijfolie.',
      en: 'Freshly baked Italian flatbread with rosemary, sea salt, and extra virgin olive oil.',
      fr: "Pain italien fraîchement cuit au romarin, sel marin et huile d'olive vierge extra.",
      de: 'Frisch gebackenes italienisches Brot mit Rosmarin, Meersalz und nativem Olivenöl.',
    },
    price: '€ 8,50',
    image: '/image/dishes/focaccia.jpg',
  },
  {
    id: 'pane-all-aglio',
    category: 'brood',
    name: "Pane all'aglio",
    description: {
      nl: 'Krokant geroosterd brood met knoflookboter en verse peterselie.',
      en: 'Crispy toasted bread with garlic butter and fresh parsley.',
      fr: 'Pain grillé croustillant au beurre à l’ail et persil frais.',
      de: 'Knusprig geröstetes Brot mit Knoblauchbutter und frischer Petersilie.',
    },
    price: '€ 7,50',
    image: '/image/dishes/focaccia.jpg',
  },

  // Soepen
  {
    id: 'zuppa-di-pomodoro',
    category: 'soepen',
    name: 'Zuppa di pomodoro',
    description: {
      nl: 'Romige tomatensoep van zongerijpte Italiaanse tomaten en verse basilicum.',
      en: 'Velvety tomato soup made from sun-ripened Italian tomatoes and fresh basil.',
      fr: 'Velouté de tomates italiennes mûries au soleil et basilic frais.',
      de: 'Cremige Tomatensuppe aus sonnengereiften italienischen Tomaten und frischem Basilikum.',
    },
    price: '€ 8,50',
    image: '/image/dishes/tomato-soup.jpg',
  },
  {
    id: 'minestrone',
    category: 'soepen',
    name: 'Minestrone',
    description: {
      nl: 'Traditionele Italiaanse groentesoep met seizoensgroenten en Parmezaanse kaas.',
      en: 'Traditional Italian vegetable soup with seasonal produce and Parmesan cheese.',
      fr: 'Soupe italienne traditionnelle aux légumes de saison et parmesan.',
      de: 'Traditionelle italienische Gemüsesuppe mit Saisongemüse und Parmesan.',
    },
    price: '€ 9,00',
    image: '/image/dishes/tomato-soup.jpg',
  },

  // Voorgerechten
  {
    id: 'carpaccio-di-manzo',
    category: 'voorgerechten',
    featured: true,
    featuredOrder: 3,
    name: 'Carpaccio di manzo',
    description: {
      nl: 'Dun gesneden ossenhaas met rucola, Parmezaanse kaas, pijnboompitten en pesto.',
      en: 'Thinly sliced beef tenderloin with rocket, Parmesan shavings, pine nuts, and pesto.',
      fr: 'Fines tranches de filet de bœuf, roquette, copeaux de parmesan, pignons et pesto.',
      de: 'Hauchdünnes Rinderfilet mit Rucola, Parmesanspänen, Pinienkernen und Pesto.',
    },
    price: '€ 16,50',
    image: '/image/dishes/carpaccio.jpg',
    details: {
      nl: 'Geserveerd met versgebakken brood en klassieke truffel- of pestodressing.',
      en: 'Served with freshly baked bread and classic truffle or pesto dressing.',
      fr: 'Servi avec du pain frais et une vinaigrette classique à la truffe ou au pesto.',
      de: 'Serviert mit frisch gebackenem Brot und klassischem Trüffel- oder Pesto-Dressing.',
    },
  },
  {
    id: 'bruschetta-al-pomodoro',
    category: 'voorgerechten',
    name: 'Bruschetta al pomodoro',
    description: {
      nl: 'Geroosterd Italiaans brood met gemarineerde tomaat, knoflook, ui en basilicum.',
      en: 'Toasted Italian bread topped with marinated tomatoes, garlic, onion, and basil.',
      fr: 'Pain italien grillé garni de tomates marinées, ail, oignon et basilic.',
      de: 'Geröstetes italienisches Brot mit marinierten Tomaten, Knoblauch, Zwiebeln und Basilikum.',
    },
    price: '€ 9,50',
    image: '/image/dishes/focaccia.jpg',
  },
  {
    id: 'caprese-di-bufala',
    category: 'voorgerechten',
    name: 'Caprese di bufala',
    description: {
      nl: 'Buffelmozzarella met verse trostomaten, basilicum en balsamico crema.',
      en: 'Buffalo mozzarella with vine-ripened tomatoes, basil, and balsamic glaze.',
      fr: 'Mozzarella di bufala, tomates en grappe, basilic et crème de balsamique.',
      de: 'Büffelmozzarella mit frischen Strauchtomaten, Basilikum und Balsamico-Creme.',
    },
    price: '€ 14,50',
    image: '/image/dishes/carpaccio.jpg',
  },
  {
    id: 'vitello-tonnato',
    category: 'voorgerechten',
    name: 'Vitello tonnato',
    description: {
      nl: 'Dungesneden kalfsvlees met romige tonijnsaus en kappertjes.',
      en: 'Thinly sliced roasted veal with creamy tuna sauce and capers.',
      fr: 'Fines tranches de veau accompagnées d’une sauce crémeuse au thon et câpres.',
      de: 'Dünn geschnittenes Kalbfleisch mit cremiger Thunfischsauce und Kapern.',
    },
    price: '€ 17,50',
    image: '/image/dishes/carpaccio.jpg',
  },

  // Salades
  {
    id: 'insalata-mista',
    category: 'salades',
    name: 'Insalata mista',
    description: {
      nl: 'Gemengde frisse salade met tomaat, komkommer, rode ui en olijven.',
      en: 'Fresh mixed garden salad with tomato, cucumber, red onion, and olives.',
      fr: 'Salade verte mixte avec tomates, concombre, oignon rouge et olives.',
      de: 'Gemischter frischer Salat mit Tomaten, Gurke, roten Zwiebeln und Oliven.',
    },
    price: '€ 8,50',
    image: '/image/dishes/carpaccio.jpg',
  },
  {
    id: 'insalata-rucola',
    category: 'salades',
    name: 'Insalata di rucola',
    description: {
      nl: 'Rucolasalade met cherrytomaten, Parmezaanse kaasschilfers en pijnboompitten.',
      en: 'Rocket salad with cherry tomatoes, Parmesan shavings, and pine nuts.',
      fr: 'Salade de roquette, tomates cerises, copeaux de parmesan et pignons de pin.',
      de: 'Rucolasalat mit Kirschtomaten, Parmesanspänen und Pinienkernen.',
    },
    price: '€ 10,50',
    image: '/image/dishes/carpaccio.jpg',
  },
  {
    id: 'insalata-san-lorenzo',
    category: 'salades',
    name: 'Insalata San Lorenzo',
    description: {
      nl: 'Rijk gevulde salade met gegrilde kip, avocado, zongedroogde tomaat en huisdressing.',
      en: 'Rich salad with grilled chicken, avocado, sun-dried tomatoes, and house dressing.',
      fr: 'Salade gourmande au poulet grillé, avocat, tomates séchées et sauce maison.',
      de: 'Reichhaltiger Salat mit gegrilltem Hähnchen, Avocado, getrockneten Tomaten und Hausdressing.',
    },
    price: '€ 16,50',
    image: '/image/dishes/carpaccio.jpg',
  },

  // Pasta
  {
    id: 'spaghetti-napoli',
    category: 'pasta',
    name: 'Spaghetti Napoli',
    description: {
      nl: 'Tomatensaus en Parmezaanse kaas.',
      en: 'Classic tomato sauce and Parmesan cheese.',
      fr: 'Sauce tomate classique et fromage parmesan.',
      de: 'Klassische Tomatensauce und Parmesankäse.',
    },
    price: '€ 14,50',
    image: '/image/dishes/tortelloni.jpg',
  },
  {
    id: 'tortelloni-ricotta-spinaci',
    category: 'pasta',
    featured: true,
    featuredOrder: 1,
    name: 'Tortelloni ricotta e spinaci',
    description: {
      nl: 'Gevulde pasta met ricotta en spinazie in romige saus met zongedroogde tomaat.',
      en: 'Stuffed pasta with ricotta and spinach in creamy sauce with sun-dried tomatoes.',
      fr: 'Pâtes farcies à la ricotta et aux épinards, sauce crémeuse et tomates séchées.',
      de: 'Gefüllte Pasta mit Ricotta und Spinat in cremiger Sauce mit getrockneten Tomaten.',
    },
    price: '€ 19,50',
    image: '/image/dishes/tortelloni.jpg',
    details: {
      nl: 'Ambachtelijke gevulde tortelloni, afgewerkt met verse spinazie en Parmezaanse kaas.',
      en: 'Artisanal stuffed tortelloni finished with fresh baby spinach and Parmesan cheese.',
      fr: 'Tortelloni artisanaux farcis, servis avec épinards frais et parmesan.',
      de: 'Handgemachte gefüllte Tortelloni, verfeinert mit frischem Spinat und Parmesan.',
    },
  },
  {
    id: 'spaghetti-bolognese',
    category: 'pasta',
    name: 'Spaghetti Bolognese',
    description: {
      nl: 'Langzaam gegaarde rundergehakt-tomatensaus met kruiden en Parmezaanse kaas.',
      en: 'Slow-simmered beef ragù tomato sauce with herbs and Parmesan cheese.',
      fr: 'Sauce bolognaise mijotée au bœuf, herbes italiennes et parmesan.',
      de: 'Langsam gekochte Rinderhack-Tomatensauce mit Kräutern und Parmesan.',
    },
    price: '€ 16,50',
    image: '/image/dishes/tortelloni.jpg',
  },
  {
    id: 'penne-arrabbiata',
    category: 'pasta',
    name: "Penne all'arrabbiata",
    description: {
      nl: 'Pittige tomatensaus met knoflook, rode peper en verse peterselie.',
      en: 'Spicy tomato sauce with garlic, red chilli pepper, and fresh parsley.',
      fr: 'Sauce tomate épicée à l’ail, piment rouge et persil frais.',
      de: 'Pikante Tomatensauce mit Knoblauch, roter Chili und frischer Petersilie.',
    },
    price: '€ 15,50',
    image: '/image/dishes/tortelloni.jpg',
  },
  {
    id: 'tagliatelle-tartufo',
    category: 'pasta',
    name: 'Tagliatelle al tartufo',
    description: {
      nl: 'Verse lintpasta in romige truffelsaus met champignons en Parmezaanse kaas.',
      en: 'Fresh ribbon pasta in creamy truffle sauce with mushrooms and Parmesan.',
      fr: 'Tagliatelles fraîches à la sauce crémeuse à la truffe, champignons et parmesan.',
      de: 'Frische Bandnudeln in cremiger Trüffelsauce mit Pilzen und Parmesan.',
    },
    price: '€ 21,50',
    image: '/image/dishes/tortelloni.jpg',
  },
  {
    id: 'lasagne-della-casa',
    category: 'pasta',
    name: 'Lasagne della casa',
    description: {
      nl: 'Huisgemaakte lasagne uit de oven met bolognesesaus, bechamel en mozzarella.',
      en: 'Homemade oven-baked lasagne with Bolognese sauce, béchamel, and mozzarella.',
      fr: 'Lasagnes maison au four avec sauce bolognaise, béchamel et mozzarella.',
      de: 'Hausgemachte Lasagne aus dem Ofen mit Bolognesesauce, Béchamel und Mozzarella.',
    },
    price: '€ 18,50',
    image: '/image/dishes/tortelloni.jpg',
  },

  // Risotto
  {
    id: 'risotto-funghi-porcini',
    category: 'risotto',
    name: 'Risotto ai funghi porcini',
    description: {
      nl: 'Romige Italiaanse risotto met eekhoorntjesbrood, witte wijn en Parmezaanse kaas.',
      en: 'Creamy Italian risotto with porcini mushrooms, white wine, and Parmesan.',
      fr: 'Risotto crémeux aux cèpes, vin blanc et fromage parmesan.',
      de: 'Cremiges italienisches Risotto mit Steinpilzen, Weißwein und Parmesan.',
    },
    price: '€ 21,00',
    image: '/image/dishes/tortelloni.jpg',
  },
  {
    id: 'risotto-frutti-di-mare',
    category: 'risotto',
    name: 'Risotto ai frutti di mare',
    description: {
      nl: 'Risotto met zeevruchten, gamba’s, mosselen, knoflook en lichte tomatensaus.',
      en: 'Seafood risotto with prawns, mussels, garlic, and light tomato sauce.',
      fr: 'Risotto aux fruits de mer, gambas, moules, ail et sauce tomate légère.',
      de: 'Meeresfrüchte-Risotto mit Garnelen, Miesmuscheln, Knoblauch und leichter Tomatensauce.',
    },
    price: '€ 25,50',
    image: '/image/dishes/scampi.jpg',
  },

  // Pizza
  {
    id: 'pizza-margherita',
    category: 'pizza',
    featured: true,
    featuredOrder: 2,
    name: 'Pizza Margherita',
    description: {
      nl: 'Tomatensaus met fior di latte mozzarella.',
      en: 'Tomato sauce topped with fior di latte mozzarella.',
      fr: 'Sauce tomate et mozzarella fior di latte.',
      de: 'Tomatensauce mit Fior-di-Latte-Mozzarella.',
    },
    price: '€ 11,50',
    image: '/image/dishes/pizza-margherita.jpg',
    details: {
      nl: 'Gebakken op steen voor een luchtige, knapperige bodem met fior di latte mozzarella.',
      en: 'Stone-baked for an airy, crisp crust topped with fior di latte mozzarella.',
      fr: 'Cuite sur pierre pour une pâte légère et croustillante à la mozzarella fior di latte.',
      de: 'Auf Stein gebacken für einen luftigen, knusprigen Boden mit Fior-di-Latte-Mozzarella.',
    },
  },
  {
    id: 'pizza-prosciutto-funghi',
    category: 'pizza',
    name: 'Pizza Prosciutto e Funghi',
    description: {
      nl: 'Tomatensaus, mozzarella, gekookte ham en verse champignons.',
      en: 'Tomato sauce, mozzarella, cooked ham, and fresh mushrooms.',
      fr: 'Sauce tomate, mozzarella, jambon cuit et champignons frais.',
      de: 'Tomatensauce, Mozzarella, gekochter Schinken und frische Champignons.',
    },
    price: '€ 14,50',
    image: '/image/dishes/pizza-margherita.jpg',
  },
  {
    id: 'pizza-diavola',
    category: 'pizza',
    name: 'Pizza Diavola',
    description: {
      nl: 'Tomatensaus, mozzarella, pittige Italiaanse salami en rode peper.',
      en: 'Tomato sauce, mozzarella, spicy Italian salami, and red chilli.',
      fr: 'Sauce tomate, mozzarella, salami italien piquant et piment rouge.',
      de: 'Tomatensauce, Mozzarella, scharfe italienische Salami und rote Peperoni.',
    },
    price: '€ 15,50',
    image: '/image/dishes/pizza-margherita.jpg',
  },
  {
    id: 'pizza-quattro-formaggi',
    category: 'pizza',
    name: 'Pizza Quattro Formaggi',
    description: {
      nl: 'Tomatensaus met mozzarella, gorgonzola, taleggio en Parmezaanse kaas.',
      en: 'Tomato sauce with mozzarella, gorgonzola, taleggio, and Parmesan.',
      fr: 'Sauce tomate avec mozzarella, gorgonzola, taleggio et parmesan.',
      de: 'Tomatensauce mit Mozzarella, Gorgonzola, Taleggio und Parmesan.',
    },
    price: '€ 16,00',
    image: '/image/dishes/pizza-margherita.jpg',
  },
  {
    id: 'pizza-san-lorenzo',
    category: 'pizza',
    name: 'Pizza San Lorenzo',
    description: {
      nl: 'Tomatensaus, mozzarella, parmaham, rucola en Parmezaanse kaasschilfers.',
      en: 'Tomato sauce, mozzarella, Parma ham, rocket, and Parmesan shavings.',
      fr: 'Sauce tomate, mozzarella, jambon de Parme, roquette et copeaux de parmesan.',
      de: 'Tomatensauce, Mozzarella, Parmaschinken, Rucola und Parmesanspäne.',
    },
    price: '€ 17,50',
    image: '/image/dishes/pizza-margherita.jpg',
  },

  // Vleesgerechten
  {
    id: 'filetto-al-gorgonzola',
    category: 'vleesgerechten',
    name: 'Filetto al gorgonzola',
    description: {
      nl: 'Malse ossenhaas met romige gorgonzolasaus. Met pasta en salade.',
      en: 'Tender beef fillet in creamy gorgonzola sauce. Served with pasta and salad.',
      fr: 'Tendre filet de bœuf sauce crémeuse au gorgonzola. Avec pâtes et salade.',
      de: 'Zartes Rinderfilet in cremiger Gorgonzolasauce. Mit Pasta und Salat.',
    },
    price: '€ 32,50',
    image: '/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg',
  },
  {
    id: 'saltimbocca-alla-romana',
    category: 'vleesgerechten',
    name: 'Saltimbocca alla Romana',
    description: {
      nl: 'Kalfsoester met parmaham en salie in witte wijnsaus. Met pasta en salade.',
      en: 'Veal medallions with Parma ham and sage in white wine sauce. With pasta and salad.',
      fr: 'Médaillons de veau au jambon de Parme et sauge, sauce au vin blanc. Avec pâtes et salade.',
      de: 'Kalbsmedaillons mit Parmaschinken und Salbei in Weißweinsauce. Mit Pasta und Salat.',
    },
    price: '€ 29,50',
    image: '/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg',
  },
  {
    id: 'scaloppine-al-limone',
    category: 'vleesgerechten',
    name: 'Scaloppine al limone',
    description: {
      nl: 'Dunne kalfslapjes in frisse citroen-botersaus. Met pasta en salade.',
      en: 'Thin veal escalopes in fresh lemon butter sauce. With pasta and salad.',
      fr: 'Fines escalopes de veau à la sauce citron-beurre. Avec pâtes et salade.',
      de: 'Dünne Kalbsschnitzel in frischer Zitronen-Buttersauce. Mit Pasta und Salat.',
    },
    price: '€ 27,50',
    image: '/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg',
  },

  // Visgerechten
  {
    id: 'branzino-naturale',
    category: 'visgerechten',
    featured: true,
    featuredOrder: 4,
    name: 'Branzino naturale',
    description: {
      nl: 'Dagverse zeebaarsfilet in olijfolie uit de oven. Met pasta en salade.',
      en: 'Fresh sea bass fillet oven-baked in olive oil. Served with pasta and salad.',
      fr: "Filet de bar frais du jour rôti au four à l'huile d'olive. Avec pâtes et salade.",
      de: 'Tagesfrisches Wolfsbarschfilet im Ofen in Olivenöl gegart. Mit Pasta und Salat.',
    },
    price: '€ 33,00',
    image: '/image/dishes/branzino.jpg',
    details: {
      nl: 'Gegaard in de oven met rozemarijn en olijfolie, geserveerd met bijpassende pasta en frisse salade.',
      en: 'Oven-roasted with rosemary and olive oil, served with accompanying pasta and fresh salad.',
      fr: "Rôti au four au romarin et à l'huile d'olive, servi avec pâtes et salade fraîche.",
      de: 'Mit Rosmarin und Olivenöl im Ofen gebacken, serviert mit Pasta und frischem Salat.',
    },
  },
  {
    id: 'scampi-griglia',
    category: 'visgerechten',
    featured: true,
    featuredOrder: 5,
    name: 'Scampi griglia',
    description: {
      nl: 'Vijf grote garnalen van de grill. Met pasta en salade.',
      en: 'Five large king prawns from the grill. Served with pasta and salad.',
      fr: 'Cinq grosses crevettes grillées. Servies avec pâtes et salade.',
      de: 'Fünf große gegrillte Riesengarnelen. Serviert mit Pasta und Salat.',
    },
    price: '€ 39,00',
    image: '/image/dishes/scampi.jpg',
    details: {
      nl: 'Vijf sappige reuzengarnalen van de grill met citroen-kruidenolie, pasta en frisse salade.',
      en: 'Five succulent grilled king prawns with lemon herb oil, pasta, and fresh salad.',
      fr: 'Cinq grosses gambas grillées à l’huile citronnée aux herbes, pâtes et salade fraîche.',
      de: 'Fünf saftige gegrillte Riesengarnelen mit Zitronen-Kräuteröl, Pasta und frischem Salat.',
    },
  },
  {
    id: 'salmone-alla-griglia',
    category: 'visgerechten',
    name: 'Salmone alla griglia',
    description: {
      nl: 'Gegrilde zalmfilet met witte wijn-citroensaus. Met pasta en salade.',
      en: 'Grilled salmon fillet with white wine lemon sauce. With pasta and salad.',
      fr: 'Pavé de saumon grillé, sauce au vin blanc et citron. Avec pâtes et salade.',
      de: 'Gegrilltes Lachsfilet mit Weißwein-Zitronensauce. Mit Pasta und Salat.',
    },
    price: '€ 28,50',
    image: '/image/dishes/branzino.jpg',
  },

  // Kindermenu
  {
    id: 'kinderspaghetti',
    category: 'kindermenu',
    name: {
      nl: 'Kinderspaghetti Napoli of Bolognese',
      en: 'Kids spaghetti Napoli or Bolognese',
      fr: 'Spaghetti enfant Napoli ou Bolognaise',
      de: 'Kinderspaghetti Napoli oder Bolognese',
    },
    description: {
      nl: 'Kinderportie spaghetti met tomatensaus of milde bolognesesaus.',
      en: 'Child portion of spaghetti with tomato sauce or mild Bolognese sauce.',
      fr: 'Portion enfant de spaghettis à la sauce tomate ou bolognaise douce.',
      de: 'Kinderportion Spaghetti mit Tomatensauce oder milder Bolognesesauce.',
    },
    price: '€ 9,50',
    image: '/image/dishes/tortelloni.jpg',
  },
  {
    id: 'kinderpizza',
    category: 'kindermenu',
    name: {
      nl: 'Kinderpizza Margherita',
      en: 'Kids Pizza Margherita',
      fr: 'Pizza enfant Margherita',
      de: 'Kinderpizza Margherita',
    },
    description: {
      nl: 'Kleine pizza met tomatensaus en mozzarella.',
      en: 'Small pizza with tomato sauce and mozzarella.',
      fr: 'Petite pizza avec sauce tomate et mozzarella.',
      de: 'Kleine Pizza mit Tomatensauce und Mozzarella.',
    },
    price: '€ 9,50',
    image: '/image/dishes/pizza-margherita.jpg',
  },

  // Bijgerechten
  {
    id: 'patatine-fritte',
    category: 'bijgerechten',
    name: 'Patatine fritte',
    description: {
      nl: 'Knapperige frietjes met zeezout en mayonaise.',
      en: 'Crispy golden fries with sea salt and mayonnaise.',
      fr: 'Frites croustillantes au sel marin et mayonnaise.',
      de: 'Knusprige Pommes frites mit Meersalz und Mayonnaise.',
    },
    price: '€ 5,50',
    image: '/image/dishes/focaccia.jpg',
  },
  {
    id: 'verdure-grigliate',
    category: 'bijgerechten',
    name: 'Verdure grigliate',
    description: {
      nl: 'Gegrilde Italiaanse seizoensgroenten met olijfolie en kruiden.',
      en: 'Grilled Italian seasonal vegetables with olive oil and herbs.',
      fr: "Légumes italiens de saison grillés à l'huile d'olive et aux herbes.",
      de: 'Gegrilltes italienisches Saisongemüse mit Olivenöl und Kräutern.',
    },
    price: '€ 7,50',
    image: '/image/dishes/carpaccio.jpg',
  },
]
