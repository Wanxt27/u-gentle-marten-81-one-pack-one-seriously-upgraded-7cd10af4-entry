import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One Pack, One Seriously Upgraded Bowl — instant noodles, rebuilt.

Broth boost: 500 ml water, the pack's seasoning, 1 tbsp soy sauce, 1 tsp sesame oil, 1 tsp chilli crisp, 1 grated garlic clove and a pinch of sugar. Stir the seasoning in off the heat so it stays bright, not bitter.

Protein: 80 g thin-sliced chicken thigh or 6 prawns. Poach 3 minutes in the simmering broth until just cooked, then lift out.

Vegetables: 1 spring onion, sliced, a handful of spinach and 4 sliced mushrooms. Mushrooms go in with the noodles; spinach and spring onion join 30 seconds before serving.

Egg: soft-boil 6.5 minutes, chill in cold water, halve. Or crack one straight into the broth for the last 2 minutes and let it poach.

Noodles: boil the pack 2 minutes in 500 ml water, drain, then finish 1 minute in the boosted broth so the noodles drink the flavour instead of going soggy.

Toppings: toasted sesame seeds, chilli oil and a squeeze of lime.

Variations: 1) Spicy miso — swap the soy for 1 tbsp miso, add sweetcorn and a knob of butter. 2) Herby lime — skip the chilli crisp, add basil, coriander and extra lime.

Tips: 1) Never boil the noodles in the final broth — cook separately, finish briefly. 2) Salt last — taste after the toppings, the seasoning is already salty. 3) Serve at once — noodles keep drinking broth and turn soft within minutes.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const text = recipe.trim() + "\n";
if (text.trim().length < 1 || text.trim().length > 1000) {
  throw new Error(`entry length ${text.trim().length} outside 1-1000 chars`);
}
if (!/\S/.test(text)) throw new Error("entry is blank");

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
const sha = createHash("sha256").update(text, "utf8").digest("hex");
console.log(`wrote ${join(outDir, "entry.txt")} (${text.trim().length} chars, sha256 ${sha})`);
