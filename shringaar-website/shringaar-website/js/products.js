/* =====================================================
   SHRINGAAR – PRODUCTS
   To add a product: copy one { ... } block, paste it at the end
   of the list, and change the details. Put the photo in /images.

   id          short unique name, no spaces (used in the page link)
   name        product name shown on the site
   type        e.g. "Necklace set", "Choker set", "Earrings"
   collection  any of: "ad", "colour", "traditional", "kundan", "earrings",
               "kashmiri", "watches", "bracelets", "rings"
   featured    true = shown in "New launches" on the home page (pick 4)
   hidden      true = not shown on the website yet (e.g. waiting for a photo)
   images      (optional) extra photos for the product page, e.g.
               ["images/a.jpg", "images/a-2.jpg"]
   colour      stone colour shown on the product page
   price       e.g. "₹2,499"  — leave "" to show "Price on request"
   image       photo file inside the images folder
   description a few lines about the piece (the AI stylist reads this too)
   ===================================================== */
window.PRODUCTS = [
  {
    id: "royal-sapphire-cascade",
    featured: true, // shown in "New launches" on the home page
    name: "Royal Sapphire Cascade Set",
    type: "Necklace set",
    collection: ["ad", "colour"],
    colour: "Sapphire blue",
    price: "",
    image: "images/royal-sapphire-cascade.jpg",
    description: "A grand bridal-style American Diamond necklace with cascading sapphire-blue teardrops around an emerald-cut centre stone. Comes with long matching drop earrings. Best for weddings, receptions and sangeet nights."
  },
  {
    id: "kundan-pearl-choker",
    name: "Kundan Pearl Choker Set",
    type: "Choker set",
    collection: ["kundan"],
    colour: "Green & pearl",
    price: "",
    image: "images/kundan-pearl-choker.jpg",
    description: "A multi-strand pearl choker with a gold-tone Kundan centrepiece framed in green meenakari and finished with a pearl drop. Comes with matching Kundan stud earrings. Lovely with lehengas, sarees and anarkalis for mehendi, haldi and festive pujas."
  },
  {
    id: "mint-emerald-drop",
    name: "Mint Emerald Drop Set",
    type: "Necklace set",
    collection: ["ad", "colour"],
    colour: "Mint green",
    price: "",
    image: "images/mint-emerald-drop.jpg",
    description: "A V-shaped American Diamond necklace with mint-green emerald-cut stones, a leaf-pattern chain and a delicate teardrop pendant. Comes with matching drop earrings. Pretty with pastel and white outfits for day functions and engagements."
  },
  {
    id: "ivory-leaf",
    name: "Ivory Leaf Set",
    type: "Necklace set",
    collection: ["ad"],
    colour: "Classic white",
    price: "",
    image: "images/ivory-leaf.jpg",
    description: "An all-white American Diamond leaf necklace with a large teardrop pendant and matching drop earrings. Goes with almost any outfit colour, from sarees to gowns."
  },
  {
    id: "emerald-solitaire",
    name: "Emerald Solitaire Set",
    type: "Necklace set",
    collection: ["ad", "colour"],
    colour: "Emerald green",
    price: "",
    image: "images/emerald-solitaire.jpg",
    description: "A sleek chain of emerald-green ovals and baguette American Diamonds with a double-halo oval emerald pendant. Comes with matching drop earrings. Elegant with red, maroon, gold and white outfits."
  },
  {
    id: "sapphire-leaf",
    name: "Sapphire Leaf Set",
    type: "Necklace set",
    collection: ["ad", "colour"],
    colour: "Sapphire blue",
    price: "",
    image: "images/sapphire-leaf.jpg",
    description: "A graceful American Diamond leaf necklace with a two-tier sapphire-blue emerald-cut pendant and matching statement earrings. Great with white, silver, pastel and navy outfits."
  },
  {
    id: "ruby-riviere",
    name: "Ruby Rivière Set",
    type: "Necklace set",
    collection: ["ad", "colour"],
    colour: "Ruby red",
    price: "",
    image: "images/ruby-riviere.jpg",
    description: "A classic line of emerald-cut ruby-red stones, each framed in American Diamonds, with four-stone matching drop earrings. Beautiful with white, gold, black and red festive wear."
  },
  {
    id: "blush-pink-drop",
    name: "Blush Pink Drop Set",
    type: "Necklace set",
    collection: ["ad", "colour"],
    colour: "Blush pink",
    price: "",
    image: "images/blush-pink-drop.jpg",
    description: "A row of soft blush-pink teardrops framed in American Diamonds, with matching leaf-and-drop earrings. Lovely with pastel, peach and pink outfits for engagements and day functions."
  },
  /* ---------- Traditional ---------- */
  {
    id: "rani-haar-beaded",
    featured: true, // shown in "New launches" on the home page
    name: "Rani Haar Beaded Set",
    type: "Long necklace set",
    collection: ["traditional"],
    colour: "Gold-tone with red, green & pearl beads",
    price: "",
    image: "images/rani-haar-beaded.jpg",
    description: "A long rani haar of red, green and pearl bead strands with Kundan side motifs and a grand emerald-green pendant with pearl drops. Comes with matching earrings. Perfect with bridal lehengas and Paithani or Banarasi sarees."
  },
  {
    id: "bridal-necklace-maang-tikka",
    name: "Bridal Necklace & Maang Tikka Set",
    type: "Necklace set with maang tikka",
    collection: ["traditional"],
    colour: "Gold-tone with ruby, emerald & pearl",
    price: "",
    image: "images/bridal-necklace-maang-tikka.jpg",
    description: "A rich gold-tone necklace of ruby-red and green stones with tiny pearl drops, with a matching maang tikka and earrings. A complete look for brides, bridesmaids and wedding functions."
  },
  {
    id: "pearl-long-haar",
    name: "Pearl Long Haar Set",
    type: "Long necklace set",
    collection: ["traditional", "kundan"],
    colour: "Gold-tone with pearl, red & green",
    price: "",
    image: "images/pearl-long-haar.jpg",
    description: "A long gold-tone haar studded with red and green stones and edged with pearls, with an ornate centre pendant. Comes with pearl jhumka earrings. Lovely with silk sarees and lehengas."
  },
  {
    id: "pearl-cluster-v-necklace",
    name: "Pearl Cluster V Necklace Set",
    type: "Necklace set",
    collection: ["traditional", "kundan"],
    colour: "Gold-tone with pearl",
    price: "",
    image: "images/pearl-cluster-v-necklace.jpg",
    description: "A V-shaped gold-tone necklace with cascading clusters of pearl drops and matching pearl earrings. Elegant with deep necklines, sarees and festive suits."
  },
  {
    id: "pearl-strand-meenakari-pendant",
    name: "Pearl Strand Meenakari Pendant Set",
    type: "Necklace set",
    collection: ["traditional", "kundan"],
    colour: "Gold-tone with pearl, green & red",
    price: "",
    image: "images/pearl-strand-meenakari-pendant.jpg",
    description: "Multiple pearl strands holding a gold-tone pendant with green meenakari and red stones, finished with pearl drops. Comes with matching earrings. Beautiful for haldi, mehendi and pujas."
  },
  {
    id: "chandrakor-pearl-necklace",
    name: "Chandrakor Pearl Necklace Set",
    type: "Necklace set",
    collection: ["traditional"],
    colour: "Gold-tone with pearl, red & green",
    price: "",
    image: "images/chandrakor-pearl-necklace.jpg",
    description: "A delicate gold-tone chain with crescent-moon (chandrakor) motifs, tiny pearl clusters and red and green stones, with matching crescent earrings. A classic Maharashtrian look for Nauvari sarees, Gudi Padwa and Ganpati."
  },
  {
    id: "gold-hasli-pendant",
    name: "Hasli Pendant Set",
    type: "Necklace set",
    collection: ["traditional"],
    colour: "Gold-tone with ruby red",
    price: "",
    image: "images/gold-hasli-pendant.jpg",
    description: "A sleek gold-tone hasli collar with a small crescent pendant set with a ruby-red stone, and matching earrings. Simple and graceful for everyday festive wear and small functions."
  },
  {
    id: "ruby-emerald-ghungroo-necklace",
    name: "Ruby Emerald Ghungroo Necklace Set",
    type: "Necklace set",
    collection: ["traditional", "colour"],
    colour: "Gold-tone with ruby & emerald",
    price: "",
    image: "images/ruby-emerald-ghungroo-necklace.jpg",
    description: "A gold-tone necklace set with ruby-red and emerald-green stones and tiny ghungroo bead drops, with matching jhumka earrings. Great with red, green and yellow festive outfits."
  },
  {
    id: "gold-bead-pendant",
    name: "Bead Chain Pendant Set",
    type: "Necklace set",
    collection: ["traditional"],
    colour: "Gold-tone with green & white stones",
    price: "",
    image: "images/gold-bead-pendant.jpg",
    description: "A double gold-bead chain with an ornate pendant set with green and white stones and a dangling drop, with matching floral earrings. Easy to wear with sarees and suits."
  },

  /* ---------- Earrings (Kashmiri style) ---------- */
  {
    id: "emerald-peacock-ghungroo-earrings",
    featured: true, // shown in "New launches" on the home page
    name: "Emerald Peacock Ghungroo Earrings",
    type: "Earrings",
    collection: ["earrings", "kashmiri"],
    colour: "Gold-tone with emerald green",
    price: "",
    image: "images/emerald-peacock-ghungroo-earrings.jpg",
    description: "Statement Kashmiri-style earrings with a peacock frame around a large emerald-green stone and long chains of ghungroo bells. Stunning with plain or pastel outfits."
  },
  {
    id: "purple-jhumka-chain-earrings",
    name: "Purple Jhumka Chain Earrings",
    type: "Earrings",
    collection: ["earrings", "kashmiri"],
    colour: "Gold-tone with purple & pearl",
    price: "",
    image: "images/purple-jhumka-chain-earrings.jpg",
    description: "Kashmiri-style long chain earrings with a pearl-edged purple stone top and layered chains ending in mini jhumkas. A head-turner with purple, wine, pink and white outfits."
  },
  {
    id: "kundan-pearl-ghungroo-earrings",
    name: "Kundan Pearl Ghungroo Earrings",
    type: "Earrings",
    collection: ["earrings", "kashmiri", "kundan"],
    colour: "Gold-tone with Kundan & pearl",
    price: "",
    image: "images/kundan-pearl-ghungroo-earrings.jpg",
    description: "Long Kashmiri-style earrings with a Kundan flower set in a pearl-edged frame, ghungroo bells and chain tassels. Matches almost any festive outfit colour."
  },

  /* ---------- Kashmiri watches ---------- */
  {
    id: "meenakari-kundan-kashmiri-watch",
    hidden: true, // waiting for a red velvet photo (current photo is on grey marble)
    name: "Meenakari Kundan Kashmiri Watch",
    type: "Watch",
    collection: ["watches", "kashmiri"],
    colour: "Gold-tone with pink, green & Kundan",
    price: "",
    image: "images/meenakari-kundan-kashmiri-watch.jpg",
    description: "A Kashmiri-style watch with a dial framed in pink stones and Kundan, meenakari star links with green stones, filigree beads and pearl danglers. Beautiful with festive sarees and lehengas."
  },
  {
    id: "kundan-polki-bracelet-watch",
    hidden: true, // waiting for a red velvet photo (current photo is on grey marble)
    name: "Kundan Ghungroo Bracelet Watch",
    type: "Watch",
    collection: ["watches", "kashmiri", "kundan"],
    colour: "Gold-tone with Kundan",
    price: "",
    image: "images/kundan-polki-bracelet-watch.jpg",
    description: "A bracelet-style watch with round Kundan stones and little gold ghungroo bells on both sides of the dial, finished with an adjustable chain. Bold, festive and easy to pair with any ethnic outfit."
  },

  /* ---------- Bracelets ---------- */
  {
    id: "pastel-meenakari-bracelet",
    name: "Pastel Meenakari Bracelet",
    type: "Bracelet",
    collection: ["bracelets", "hand"],
    colour: "Gold-tone with pink, mint & ruby",
    price: "",
    image: "images/pastel-meenakari-bracelet.jpg",
    description: "A link bracelet of pink and mint meenakari flowers with Kundan centres, carved filigree medallions and ruby-red stones, with an adjustable chain and hook. Lovely with pastel outfits."
  },
  {
    id: "kundan-diamond-motif-bracelet",
    hidden: true, // waiting for a red velvet photo (current photo is on grey marble)
    name: "Kundan Diamond Motif Bracelet",
    type: "Bracelet",
    collection: ["bracelets", "kundan", "hand"],
    colour: "Gold-tone with Kundan, ruby & emerald",
    price: "",
    image: "images/kundan-diamond-motif-bracelet.jpg",
    description: "A link bracelet with diamond-shaped Kundan motifs, an oval meenakari centre set with ruby and emerald stones, and green-stone flowers, with an adjustable chain."
  },

  /* ---------- Rings ---------- */
  {
    id: "kundan-green-stone-statement-ring",
    hidden: true, // waiting for a photo without hands
    name: "Kutch Heritage Ring",
    type: "Ring",
    collection: ["rings", "kundan", "hand"],
    colour: "Gold-tone with green, ruby & Kundan",
    price: "₹249",
    image: "",
    description: "A wide statement ring inspired by Kutch heritage, with a Kundan flower centre between two green discs set with ruby stars, finished with tiny ghungroo drops."
  },
  {
    id: "royal-kundan-statement-earrings",
    hidden: true, // waiting for a photo without hands
    name: "Royal Kundan Statement Earrings",
    type: "Earrings",
    collection: ["earrings", "kundan"],
    colour: "Gold-tone with green, ruby & Kundan",
    price: "₹249",
    image: "",
    description: "A new-style statement earring with a carved Kundan centre between two green stones set with ruby drops, edged with small Kundan stones and finished with gold drops. Made for royal saree looks."
  },

  /* ---------- New watches & bracelets ---------- */
  {
    id: "pink-tulip-chain-kashmiri-watch",
    featured: true, // shown in "New launches" on the home page
    name: "Pink Tulip Chain Kashmiri Watch",
    type: "Watch",
    collection: ["watches", "kashmiri"],
    colour: "Gold-tone with pink, ruby & emerald",
    price: "",
    image: "images/pink-tulip-chain-kashmiri-watch.jpg",
    description: "A Kashmiri-style watch with stone-studded discs, pink tulip beads, pearls and layered gold chains that drape across the hand. A playful statement for mehendi and sangeet."
  },
  {
    id: "paisley-pearl-kashmiri-watch",
    hidden: true, // waiting for a red velvet photo (current photo is on grey marble)
    name: "Paisley Pearl Kashmiri Watch",
    type: "Watch",
    collection: ["watches", "kashmiri"],
    colour: "Gold-tone with emerald, ruby & pearl",
    price: "",
    image: "images/paisley-pearl-kashmiri-watch.jpg",
    description: "A Kashmiri-style watch with a filigree dial frame set with ruby stones, carved paisley links with emerald centres, and pearl and bead danglers."
  },
  {
    id: "green-ruby-filigree-bracelet",
    name: "Green Ruby Filigree Bracelet",
    type: "Bracelet",
    collection: ["bracelets", "hand"],
    colour: "Gold-tone with emerald, ruby & white stones",
    price: "",
    image: "images/green-ruby-filigree-bracelet.jpg",
    description: "A link bracelet of carved filigree discs with an oval centre set with a green stone, flanked by white-stone medallions and green and ruby flowers, with an adjustable chain."
  },

  /* ---------- Waiting for photos without hands (hidden: true) ---------- */
  {
    id: "peshwai-mor-pearl-kaan-vel",
    hidden: true,
    name: "Peshwai Mor Pearl Kaan Vel",
    type: "Kaan vel (ear chain)",
    collection: ["earrings", "traditional"],
    colour: "Gold-tone with pearl, ruby & emerald",
    price: "₹199",
    image: "",
    description: "Peshwai-style kaan vel with a peacock (mor) motif, ruby and emerald stones and a cluster of pearls. A classic Maharashtrian look with Nauvari and Paithani sarees."
  },
  {
    id: "peshwai-kaan-vel",
    hidden: true,
    name: "The Peshwai Kaan Vel",
    type: "Kaan vel (ear chain)",
    collection: ["earrings", "traditional"],
    colour: "Gold-tone with pearl, ruby & emerald",
    price: "₹249",
    image: "",
    description: "A grand Peshwai kaan vel with a ruby top, peacock motif edged in pearls and a carved drop with pearl fringe. Made for weddings and festive Maharashtrian looks."
  },
  {
    id: "ad-bracelet-rose-gold-white",
    hidden: true,
    name: "Rose Gold White AD Bracelet",
    type: "Bracelet",
    collection: ["ad", "bracelets", "hand"],
    colour: "Rose gold with white",
    price: "",
    image: "",
    description: "A rose-gold-tone American Diamond bracelet of emerald-cut white stones, each framed in a halo of small stones."
  },
  {
    id: "ad-bracelet-mint",
    hidden: true,
    name: "Mint AD Bracelet",
    type: "Bracelet",
    collection: ["ad", "bracelets", "colour", "hand"],
    colour: "Mint green",
    price: "",
    image: "",
    description: "A silver-tone American Diamond bracelet of mint-green emerald-cut stones, each framed in a halo of small stones."
  },
  {
    id: "ad-bracelet-emerald",
    hidden: true,
    name: "Emerald AD Bracelet",
    type: "Bracelet",
    collection: ["ad", "bracelets", "colour", "hand"],
    colour: "Emerald green",
    price: "",
    image: "",
    description: "A silver-tone American Diamond bracelet of emerald-green emerald-cut stones, each framed in a halo of small stones."
  },
  {
    id: "ad-bracelet-purple",
    hidden: true,
    name: "Purple AD Bracelet",
    type: "Bracelet",
    collection: ["ad", "bracelets", "colour", "hand"],
    colour: "Lavender purple",
    price: "",
    image: "",
    description: "A silver-tone American Diamond bracelet of lavender-purple emerald-cut stones, each framed in a halo of small stones."
  }
];
