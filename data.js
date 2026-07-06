// ============================================================
// DUNGEON CRAWLER BEN — game data
// All meals are LACTOSE-FREE and YEAST-FREE by design.
// Watch-outs baked in: no regular bread, no Marmite/yeast extract,
// yeast-free stock cubes only, coconut aminos instead of soy sauce,
// dairy swapped for oat milk / coconut yogurt / dairy-free spread.
// Prices are approximate, cross-referenced July 2026.
// ============================================================

const STORES = ["Aldi", "Lidl", "Asda", "Morrisons"];

// prices: [Aldi, Lidl, Asda, Morrisons] in GBP
const INGREDIENTS = {
  chicken_breast: { name: "Chicken breast fillets", pack: "1kg", prices: [6.49, 6.49, 6.74, 6.49] },
  chicken_thighs: { name: "Chicken thigh fillets", pack: "1kg", prices: [4.79, 4.75, 4.98, 5.25] },
  beef_mince: { name: "5% lean beef mince", pack: "500g", prices: [3.49, 3.45, 3.68, 3.79] },
  turkey_mince: { name: "Turkey breast mince", pack: "500g", prices: [3.19, 3.15, 3.40, 3.50] },
  salmon: { name: "Salmon fillets", pack: "2 x 120g", prices: [4.19, 4.09, 4.50, 4.75] },
  pork_loin: { name: "Pork loin steaks", pack: "4 pack", prices: [3.69, 3.65, 3.90, 4.15] },
  tuna: { name: "Tuna chunks in spring water", pack: "4 x 145g", prices: [3.29, 3.19, 3.15, 3.75] },
  eggs: { name: "Mixed-size eggs", pack: "12", prices: [2.39, 2.45, 2.65, 2.79] },
  oats: { name: "Porridge oats", pack: "1kg", prices: [0.85, 0.89, 0.95, 1.10] },
  oat_milk: { name: "Oat drink", pack: "1L", prices: [0.99, 0.95, 1.10, 1.20] },
  df_spread: { name: "Dairy-free spread", pack: "500g", prices: [1.65, 1.59, 1.75, 1.90] },
  coconut_yogurt: { name: "Coconut yogurt (dairy-free)", pack: "400g", prices: [1.99, 1.95, 2.20, 2.45] },
  rice: { name: "Long grain rice", pack: "1kg", prices: [1.49, 1.45, 1.55, 1.65] },
  spaghetti: { name: "Spaghetti (yeast-free)", pack: "500g", prices: [0.75, 0.72, 0.69, 0.90] },
  tortillas: { name: "Plain tortilla wraps (yeast-free — check label)", pack: "8 pack", prices: [0.99, 0.95, 1.05, 1.15] },
  rice_cakes: { name: "Rice cakes", pack: "130g", prices: [0.65, 0.62, 0.70, 0.80] },
  potatoes: { name: "White potatoes", pack: "2.5kg", prices: [1.69, 1.75, 1.85, 1.99] },
  sweet_potatoes: { name: "Sweet potatoes", pack: "1kg", prices: [1.09, 1.05, 1.15, 1.25] },
  new_potatoes: { name: "New potatoes", pack: "1kg", prices: [1.15, 1.09, 1.20, 1.35] },
  bananas: { name: "Bananas", pack: "5 pack", prices: [0.78, 0.82, 0.90, 0.95] },
  apples: { name: "Apples", pack: "6 pack", prices: [1.35, 1.29, 1.40, 1.55] },
  berries: { name: "Frozen mixed berries", pack: "400g", prices: [2.19, 2.15, 2.30, 2.50] },
  avocado: { name: "Avocados", pack: "2 pack", prices: [1.49, 1.45, 1.60, 1.75] },
  spinach: { name: "Spinach", pack: "240g", prices: [1.19, 1.15, 1.25, 1.40] },
  mushrooms: { name: "Mushrooms", pack: "250g", prices: [0.95, 0.92, 1.00, 1.10] },
  peppers: { name: "Mixed peppers", pack: "3 pack", prices: [1.45, 1.39, 1.50, 1.65] },
  onions: { name: "Onions", pack: "1kg", prices: [0.85, 0.82, 0.89, 0.95] },
  garlic: { name: "Garlic bulbs", pack: "4 pack", prices: [0.79, 0.75, 0.85, 0.95] },
  carrots: { name: "Carrots", pack: "1kg", prices: [0.55, 0.52, 0.59, 0.65] },
  broccoli: { name: "Broccoli", pack: "1 head", prices: [0.79, 0.75, 0.85, 0.95] },
  green_beans: { name: "Green beans", pack: "220g", prices: [0.99, 0.95, 1.05, 1.15] },
  stir_fry_veg: { name: "Stir-fry veg mix", pack: "600g", prices: [1.29, 1.25, 1.40, 1.55] },
  lettuce: { name: "Little gem lettuce", pack: "2 pack", prices: [0.75, 0.72, 0.79, 0.89] },
  tinned_toms: { name: "Chopped tomatoes", pack: "400g tin", prices: [0.45, 0.47, 0.52, 0.59] },
  sweetcorn: { name: "Sweetcorn", pack: "325g tin", prices: [0.75, 0.72, 0.79, 0.85] },
  kidney_beans: { name: "Kidney beans", pack: "400g tin", prices: [0.55, 0.52, 0.59, 0.65] },
  lentils: { name: "Red lentils", pack: "500g", prices: [1.35, 1.29, 1.45, 1.60] },
  coconut_milk: { name: "Coconut milk", pack: "400ml tin", prices: [1.09, 1.05, 1.19, 1.35] },
  curry_paste: { name: "Curry paste (yeast-free — check label)", pack: "190g", prices: [1.75, 1.69, 1.85, 2.10] },
  coconut_aminos: { name: "Coconut aminos (soy sauce swap)", pack: "250ml", prices: [2.95, 2.90, 3.10, 3.40] },
  df_mayo: { name: "Dairy-free mayo", pack: "430ml", prices: [1.85, 1.79, 1.95, 2.20] },
  peanut_butter: { name: "Peanut butter", pack: "340g", prices: [1.19, 1.15, 1.25, 1.09] },
  almonds: { name: "Almonds", pack: "200g", prices: [1.85, 1.79, 1.95, 2.15] },
  hummus: { name: "Hummus", pack: "200g", prices: [0.89, 0.85, 0.95, 1.05] },
  olive_oil: { name: "Olive oil", pack: "500ml", prices: [3.49, 3.39, 3.65, 3.95] },
  honey: { name: "Honey", pack: "340g", prices: [1.35, 1.29, 1.45, 1.60] },
  chia: { name: "Chia seeds", pack: "150g", prices: [1.49, 1.45, 1.60, 1.80] },
  salsa: { name: "Salsa", pack: "300g jar", prices: [1.09, 1.05, 1.19, 1.35] },
  stock: { name: "Yeast-free stock cubes (check label!)", pack: "pack of 8", prices: [1.25, 1.19, 1.35, 1.55] },
  fajita_mix: { name: "Fajita seasoning (yeast-free — check label)", pack: "30g", prices: [0.55, 0.52, 0.59, 0.69] },
  baking_powder: { name: "Baking powder", pack: "170g", prices: [0.85, 0.82, 0.90, 0.99] }
};

