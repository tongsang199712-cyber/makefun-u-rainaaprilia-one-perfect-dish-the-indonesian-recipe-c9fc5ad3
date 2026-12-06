// One Perfect Dish: The Indonesian Recipe Bounty
// Entry program: writes one concrete Indonesian recipe — Soto Ayam Lamongan,
// golden turmeric chicken soup from East Java — to /output/entry.txt.
// The text is 999 characters (gate allows 1-1000), with ingredients, amounts,
// timings, heat levels, doneness cues and a taste hook, so a first-time home
// cook can follow it with nothing to guess at.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const recipe = `SOTO AYAM LAMONGAN — golden turmeric chicken soup from East Java.

For 4 bowls: 1 whole chicken (about 1.2 kg), 2 litres water, 3 stalks lemongrass (bruised), 4 cm galangal, 4 kaffir lime leaves, 2 tsp salt, 1 tsp sugar. Spice paste: 8 shallots, 4 garlic, 3 cm turmeric, 2 cm ginger, 3 candlenuts, 1 tsp coriander, 1/2 tsp white pepper — blend smooth.

Simmer the chicken with lemongrass, galangal and lime leaves over medium heat for 40 minutes, until the meat pulls cleanly off the bone. Lift it out, shred it, keep the broth simmering. Fry the paste in 3 tbsp hot oil for 3 minutes until fragrant and dark, stir into the broth with salt and sugar; simmer 10 minutes more. Taste: salty, warmly spiced, bright.

Serve over 100 g cooked rice vermicelli per bowl with the shredded chicken, ladle over the steaming gold broth, top with bean sprouts, celery, fried shallots, lime and sambal. The first spoonful hits with turmeric warmth, citrus and crunch — comfort that tastes like a Surabaya morning.`;

// The gate allows 1-1000 characters: refuse to write anything out of range
// rather than submit an invalid entry.
if (recipe.length < 1 || recipe.length > 1000) {
  throw new Error(`Recipe is ${recipe.length} characters; gate allows 1-1000.`);
}

// Keep the output readable by every user (the grader reads as another user).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
