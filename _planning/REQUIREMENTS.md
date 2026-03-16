# Coffee Personality Quiz — Requirements

## Personality → Coffee Pairings (4 results)

| Personality | Coffee | Tagline |
|------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" |

## Result Display
- **Single recommendation** — show only the top personality match
- Format: "You're a [Personality]! Your coffee: [Coffee]"

## Visual Style
- **Warm & Cozy** (Style 4)
- Earth tones, soft browns, coffee-shop vibes
- Serif headings (Lora), clean sans-serif body (DM Sans)
- Rounded cards, soft shadows
- Warm cream/brown color palette (#FFFBF5, #8B5A2B, #F5E6D3, #3E2723)

## Images
- Yes — one image per result (coffee photos for each personality's drink)
- Source from Unsplash or similar free stock

## Icons
- Yes — emoji or icon next to each answer option

## Quiz Questions (5 questions, lifestyle & preferences style)

### Q1: What's your ideal weekend morning?
- 🥾 Up at dawn for a sunrise hike → Bold Adventurer
- 😴 Sleep in until noon, no regrets → Night Owl
- 📖 Farmers market and a good book → Artisan Snob
- 🍫 Brunch with all the extras → Indulgent Treat

### Q2: You're picking a restaurant. What matters most?
- 🔥 Somewhere with bold, intense flavors → Bold Adventurer
- 🌙 Anywhere that's open late → Night Owl
- 💎 A hidden gem with a great story behind it → Artisan Snob
- 🍰 The place with the best dessert menu → Indulgent Treat

### Q3: What's your travel style?
- 🎒 Backpacking through somewhere I've never been → Bold Adventurer
- ✈️ Red-eye flights, I'll sleep on the plane → Night Owl
- 🗺️ Curated itinerary of local favorites → Artisan Snob
- 🏖️ All-inclusive resort, full relaxation → Indulgent Treat

### Q4: It's Friday night. You're most likely...
- ⚡ Trying a new activity or adventure → Bold Adventurer
- 🦇 Just getting started at midnight → Night Owl
- 🎨 At a vinyl listening party or art show → Artisan Snob
- 🍿 Movie marathon with the best snacks → Indulgent Treat

### Q5: Pick a superpower:
- 💪 Super strength → Bold Adventurer
- 👁️ Night vision → Night Owl
- 🧠 Photographic memory → Artisan Snob
- ✨ Ability to make anything taste amazing → Indulgent Treat

## Logic
- Each answer maps to one personality
- Tally answers across all 5 questions
- Display the personality with the most matches
- If tie: pick the first one matched

## Tech
- Next.js (JavaScript)
- Single-page quiz experience
- Mobile responsive
