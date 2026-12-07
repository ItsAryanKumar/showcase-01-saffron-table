export const homeContent = {
  hero: {
    eyebrow: "Fine North Indian Dining — Lodhi Colony, New Delhi",
    title: ["Slow-cooked curries,", "tandoor classics", "and royal Mughlai feasts."],
    body: "Saffron Table is a premium North Indian restaurant in Lodhi Colony. Slow-cooked curries, charcoal-tandoor kebabs and Mughlai favourites — served in a candle-lit dining room. Rated 4.9 by over 3,200 guests.",
    action: "Reserve a Table",
  },
  marquee: [
    "Butter Chicken",
    "Dum Biryani",
    "Dal Makhani",
    "Galouti Kebab",
    "Tandoor Breads",
    "Saffron Kulfi",
    "Paneer Tikka",
    "Rogan Josh",
    "Masala Chai",
    "Gulab Jamun",
  ],
  concept: {
    eyebrow: "01 - Concept",
    heading: ["A dining room held together", "by fire, by patience,", "by recipes three generations old."],
    body: [
      "We do not chase trends. Our menu is built on recipes from Chef Vikram Mehra's family kitchen in Old Delhi, refined over three generations and cooked the slow way: dal makhani simmered for 24 hours, biryani sealed in the handi, breads baked to order in a charcoal tandoor.",
      "Vegetables arrive at 6 AM from Azadpur Mandi, paneer is made in-house daily, and our saffron comes directly from Pampore, Kashmir. When the day's batch is gone, it is gone — we never stretch it.",
    ],
    caption: "Fig. 01 - The charcoal tandoor, lit at 6 AM",
    quote: "The fire is older than the recipe. We only translate.",
    quoteByline: "Vikram Mehra, Executive Chef & Founder",
  },
  tasting: {
    eyebrow: "02 - Signature Dishes",
    heading: ["Six dishes", "that built", "our name."],
    note: "Royal Feast tasting menu ₹2,499 per guest, seven courses. Lunch thali ₹899. Prices include all taxes.",
    caption: "From the tandoor — this week",
    courses: [
      {
        number: "I",
        title: "Galouti Kebab",
        accent: "melt-in-the-mouth",
        body: "Melt-in-the-mouth lamb kebabs, ulte tawa paratha, mint chutney.",
        pairing: "Pairs with: Mango lassi",
      },
      {
        number: "II",
        title: "Paneer Tikka",
        accent: "from the charcoal tandoor",
        body: "Charred cottage cheese, smoked yoghurt, pickled onions.",
        pairing: "Pairs with: Masala shikanjvi",
      },
      {
        number: "III",
        title: "Old Delhi Butter Chicken",
        accent: "our signature since 2014",
        body: "Tomato-makhani, kasuri methi, cream. The recipe from my grandmother's postcard.",
        pairing: "Pairs with: Butter naan",
      },
      {
        number: "IV",
        title: "Dum Biryani",
        accent: "sealed and opened at the table",
        body: "Sealed handi, saffron, birista, mirchi ka salan. Chicken or seasonal vegetables.",
        pairing: "Pairs with: Burhani raita",
      },
      {
        number: "V",
        title: "Dal Makhani",
        accent: "slow-cooked 24 hours",
        body: "Black urad simmered over embers, white butter, smoked cream.",
        pairing: "Pairs with: Jeera rice",
      },
      {
        number: "VI",
        title: "Saffron Rasmalai Cheesecake",
        accent: "Ananya's signature",
        body: "Rasmalai, saffron, pistachio. The dessert the Times of India wrote about.",
        pairing: "Pairs with: Masala chai",
      }
    ],
  },
  chef: {
    eyebrow: "03 - The Chef",
    heading: {
      line1: "Vikram Mehra.",
      accent: "A patient cook,",
      rest: "a generous table.",
    },
    quote:
      "I learned to cook from my grandmother, who never owned a thermometer and never made the same dish twice. Her butter chicken recipe still hangs in our kitchen, on the same postcard.",
    timeline: [
      { year: "1982", text: "Born in Old Delhi, between his grandmother's hearth and the lanes of Jama Masjid." },
      { year: "2004", text: "Trains at Dum Pukht, Lucknow and joins the ITC Maurya kitchen in New Delhi." },
      { year: "2010", text: "Leads the tandoor section at a two-Michelin-starred kitchen in London." },
      { year: "2014", text: "Opens Saffron Table in Lodhi Colony with eighty seats and a charcoal tandoor." },
      { year: "2024", text: "Wins the Times Food & Nightlife Award for Best North Indian restaurant." },
    ],
  },
  interior: {
    eyebrow: "04 - Sala",
    heading: {
      lead: "Teak and brass,",
      accent: "one candle,",
      rest: "a room that smells of wood smoke.",
    },
    features: [
      {
        title: "Materials",
        body: "Hand-finished teak, brass inlay, raw linen and terracotta. The Saffron Room seats sixteen for private celebrations, with its own server and a set tasting menu.",
      },
      {
        title: "Light",
        body: "Candlelight and the glow of the tandoor. The room is never brighter than the food — dinner here is meant to slow you down.",
      },
      {
        title: "Sound",
        body: "Low conversation, no screens, no announcements. A playlist of old Hindi film music and classical ragas, kept quiet enough to talk over.",
      },
    ],
  },
  reservation: {
    eyebrow: "05 - Reserve",
    heading: ["Eighty seats.", "Two services.", "One table at a time."],
    body: "Bookings open thirty days ahead. A table is held for fifteen minutes past the hour, and we confirm every request personally within thirty minutes during opening hours.",
    formTitle: "Request a table",
    confirmation: "We confirm every request personally within 30 minutes during opening hours.",
  },
  footer: {
    tagline: "A premium North Indian dining room in Lodhi Colony, New Delhi.",
    signal: "The tandoor is lit.",
  },
} as const;

export type HomeContent = typeof homeContent;
