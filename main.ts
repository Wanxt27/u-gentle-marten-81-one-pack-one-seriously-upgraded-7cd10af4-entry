import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `One Pack, One Seriously Upgraded Bowl

Broth: 500 ml water, pack seasoning, 1 tbsp soy, 1 tsp sesame oil, 1 tsp chilli crisp, 1 grated garlic clove, pinch of sugar. Stir in off the heat — bright, not bitter.

Protein: 80 g thin-sliced chicken thigh or 6 prawns; poach 3 min in the broth, lift out.

Veg: 4 sliced mushrooms with the noodles; 1 sliced spring onion and a handful of spinach, last 30 sec.

Egg: soft-boil 6.5 min, chill, halve — or crack one in for the final 2 min.

Noodles: boil the pack 2 min in 500 ml water, drain, finish 1 min in the boosted broth so they drink the flavour.

Toppings: toasted sesame, chilli oil, lime wedge.

Variations: 1) Spicy miso — swap soy for 1 tbsp miso, add corn and butter. 2) Herby lime — skip chilli crisp, add basil, coriander, extra lime.

Tips: 1) Cook noodles apart — boiling them in the broth clouds it. 2) Salt last — the seasoning is already salty. 3) Serve at once — noodles drink broth and soften in minutes.`;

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