// type: breakfast | lunch | dinner | snack
const MEALS = [
  // ---------------- BREAKFASTS ----------------
  { id: "b1", type: "breakfast", name: "Berry Overnight Oats", kcal: 350, protein: 12, mins: 5,
    how: "Mix 50g oats, 150ml oat milk, 1 tsp chia and 1 tsp honey in a jar. Top with a handful of frozen berries. Fridge overnight. Eat cold, feel smug.",
    ingredients: [["oats", "50g"], ["oat_milk", "150ml"], ["chia", "1 tsp"], ["honey", "1 tsp"], ["berries", "handful"]] },
  { id: "b2", type: "breakfast", name: "Scrambled Eggs, Avocado & Rice Cakes", kcal: 380, protein: 18, mins: 10,
    how: "Scramble 2 eggs in a little dairy-free spread. Smash half an avocado onto 2 rice cakes, pile the eggs on top. Season aggressively.",
    ingredients: [["eggs", "2"], ["avocado", "1/2"], ["rice_cakes", "2"], ["df_spread", "small knob"]] },
  { id: "b3", type: "breakfast", name: "Banana Oat Pancakes", kcal: 400, protein: 15, mins: 15,
    how: "Blend 1 banana, 2 eggs, 40g oats and a pinch of baking powder. Fry small pancakes in a lightly oiled pan, 2 min a side. Drizzle of honey.",
    ingredients: [["bananas", "1"], ["eggs", "2"], ["oats", "40g"], ["baking_powder", "pinch"], ["honey", "1 tsp"]] },
  { id: "b4", type: "breakfast", name: "Breakfast Burrito", kcal: 420, protein: 20, mins: 12,
    how: "Scramble 2 eggs with diced pepper and onion. Load into a warmed tortilla with a spoon of salsa and a little spinach. Roll it like you mean it.",
    ingredients: [["eggs", "2"], ["tortillas", "1"], ["peppers", "1/2"], ["onions", "1/4"], ["salsa", "1 tbsp"], ["spinach", "handful"]] },
  { id: "b5", type: "breakfast", name: "Coconut Yogurt & Fruit Bowl", kcal: 340, protein: 8, mins: 5,
    how: "150g coconut yogurt, sliced banana, handful of berries, sprinkle of oats and chia on top. Zero cooking. Zero excuses.",
    ingredients: [["coconut_yogurt", "150g"], ["bananas", "1"], ["berries", "handful"], ["oats", "15g"], ["chia", "1 tsp"]] },
  { id: "b6", type: "breakfast", name: "Mushroom & Spinach Omelette", kcal: 300, protein: 19, mins: 10,
    how: "Fry sliced mushrooms until golden, add spinach until wilted, pour over 2-3 beaten eggs. Fold when just set. No cheese needed — the mushrooms carry it.",
    ingredients: [["eggs", "3"], ["mushrooms", "80g"], ["spinach", "handful"], ["olive_oil", "1 tsp"]] },

  // ---------------- LUNCHES ----------------
  { id: "l1", type: "lunch", name: "Chicken & Rice Salad Box", kcal: 450, protein: 35, mins: 15,
    how: "Grilled chicken breast sliced over 60g (dry) cooked rice, peppers, sweetcorn and lettuce. Dress with olive oil and lemon if you have it.",
    ingredients: [["chicken_breast", "1 fillet"], ["rice", "60g"], ["peppers", "1/2"], ["sweetcorn", "2 tbsp"], ["lettuce", "few leaves"], ["olive_oil", "1 tsp"]] },
  { id: "l2", type: "lunch", name: "Tuna & Sweetcorn Jacket Potato", kcal: 430, protein: 30, mins: 8,
    how: "Microwave a jacket potato (8-10 min). Mix a tin of tuna with sweetcorn and a spoon of dairy-free mayo. No butter — dairy-free spread instead.",
    ingredients: [["potatoes", "1 large"], ["tuna", "1 tin"], ["sweetcorn", "2 tbsp"], ["df_mayo", "1 tbsp"], ["df_spread", "small knob"]] },
  { id: "l3", type: "lunch", name: "Chicken Fajita Wrap", kcal: 470, protein: 34, mins: 15,
    how: "Fry sliced chicken with peppers, onion and fajita seasoning. Load into a tortilla with lettuce and salsa. (Tortillas are usually yeast-free — check the label once, then trust your brand.)",
    ingredients: [["chicken_breast", "1 fillet"], ["tortillas", "1"], ["peppers", "1/2"], ["onions", "1/4"], ["fajita_mix", "1 tsp"], ["lettuce", "few leaves"], ["salsa", "1 tbsp"]] },
  { id: "l4", type: "lunch", name: "Red Lentil & Vegetable Soup", kcal: 380, protein: 18, mins: 30,
    how: "Sweat onion, carrot and garlic. Add 100g red lentils, tinned tomatoes and 600ml yeast-free stock. Simmer 20 min, blitz or leave chunky. Makes 2 portions — tomorrow-you says thanks.",
    ingredients: [["lentils", "100g"], ["onions", "1/2"], ["carrots", "2"], ["garlic", "2 cloves"], ["tinned_toms", "1 tin"], ["stock", "1 cube"]] },
  { id: "l5", type: "lunch", name: "Egg & New Potato Salad Bowl", kcal: 420, protein: 20, mins: 20,
    how: "Boil new potatoes and 2 eggs. Halve both, toss with lettuce, a spoon of dairy-free mayo and black pepper.",
    ingredients: [["new_potatoes", "250g"], ["eggs", "2"], ["lettuce", "few leaves"], ["df_mayo", "1 tbsp"]] },
  { id: "l6", type: "lunch", name: "Turkey Rice Bowl", kcal: 460, protein: 36, mins: 20,
    how: "Brown 125g turkey mince with garlic, splash of coconut aminos. Serve over rice with stir-fry veg. Meal-preps beautifully x4.",
    ingredients: [["turkey_mince", "125g"], ["rice", "60g"], ["stir_fry_veg", "150g"], ["garlic", "1 clove"], ["coconut_aminos", "1 tbsp"]] },

  // ---------------- DINNERS ----------------
  { id: "d1", type: "dinner", name: "Chicken Stir-Fry with Rice", kcal: 520, protein: 38, mins: 20,
    how: "Fry sliced chicken hot and fast, add stir-fry veg and garlic, splash in coconut aminos (soy sauce has yeast — this doesn't). Serve over 60g rice.",
    ingredients: [["chicken_breast", "1 fillet"], ["stir_fry_veg", "200g"], ["rice", "60g"], ["coconut_aminos", "2 tbsp"], ["garlic", "2 cloves"], ["olive_oil", "1 tsp"]] },
  { id: "d2", type: "dinner", name: "Lean Spaghetti Bolognese", kcal: 540, protein: 35, mins: 30,
    how: "Brown 125g of 5% mince with onion, garlic and grated carrot. Add tinned tomatoes, simmer 20 min. Serve with 75g spaghetti. Skip the parmesan — a drizzle of olive oil and black pepper instead.",
    ingredients: [["beef_mince", "125g"], ["spaghetti", "75g"], ["tinned_toms", "1 tin"], ["onions", "1/2"], ["garlic", "2 cloves"], ["carrots", "1"]] },
  { id: "d3", type: "dinner", name: "Baked Salmon, New Potatoes & Green Beans", kcal: 490, protein: 32, mins: 25,
    how: "Bake a salmon fillet at 200°C for 12-15 min. Boil new potatoes and green beans. Finish with olive oil and lemon. Restaurant food, dungeon prices.",
    ingredients: [["salmon", "1 fillet"], ["new_potatoes", "250g"], ["green_beans", "100g"], ["olive_oil", "1 tsp"]] },
  { id: "d4", type: "dinner", name: "Coconut Chicken Curry & Rice", kcal: 560, protein: 36, mins: 30,
    how: "Fry diced chicken thighs with onion, stir in curry paste, add half a tin of coconut milk and simmer 15 min. Spinach in at the end. Serve with 60g rice.",
    ingredients: [["chicken_thighs", "150g"], ["curry_paste", "2 tbsp"], ["coconut_milk", "200ml"], ["onions", "1/2"], ["spinach", "big handful"], ["rice", "60g"]] },
  { id: "d5", type: "dinner", name: "Chilli Con Carne & Rice", kcal: 530, protein: 34, mins: 35,
    how: "Brown 125g mince with onion and garlic, add kidney beans, tinned tomatoes, cumin and chilli. Simmer 25 min. Makes 2+ portions — freeze the rest as loot.",
    ingredients: [["beef_mince", "125g"], ["kidney_beans", "1/2 tin"], ["tinned_toms", "1 tin"], ["onions", "1/2"], ["garlic", "2 cloves"], ["rice", "60g"]] },
  { id: "d6", type: "dinner", name: "Chicken Thigh & Root Veg Traybake", kcal: 510, protein: 33, mins: 45,
    how: "Chuck chicken thighs, chunked sweet potato, carrots, onion and peppers in a tray with olive oil. Roast 35-40 min at 200°C. One tray, one wash-up.",
    ingredients: [["chicken_thighs", "2 fillets"], ["sweet_potatoes", "200g"], ["carrots", "2"], ["onions", "1/2"], ["peppers", "1"], ["olive_oil", "1 tbsp"]] },
  { id: "d7", type: "dinner", name: "Turkey Burgers & Sweet Potato Wedges", kcal: 500, protein: 38, mins: 30,
    how: "Mix 150g turkey mince with grated onion and seasoning, shape into 2 patties, pan-fry. Serve in lettuce cups (no yeasty buns here) with baked sweet potato wedges.",
    ingredients: [["turkey_mince", "150g"], ["sweet_potatoes", "250g"], ["lettuce", "4 leaves"], ["onions", "1/4"], ["olive_oil", "1 tsp"]] },
  { id: "d8", type: "dinner", name: "Pork Steak, Oat-Milk Mash & Broccoli", kcal: 520, protein: 36, mins: 25,
    how: "Pan-fry a pork loin steak 4-5 min a side. Mash potatoes with oat milk and dairy-free spread. Steam broccoli. Classic dinner, zero dairy.",
    ingredients: [["pork_loin", "1 steak"], ["potatoes", "300g"], ["oat_milk", "splash"], ["df_spread", "1 tsp"], ["broccoli", "1/2 head"]] },

  // ---------------- SNACKS ----------------
  { id: "s1", type: "snack", name: "Apple + Peanut Butter", kcal: 200, protein: 5, mins: 2,
    how: "Slice apple. Dip in 1 tbsp peanut butter. The System permits this.",
    ingredients: [["apples", "1"], ["peanut_butter", "1 tbsp"]] },
  { id: "s2", type: "snack", name: "Handful of Almonds + Banana", kcal: 220, protein: 6, mins: 1,
    how: "About 20g almonds (a small handful — not a Donut-sized handful) and a banana.",
    ingredients: [["almonds", "20g"], ["bananas", "1"]] },
  { id: "s3", type: "snack", name: "Hummus & Carrot Sticks", kcal: 160, protein: 5, mins: 3,
    how: "2 tbsp hummus, 1-2 carrots cut into sticks. Crunchy. Virtuous. Weirdly satisfying.",
    ingredients: [["hummus", "2 tbsp"], ["carrots", "2"]] },
  { id: "s4", type: "snack", name: "Two Boiled Eggs", kcal: 150, protein: 13, mins: 10,
    how: "Boil a batch on Sunday, keep in the fridge. Instant protein all week.",
    ingredients: [["eggs", "2"]] },
  { id: "s5", type: "snack", name: "Rice Cakes with Peanut Butter", kcal: 190, protein: 6, mins: 2,
    how: "2 rice cakes, thin layer of peanut butter, optional banana slices on top.",
    ingredients: [["rice_cakes", "2"], ["peanut_butter", "1 tbsp"]] }
];

