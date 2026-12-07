export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  body: string;
}

export const posts: BlogPost[] = [
  {
    slug: "story-of-our-butter-chicken",
    title: "The story of our butter chicken — a recipe from Old Delhi, 1962",
    excerpt: "How a family recipe travelled from a kitchen in Old Delhi to our tandoor in Lodhi Colony — and why we still cook it exactly the same way.",
    category: "Stories",
    date: "2026-11-18",
    author: "Vikram Mehra",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=80",
    body: "<p>Every restaurant in Delhi serves butter chicken. Ours is different because it is not really ours — it belongs to my grandmother.</p>\n<h2>A recipe written on a postcard</h2>\n<p>In 1962 my grandfather ran a small dhaba near Jama Masjid. The butter chicken he served there was written on a postcard in Urdu, in my grandmother's handwriting, and that postcard still hangs in our kitchen today. The proportions have never changed: tomatoes slow-cooked for six hours, butter folded in at the very end, kasuri methi crushed between the palms just before serving.</p>\n<h2>Why we cook it slowly</h2>\n<p>The tomato makhani base takes six hours because there is no shortcut to that depth. We cook it in small batches every morning, and when it is gone, it is gone — we never stretch it. The chicken is marinated overnight in hung curd and Kashmiri chilli, then cooked in the charcoal tandoor before it meets the sauce.</p>\n<h2>How to enjoy it here</h2>\n<p>Order it with a butter naan and nothing else competing for attention. If you want the full experience, the Royal Feast tasting menu finishes the main course with it, served from the handi at your table. Come hungry, and come early on weekends — the first batch sells out most Fridays by 8 PM.</p>",
  },
  {
    slug: "guide-to-dum-biryani",
    title: "What makes a great dum biryani? A cook's guide",
    excerpt: "Sealed dough, slow steam, saffron on top — the five things that separate a real dum biryani from a pot of flavoured rice.",
    category: "Guides",
    date: "2026-10-02",
    author: "Vikram Mehra",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1600&q=80",
    body: "<p>Biryani is the most argued-about dish in India, and most of the arguments are about the wrong things. Here is what actually matters, from a kitchen that seals forty handis a day.</p>\n<h2>1. The seal is the dish</h2>\n<p>Dum means steam. The handi is sealed with dough so that no steam escapes, and the rice finishes cooking in its own fragrant air. If the seal breaks, you have pulao — good, but not biryani.</p>\n<h2>2. Rice matters more than meat</h2>\n<p>We use aged basmati, at least a year old, soaked for exactly thirty minutes. Young rice turns to mush; old rice stays long, separate and fragrant.</p>\n<h2>3. Saffron, not colour</h2>\n<p>Real saffron from Pampore costs what it costs. We soak it in warm milk and drizzle it over the top layer only, so every spoonful has both white and gold rice.</p>\n<h2>4. It is opened at the table</h2>\n<p>A biryani should be opened in front of the people eating it. That first rush of steam is half the experience, which is why we bring the sealed handi to your table and break it there.</p>\n<h2>5. The accompaniments</h2>\n<p>Mirchi ka salan and burhani raita are not decoration. The salan's heat and the raita's cool are the two notes that make the richness work. Ask for extra salan — it is free, and regulars always do.</p>",
  },
  {
    slug: "jain-vegan-menu-delhi",
    title: "Eating Jain or vegan in Delhi? Our kitchen, explained",
    excerpt: "No onion, no garlic, no root vegetables — and still a full menu. How our kitchen cooks Jain and vegan food without compromise.",
    category: "Guides",
    date: "2026-08-21",
    author: "Rohan Kapoor",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    body: "<p>Every week, guests ask us the same question: can you really cook without onion and garlic? The answer is yes — and the food is better for the discipline it forces on us.</p>\n<h2>A separate station, not an afterthought</h2>\n<p>Jain cooking at Saffron Table is prepared at a separate station with its own utensils, oils and spice blends. Nothing from the main line crosses over, and the Jain menu is cooked by two cooks who work only that station.</p>\n<h2>Flavour without the usual base</h2>\n<p>Most North Indian gravies start with onion and tomato. Ours start with roasted bottle gourd, tomato and a slow-bloomed spice mix — asafoetida, cumin, coriander and dried mango powder do the work that onion usually does.</p>\n<h2>Vegan, the same way</h2>\n<p>Our vegan curries use coconut milk and cold-pressed groundnut oil instead of cream and ghee, and our vegan desserts — coconut payasam and mango sorbet — are on the menu every day, not on request.</p>\n<h2>Tell us when you book</h2>\n<p>Mention Jain or vegan in your reservation and the kitchen will have the station ready before you arrive. Walk-ins are welcome too, but a little notice means we can prepare the freshest version of everything.</p>",
  },
  {
    slug: "spice-box-decoded",
    title: "The spice box, decoded: what is actually in our garam masala",
    excerpt: "Twelve spices, one tin, endless arguments. Our head chef opens the masala dabba and explains what each spice does — and what we leave out.",
    category: "Guides",
    date: "2026-07-15",
    author: "Vikram Mehra",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1600&q=80",
    body: "<p>Every Indian kitchen has a masala dabba — a round steel tin with seven small bowls. Ours has twelve spices in it, and guests ask about it constantly. Here is what is inside, and why.</p>\n<h2>The warm base</h2>\n<p>Green cardamom, black cardamom, cinnamon, cloves and bay leaf. These are the warm, sweet spices that give our curries their depth. We buy whole spices from Khari Baoli and roast them in small batches every week — pre-ground spices lose their aroma within days.</p>\n<h2>The heat</h2>\n<p>Black pepper, dried red chilli and Kashmiri chilli. Kashmiri chilli is there for colour, not heat — it gives the butter chicken its red without making it fiery. The real heat comes from black pepper, ground fresh each morning.</p>\n<h2>What we leave out</h2>\n<p>We do not use ready-made garam masala from a packet, and we never use artificial colour. Turmeric comes from Salem, saffron from Pampore, and everything is ground in-house. If a dish tastes flat, it is usually because the spices were old — so we throw them out after a month, however much is left.</p>\n<h2>Take some home</h2>\n<p>Our house garam masala is available at the counter in 100 g tins, ground the same morning. Ask the server and they will tell you which dishes it suits best — start with the dal makhani and work up from there.</p>",
  },
];
