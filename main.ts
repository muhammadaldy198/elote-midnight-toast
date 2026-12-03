import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Midnight Elote Toast",
  "One thick slice of white bread; four pantry things only: 90g canned corn, drained, 1 tbsp mayonnaise, 1/2 lime, 1/2 tsp smoked paprika.",
  "Toast bread dark at the edges, soft in the middle. Dry-fry corn in a hot pan 3 minutes, shaking once, until kernels blister, blacken in spots and one pops onto the stove. Stir mayo with 1 tsp lime juice and most paprika; spread edge to edge on toast. Pile steaming corn on top, squeeze over the rest of the lime so it sizzles, dust with last paprika, eat over the sink while it crackles: smoky, tangy, creamy, sweet pops in every bite.",
].join("\n");
const pantryIngredients = ["canned corn", "mayonnaise", "lime", "smoked paprika"];
const slicesOfBread = 1;
if (slicesOfBread !== 1) throw new Error("exactly one slice of bread");
if (pantryIngredients.length > 4) throw new Error("at most four pantry ingredients");

if (recipe.length < 1 || recipe.length > 600) {
  throw new Error("recipe must be 1-600 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