// Default 7-day rotation (Mon-Sun) of meal ids
const DEFAULT_WEEK = [
  { breakfast: "b1", lunch: "l1", dinner: "d2", snack: "s1" },
  { breakfast: "b6", lunch: "l4", dinner: "d1", snack: "s4" },
  { breakfast: "b2", lunch: "l6", dinner: "d6", snack: "s3" },
  { breakfast: "b1", lunch: "l4", dinner: "d5", snack: "s2" },
  { breakfast: "b5", lunch: "l2", dinner: "d3", snack: "s5" },
  { breakfast: "b3", lunch: "l3", dinner: "d7", snack: "s3" },
  { breakfast: "b4", lunch: "l5", dinner: "d4", snack: "s1" }
];

// ============================================================
// TRAINING — 3 days/week. Home = bodyweight/yoga, Gym = small gym.
// videoQuery builds a YouTube search link (never goes stale).
// ============================================================
function ytLink(q) { return "https://www.youtube.com/results?search_query=" + encodeURIComponent(q); }

const WORKOUTS = [
  {
    id: "w1", name: "Day 1 — The Gauntlet (Full-Body Strength)", icon: "⚔️",
    blurb: "Full-body strength. Home or gym — pick your variant per exercise.",
    exercises: [
      { id: "w1e1", name: "Squat", sets: "3 × 10-12",
        home: "Bodyweight squat", gym: "Goblet squat (hold a dumbbell at your chest)",
        desc: "Feet shoulder-width, toes slightly out. Sit back and down like reaching for a chair, chest up, knees tracking over toes. Drive up through your heels.",
        safety: "Keep heels down and back neutral. Depth only as far as comfortable — quality over depth.",
        video: ytLink("goblet squat proper form beginner tutorial") },
      { id: "w1e2", name: "Push-Up", sets: "3 × 8-12",
        home: "Push-up (from knees or against a counter if needed)", gym: "Push-up or machine chest press",
        desc: "Hands just wider than shoulders, body in a straight line. Lower chest to just above the floor, press back up. Elbows ~45° from your body, not flared to 90°.",
        safety: "If your hips sag, drop to knee push-ups — a clean easier rep beats a sloppy hard one.",
        video: ytLink("push up proper form beginner progression") },
      { id: "w1e3", name: "Row", sets: "3 × 10-12",
        home: "Towel row under a sturdy table edge, or backpack row", gym: "Single-arm dumbbell row (hand on bench)",
        desc: "Hinge forward with a flat back, pull the weight to your hip pocket, squeeze the shoulder blade, lower slowly.",
        safety: "No jerking — if you're swinging the weight up, it's too heavy.",
        video: ytLink("single arm dumbbell row proper form") },
      { id: "w1e4", name: "Glute Bridge", sets: "3 × 12-15",
        home: "Glute bridge on the floor", gym: "Glute bridge with a dumbbell on hips",
        desc: "Lie on your back, knees bent, feet flat. Drive hips up until body is straight from knees to shoulders, squeeze at the top for 2 seconds.",
        safety: "Push through heels, don't arch the lower back at the top.",
        video: ytLink("glute bridge proper form tutorial") },
      { id: "w1e5", name: "Plank", sets: "3 × 20-40 sec",
        home: "Forearm plank", gym: "Forearm plank",
        desc: "Forearms down, body in one straight line from head to heels. Brace your abs like you're about to be poked.",
        safety: "The moment your hips sag or pike, the set is over. Stop there.",
        video: ytLink("forearm plank proper form common mistakes") }
    ]
  },
  {
    id: "w2", name: "Day 2 — The Iron Tower (Strength II)", icon: "🗼",
    blurb: "Hinge, press and pull. The posterior chain pays the rent.",
    exercises: [
      { id: "w2e1", name: "Romanian Deadlift / Hip Hinge", sets: "3 × 10-12",
        home: "Bodyweight good morning (hands behind head)", gym: "Dumbbell Romanian deadlift",
        desc: "Soft knees, push hips straight back, chest proud, until you feel the hamstrings stretch. Squeeze glutes to stand tall.",
        safety: "This is a hip movement, not a back bend. Back stays flat the whole time.",
        video: ytLink("dumbbell romanian deadlift proper form beginner") },
      { id: "w2e2", name: "Overhead Press", sets: "3 × 8-12",
        home: "Pike push-up (hips high, head towards floor)", gym: "Seated dumbbell shoulder press",
        desc: "Press the weight straight overhead until arms lock out, lower with control to shoulder height.",
        safety: "Don't lean back to cheat the rep — brace your core, ribs down.",
        video: ytLink("seated dumbbell shoulder press form") },
      { id: "w2e3", name: "Pull / Lat Work", sets: "3 × 10-12",
        home: "Superman hold with arm pulls (floor)", gym: "Lat pulldown machine",
        desc: "Gym: pull the bar to your upper chest, elbows down and back. Home: lie face down, arms extended, lift chest and 'pull' elbows to ribs.",
        safety: "Pulldown goes in front of your head, never behind the neck.",
        video: ytLink("lat pulldown proper form beginner") },
      { id: "w2e4", name: "Reverse Lunge", sets: "3 × 8-10 each leg",
        home: "Bodyweight reverse lunge (hold a wall if wobbly)", gym: "Dumbbell reverse lunge",
        desc: "Step back, drop the back knee towards the floor, front shin vertical. Push through the front heel to stand.",
        safety: "Reverse lunges are kinder to knees than forward ones — that's why they're here.",
        video: ytLink("reverse lunge proper form tutorial") },
      { id: "w2e5", name: "Dead Bug", sets: "3 × 8 each side",
        home: "Dead bug", gym: "Dead bug",
        desc: "On your back, arms up, knees at 90°. Lower opposite arm and leg slowly while your lower back stays glued to the floor.",
        safety: "If your lower back arches off the floor, shrink the range of motion.",
        video: ytLink("dead bug exercise proper form") }
    ]
  },
  {
    id: "w3", name: "Day 3 — The Sanctuary (Yoga & Recovery)", icon: "🧘",
    blurb: "Recovery floor. Mobility now means fewer injuries later. Even Carl stretches.",
    exercises: [
      { id: "w3e1", name: "Beginner Yoga Flow", sets: "20-30 min",
        home: "Follow-along video (Yoga With Adriene is ideal)", gym: "Mat area if it has one",
        desc: "A gentle full-body flow: breathing, cat-cow, downward dog, low lunges, warrior poses, child's pose. Follow the video, don't freestyle.",
        safety: "Nothing should hurt. Sensation yes, pain no. Bend your knees as much as you need in every pose.",
        video: ytLink("yoga with adriene 20 minute beginner yoga full body") },
      { id: "w3e2", name: "Cat-Cow + Hip Openers", sets: "5 min",
        home: "Floor work", gym: "Mat area",
        desc: "On all fours, alternate arching and rounding the spine with your breath, then sink into a low lunge each side for the hip flexors.",
        safety: "Move with the breath, slowly. This is not a race.",
        video: ytLink("cat cow stretch hip flexor stretch beginner") },
      { id: "w3e3", name: "Brisk Walk", sets: "20-30 min",
        home: "Outside. Yes, outside.", gym: "Treadmill, slight incline",
        desc: "A pace where you can talk but couldn't comfortably sing. Cheap, effective, and the single most underrated fat-loss tool in the dungeon.",
        safety: "Comfortable shoes. That's it. That's the safety brief.",
        video: ytLink("brisk walking for weight loss benefits") }
    ]
  }
];

