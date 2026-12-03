import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "Midnight Elote Toast",
  "One thick slice of white bread; four pantry things only: 120g canned corn, drained, 1 tbsp mayonnaise, 1/2 lime, 1/2 tsp smoked paprika.",
  "Toast bread dark at the edges, soft in the middle. Dry-fry corn in a hot pan 3 minutes, shaking once, until kernels blister, blacken in spots and one pops onto the stove. Mash a third with a fork to glue the rest. Stir mayo with lime zest, 2 tsp juice and most paprika; fold through warm corn. Pile high, dust with last paprika, eat over the sink while it crackles: smoky, tangy, creamy, sweet pops in every bite.",
].join("\n");
const pantryIngredients = ["canned corn", "mayonnaise", "lime", "smoked paprika"];
if (pantryIngredients.length > 4) throw new Error("at most four pantry ingredients");

if (recipe.length < 1 || recipe.length > 600) {
  throw new Error("recipe must be 1-600 characters");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