// ============================================================
// LEVEL TITLES + ACHIEVEMENTS (System voice: snarky but supportive)
// ============================================================
const LEVEL_TITLES = [
  "Fresh Meat", "Crawler", "Vegetable Slayer", "Stair Master", "Protein Goblin",
  "Floor Boss Botherer", "Iron-Willed Crawler", "The Undieting", "Legend of the Larder", "Apex Crawler"
];

const ACHIEVEMENTS = [
  { id: "charSheet", icon: "📜", name: "Character Created",
    desc: "You told the System your real weight. Bold. Honest. Slightly reckless.",
    reward: "A calorie target and the crushing weight of accountability." },
  { id: "firstMeal", icon: "🍳", name: "First Rations",
    desc: "You logged a meal instead of pretending it didn't happen. The fridge light was not a witness this time.",
    reward: "10 XP and a fleeting sense of control." },
  { id: "firstWorkout", icon: "⚔️", name: "The Gauntlet, Thrown",
    desc: "One full workout completed. Your muscles will file a formal complaint in approximately 36 hours.",
    reward: "25 XP. The complaint will be ignored." },
  { id: "firstYoga", icon: "🧘", name: "Namaste, Crawler",
    desc: "You did yoga on purpose, in your own home, where anyone could have seen you.",
    reward: "Hamstrings +1. Dignity unaffected (the System checked)." },
  { id: "firstWeighIn", icon: "⚖️", name: "The Scale Speaks",
    desc: "You stepped on the scale and wrote the number down. Most crawlers never make it past this room.",
    reward: "15 XP and a baseline. Baselines only go down from here. That's the whole point." },
  { id: "watchSync", icon: "⌚", name: "Voluntary Cyborg",
    desc: "You strapped a surveillance device to your wrist and taught it to snitch on you to the System. Every step. Every heartbeat. Excellent.",
    reward: "Your calories now count themselves. Mostly." },
  { id: "shoppingList", icon: "🛒", name: "Loot Run",
    desc: "First shopping list generated. Four supermarkets cross-referenced. The Bodega approves.",
    reward: "Approximate savings. Emphasis on approximate." },
  { id: "snackLogged", icon: "🍩", name: "Goddammit, Donut",
    desc: "You logged a snack. An HONEST snack. From the approved list. Somewhere, a talking cat is proud of you.",
    reward: "The snack. The snack was the reward." },
  { id: "streak7", icon: "🔥", name: "Seven-Day Crawl",
    desc: "Seven consecutive days of logging. The System was betting against you and has lost real money.",
    reward: "50 bonus XP, paid grudgingly." },
  { id: "workouts10", icon: "🏋️", name: "Ten Dungeons Deep",
    desc: "Ten workouts completed. This is officially a habit now. There is no way out but through.",
    reward: "The ability to open jars other people cannot." },
  { id: "meals50", icon: "🍽️", name: "Feeds the War Machine",
    desc: "Fifty meals logged. Your body is no longer a temple; it is a well-provisioned siege engine.",
    reward: "100 bonus XP and grudging respect." },
  { id: "fullWeek", icon: "🗓️", name: "Full Clear",
    desc: "All three workouts in a single week. The training floor has nothing left to teach y— no wait, it does. Come back Monday.",
    reward: "40 bonus XP." },
  { id: "lost7", icon: "🩸", name: "First Floor Cleared",
    desc: "Half a stone down (7 lbs). That's roughly the weight of a small, judgmental cat you are no longer carrying everywhere.",
    reward: "Belt notch -1." },
  { id: "lost14", icon: "🏆", name: "FLOOR BOSS DEFEATED: One Stone Down",
    desc: "Fourteen pounds, gone. The first boss is dead and you looted its corpse for confidence.",
    reward: "Clothes fit differently. People are starting to notice. Say nothing. Stay mysterious." },
  { id: "lost28", icon: "👑", name: "FLOOR BOSS DEFEATED: Two Stone Down",
    desc: "TWO STONE. The System has re-run the numbers three times. The numbers keep being real.",
    reward: "Original mission complete. The optional third floor awaits, if you want it." },
  { id: "lost42", icon: "🌟", name: "THE CRAWL IS COMPLETE: Three Stone Down",
    desc: "Three stone. Forty-two pounds. You didn't just clear the dungeon — you renovated it into a nicer body on the way out.",
    reward: "Everything. You get everything." },
  { id: "level5", icon: "⬆️", name: "Level 5: Protein Goblin",
    desc: "You have reached level 5 through the sheer accumulation of small, boring, correct decisions. The most overpowered build in the game.",
    reward: "A title. Wear it well." }
];
