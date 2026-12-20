/* ==========================================================================
   Savage Horizon Adventures Limited - site data
   Edit this file to change company details, destinations, hotels and prices.
   ALL PRICES BELOW ARE SAMPLE FIGURES (USD). Replace them with your real
   park fees, hotel contract rates and vehicle costs before going live.
   ========================================================================== */
var SH = {
  company: {
    name: "Savage Horizon Adventures Limited",
    short: "Savage Horizon",
    tagline: "Beyond Every Horizon",
    email: "bookings@example.com",          // TODO: replace
    phone: "+254 700 000 000",              // TODO: replace
    whatsapp: "254700000000",               // TODO: replace (country code + number, no + or spaces)
    address: "Nairobi, Kenya",              // TODO: replace
    hours: "Monday to Saturday, 8:00 to 18:00 (East Africa Time)",
    licence: ""                             // TODO: add your tour operator licence number; it appears in the footer when set
  },

  currency: { kesPerUsd: 129 },              // indicative exchange rate, update when needed

  // Where trips can start. Each point is where the vehicle collects the guests.
  starts: [
    { id: "nairobi", name: "Nairobi", country: "KE", lat: -1.2864, lng: 36.8172 },
    { id: "mombasa", name: "Mombasa", country: "KE", lat: -4.0435, lng: 39.6682 },
    { id: "arusha", name: "Arusha", country: "TZ", lat: -3.3869, lng: 36.683 }
  ],

  residency: [
    { id: "nonresident", label: "Non-resident (visiting from abroad)" },
    { id: "resident", label: "East Africa resident" },
    { id: "citizen", label: "East African citizen" }
  ],

  // Vehicle and driver-guide costs. One vehicle seats up to `seats` guests.
  transport: { seats: 6, perKm: 0.55, perDay: 95 },

  // Hotel rates are per room per night, two sharing, full board unless a note says otherwise.
  // Multiplier applied to hotel rates in the busy months.
  season: { highMonths: [6, 7, 8, 9, 11, 0], highMultiplier: 1.25 }, // Jul-Oct, Dec, Jan (0 = January)

  extras: [
    { id: "transfer", name: "Airport pick-up and drop-off", price: 45, unit: "flat", only: null, note: "Jomo Kenyatta, Kilimanjaro or Moi airport" },
    { id: "insurance", name: "Travel and medical insurance", price: 20, unit: "person", only: null, note: "Per person, whole trip" },
    { id: "bushdinner", name: "Bush dinner under the stars", price: 65, unit: "person", only: ["masai-mara", "amboseli", "samburu", "tsavo-west", "tsavo-east", "serengeti", "tarangire"], note: "Once per trip" },
    { id: "balloon", name: "Hot-air balloon flight with champagne breakfast", price: 480, unit: "person", only: ["masai-mara", "serengeti"], note: "Dawn flight, about an hour in the air" },
    { id: "maasai", name: "Maasai cultural visit", price: 25, unit: "person", only: ["masai-mara", "amboseli", "ngorongoro"], note: "Hosted by the community" },
    { id: "giraffe", name: "Giraffe Centre and elephant orphanage visits", price: 35, unit: "person", only: ["nairobi-np"], note: "Both stops on one day" },
    { id: "cycling", name: "Hell's Gate cycling and gorge walk", price: 30, unit: "person", only: ["naivasha-hells-gate"], note: "Bikes and guide included" },
    { id: "boat", name: "Lake boat ride", price: 28, unit: "person", only: ["naivasha-hells-gate", "lake-nakuru"], note: "About an hour on the water" },
    { id: "snorkel", name: "Reef snorkelling trip", price: 55, unit: "person", only: ["diani-beach"], note: "Boat, gear and guide" }
  ],

  destinations: [
    {
      id: "masai-mara", name: "Masai Mara", full: "Masai Mara National Reserve", country: "KE", type: "safari",
      lat: -1.4083, lng: 35.2605, gate: "Sekenani Gate",
      blurb: "Open grassland that holds some of the best big cat viewing in Africa and, from about July to October, the wildebeest river crossings.",
      highlights: ["Lion, leopard and cheetah sightings", "Wildebeest and zebra migration (about July to October)", "Mara River crossings", "Maasai community visits"],
      bestTime: "July to October for the migration. January to March and November to December are quieter and often cheaper.",
      nights: { min: 2, max: 6, def: 3 },
      fee: { nonresident: 200, resident: 15, citizen: 8 }, service: 0,
      art: { motif: "savanna", sky: ["#6E2A14", "#F6B731"], animals: ["giraffe", "zebra", "elephant"] },
      hotels: [
        { id: "mara-river-camp", name: "Mara River Camp", tier: "Budget camp", rate: 120, note: "Tented camp, shared lounge and bush dining" },
        { id: "mara-acacia", name: "Mara Acacia Lodge", tier: "Mid-range lodge", rate: 260, note: "Private verandas, pool and guided walks" },
        { id: "mara-sunrise", name: "Sunrise Mara Retreat", tier: "Luxury camp", rate: 620, note: "Large tents on the plains, private game drive vehicle" }
      ]
    },
    {
      id: "amboseli", name: "Amboseli", full: "Amboseli National Park", country: "KE", type: "safari",
      lat: -2.6506, lng: 37.252, gate: "Meshanani Gate",
      blurb: "Big elephant herds walking across the plains with Mount Kilimanjaro rising behind them.",
      highlights: ["Large elephant herds", "Views of Kilimanjaro on clear mornings", "Swamps and birdlife", "Observation Hill for a wide view"],
      bestTime: "June to October and January to February. Kilimanjaro is clearest early in the morning.",
      nights: { min: 2, max: 5, def: 2 },
      fee: { nonresident: 90, resident: 12, citizen: 6 }, service: 0,
      art: { motif: "amboseli", sky: ["#0E3B2E", "#F6B731"], animals: ["elephant", "elephant"] },
      hotels: [
        { id: "amboseli-camp", name: "Ol Tukai Budget Camp", tier: "Budget camp", rate: 110, note: "Simple tents, hot showers" },
        { id: "amboseli-lodge", name: "Kilimanjaro View Lodge", tier: "Mid-range lodge", rate: 240, note: "Rooms facing the mountain" },
        { id: "amboseli-lux", name: "Tembo Plains Camp", tier: "Luxury camp", rate: 540, note: "Private plunge pools and sundowners" }
      ]
    },
    {
      id: "tsavo-east", name: "Tsavo East", full: "Tsavo East National Park", country: "KE", type: "safari",
      lat: -3.3961, lng: 38.5561, gate: "Voi Gate",
      blurb: "Kenya's largest park: red-dusted elephants, the Galana River and wide, dry bush where you can drive for hours and see few other vehicles.",
      highlights: ["Red elephants", "Galana River and Lugard Falls", "Mudanda Rock waterhole", "Quiet roads and big skies"],
      bestTime: "June to October and January to February, when animals gather near water.",
      nights: { min: 2, max: 5, def: 2 },
      fee: { nonresident: 52, resident: 10, citizen: 5 }, service: 0,
      art: { motif: "savanna", sky: ["#8E3A1C", "#F6B731"], animals: ["elephant", "zebra"] },
      hotels: [
        { id: "tsavoe-camp", name: "Voi Bush Camp", tier: "Budget camp", rate: 100, note: "Tents with bathrooms, family-run" },
        { id: "tsavoe-lodge", name: "Galana River Lodge", tier: "Mid-range lodge", rate: 210, note: "River views and a waterhole hide" },
        { id: "tsavoe-lux", name: "Red Earth Safari Camp", tier: "Luxury camp", rate: 460, note: "Spacious tents, private guide on request" }
      ]
    },
    {
      id: "tsavo-west", name: "Tsavo West", full: "Tsavo West National Park", country: "KE", type: "safari",
      lat: -2.6914, lng: 38.1672, gate: "Mtito Andei Gate",
      blurb: "Rugged landscapes of lava flows, springs and hills, with rhino in a protected sanctuary.",
      highlights: ["Mzima Springs and hippo pools", "Shetani lava flow", "Ngulia Rhino Sanctuary", "Chyulu Hills views"],
      bestTime: "June to October and January to February.",
      nights: { min: 2, max: 4, def: 2 },
      fee: { nonresident: 52, resident: 10, citizen: 5 }, service: 0,
      art: { motif: "savanna", sky: ["#0E3B2E", "#E8651A"], animals: ["giraffe"] },
      hotels: [
        { id: "tsavow-camp", name: "Kilaguni Budget Camp", tier: "Budget camp", rate: 105, note: "Tented camp near the springs" },
        { id: "tsavow-lodge", name: "Lava Hills Lodge", tier: "Mid-range lodge", rate: 225, note: "Stone cottages overlooking a waterhole" },
        { id: "tsavow-lux", name: "Chyulu Edge Retreat", tier: "Luxury camp", rate: 480, note: "Cliff-top suites with private decks" }
      ]
    },
    {
      id: "nairobi-np", name: "Nairobi National Park", full: "Nairobi National Park", country: "KE", type: "safari",
      lat: -1.3568, lng: 36.8263, gate: "Main Gate",
      blurb: "Lions, giraffe and rhino with the city skyline in the distance. A good first or last stop on any trip.",
      highlights: ["Black rhino sightings", "Giraffe Centre and elephant orphanage nearby", "Lion, buffalo and plains game", "Easy half-day or full-day visit"],
      bestTime: "All year. The dry months of June to October and January to February are best for animals near water.",
      nights: { min: 1, max: 3, def: 1 },
      fee: { nonresident: 43, resident: 10, citizen: 5 }, service: 0,
      art: { motif: "city", sky: ["#0E3B2E", "#F6B731"], animals: ["giraffe"] },
      hotels: [
        { id: "nbo-budget", name: "Langata Guest House", tier: "Budget hotel", rate: 85, note: "Bed and breakfast" },
        { id: "nbo-mid", name: "Karen Garden Hotel", tier: "Mid-range hotel", rate: 190, note: "Gardens and a pool, near the park" },
        { id: "nbo-lux", name: "Riverside Manor", tier: "Luxury hotel", rate: 380, note: "Boutique suites with a spa" }
      ]
    },
    {
      id: "lake-nakuru", name: "Lake Nakuru", full: "Lake Nakuru National Park", country: "KE", type: "lake",
      lat: -0.364, lng: 36.087, gate: "Main Gate",
      blurb: "A soda lake ringed by woodland and cliffs, known for rhino, Rothschild's giraffe and, when water levels allow, flocks of flamingos.",
      highlights: ["White and black rhino", "Rothschild's giraffe", "Birdlife including flamingos at times", "Baboon Cliff viewpoint"],
      bestTime: "All year. Bird numbers vary with water levels.",
      nights: { min: 1, max: 3, def: 1 },
      fee: { nonresident: 60, resident: 10, citizen: 5 }, service: 0,
      art: { motif: "lake", sky: ["#6E2A14", "#F6B731"], animals: [] },
      hotels: [
        { id: "nakuru-camp", name: "Flamingo Hill Camp", tier: "Budget camp", rate: 100, note: "Tented camp near the gate" },
        { id: "nakuru-lodge", name: "Lakeview Safari Lodge", tier: "Mid-range lodge", rate: 220, note: "Lake views from the rooms" },
        { id: "nakuru-lux", name: "Rhino Ridge Lodge", tier: "Luxury lodge", rate: 420, note: "Cliff-top suites with a pool" }
      ]
    },
    {
      id: "naivasha-hells-gate", name: "Lake Naivasha and Hell's Gate", full: "Lake Naivasha and Hell's Gate National Park", country: "KE", type: "lake",
      lat: -0.7172, lng: 36.431, gate: "Naivasha",
      blurb: "A freshwater lake with hippos and birds, next to a gorge you can cycle or walk through among zebra and giraffe.",
      highlights: ["Boat rides among hippos and fish eagles", "Cycling inside Hell's Gate", "Gorge walk", "Crescent Island walking safari"],
      bestTime: "All year. Mornings are cooler for cycling.",
      nights: { min: 1, max: 3, def: 1 },
      fee: { nonresident: 26, resident: 8, citizen: 4 }, service: 0,
      art: { motif: "lake", sky: ["#0E3B2E", "#E8651A"], animals: ["zebra"] },
      hotels: [
        { id: "naiv-camp", name: "Eburru Lakeside Camp", tier: "Budget camp", rate: 90, note: "Camping and basic cottages" },
        { id: "naiv-lodge", name: "Fish Eagle Lodge", tier: "Mid-range lodge", rate: 200, note: "Gardens running to the lake" },
        { id: "naiv-lux", name: "Papyrus Estate", tier: "Luxury lodge", rate: 410, note: "Private cottages and a spa" }
      ]
    },
    {
      id: "aberdare", name: "Aberdare", full: "Aberdare National Park", country: "KE", type: "safari",
      lat: -0.382, lng: 36.912, gate: "Mweiga",
      blurb: "Misty moorland and forest with waterfalls, and treehouse-style lodges where animals come to waterholes at night.",
      highlights: ["Night-time waterhole viewing", "Karuru and Gura waterfalls", "Forest and moorland scenery", "Bongo, elephant and buffalo"],
      bestTime: "January to March and June to October, when roads are drier.",
      nights: { min: 1, max: 3, def: 1 },
      fee: { nonresident: 52, resident: 10, citizen: 5 }, service: 0,
      art: { motif: "forest", sky: ["#071E17", "#E8651A"], animals: [] },
      hotels: [
        { id: "aber-budget", name: "Mweiga Forest Cottages", tier: "Budget cottages", rate: 95, note: "Self-contained cottages" },
        { id: "aber-mid", name: "Ark Waterhole Lodge", tier: "Mid-range lodge", rate: 260, note: "Viewing deck above a waterhole" },
        { id: "aber-lux", name: "Mist Valley Lodge", tier: "Luxury lodge", rate: 520, note: "Private rooms and guided forest walks" }
      ]
    },
    {
      id: "samburu", name: "Samburu", full: "Samburu National Reserve", country: "KE", type: "safari",
      lat: 0.61, lng: 37.53, gate: "Archer's Post Gate",
      blurb: "Dry northern country along the Ewaso Nyiro river, home to species you will not see in the south: Grevy's zebra, reticulated giraffe, gerenuk and Somali ostrich.",
      highlights: ["Grevy's zebra and reticulated giraffe", "Gerenuk and beisa oryx", "Leopard along the river", "Samburu cultural visits"],
      bestTime: "June to October and January to March.",
      nights: { min: 2, max: 4, def: 2 },
      fee: { nonresident: 70, resident: 12, citizen: 6 }, service: 0,
      art: { motif: "savanna", sky: ["#A8421B", "#F6B731"], animals: ["giraffe", "giraffe"] },
      hotels: [
        { id: "samb-camp", name: "Ewaso Riverside Camp", tier: "Budget camp", rate: 120, note: "Tents on the river bank" },
        { id: "samb-lodge", name: "Samburu Sunset Lodge", tier: "Mid-range lodge", rate: 270, note: "Pool and river-facing rooms" },
        { id: "samb-lux", name: "Doum Palm Camp", tier: "Luxury camp", rate: 600, note: "Spacious tents, private guide on request" }
      ]
    },
    {
      id: "mount-kenya", name: "Mount Kenya", full: "Mount Kenya National Park", country: "KE", type: "mountain",
      lat: -0.1667, lng: 37.0167, gate: "Naro Moru",
      blurb: "Africa's second-highest mountain: jagged glaciated peaks, alpine moorland and forest. A rewarding trek for fit walkers.",
      highlights: ["Trekking to Point Lenana (4,985 m)", "Sirimon, Naro Moru or Chogoria routes", "Moorland, tarns and giant lobelias", "Sunrise from the summit ridge"],
      bestTime: "January to February and August to September, the driest months.",
      nights: { min: 3, max: 6, def: 4 },
      hotelNights: 1,
      fee: { nonresident: 52, resident: 8, citizen: 5 }, service: 150,
      mountainNote: "Trek days include guides, porters, cook, huts or camping and meals. One night at the base hotel before the climb.",
      art: { motif: "peak", peak: "kenya", sky: ["#0E3B2E", "#F6B731"], animals: [] },
      hotels: [
        { id: "mtk-budget", name: "Naro Moru River Lodge Hostel", tier: "Budget base", rate: 80, note: "Simple rooms, bed and breakfast" },
        { id: "mtk-mid", name: "Mountain View Country Lodge", tier: "Mid-range base", rate: 150, note: "Fireplaces and mountain views" },
        { id: "mtk-lux", name: "Equator Highlands Lodge", tier: "Luxury base", rate: 340, note: "Estate lodge with spa" }
      ]
    },
    {
      id: "kilimanjaro", name: "Mount Kilimanjaro", full: "Kilimanjaro National Park (Marangu route)", country: "TZ", type: "mountain",
      lat: -3.25, lng: 37.5167, gate: "Marangu Gate",
      blurb: "Africa's highest peak at 5,895 m. The Marangu route sleeps in huts and is the most direct way up. You cross into Tanzania to start.",
      highlights: ["Summit at Uhuru Peak (5,895 m)", "Rainforest, moorland, alpine desert and ice", "Mountain huts instead of tents", "Sunrise above the clouds"],
      bestTime: "January to March and June to October.",
      nights: { min: 5, max: 7, def: 6 },
      hotelNights: 1,
      fee: { nonresident: 150, resident: 35, citizen: 30 }, service: 140,
      mountainNote: "Trek days include park and hut fees, guides, porters and meals. One night at a hotel near the gate before the climb.",
      art: { motif: "peak", peak: "kili", sky: ["#6E2A14", "#F6B731"], animals: [] },
      hotels: [
        { id: "kili-budget", name: "Marangu Hostel", tier: "Budget base", rate: 70, note: "Bed and breakfast near the gate" },
        { id: "kili-mid", name: "Kibo View Hotel", tier: "Mid-range base", rate: 140, note: "Garden rooms and a pool" },
        { id: "kili-lux", name: "Moshi Highlands Lodge", tier: "Luxury base", rate: 300, note: "Coffee-estate lodge" }
      ]
    },
    {
      id: "diani-beach", name: "Diani Beach", full: "Diani Beach, Kenyan coast", country: "KE", type: "coast",
      lat: -4.3181, lng: 39.5743, gate: "Diani Beach Road",
      blurb: "White sand, warm water and coral reef. The usual way to finish a safari: a few days with nothing to do.",
      highlights: ["Long white-sand beach", "Reef snorkelling and dhow trips", "Colobus monkeys in the beach forest", "Seafood and Swahili cooking"],
      bestTime: "December to March and July to October. April to June is the long rainy season.",
      nights: { min: 2, max: 7, def: 3 },
      fee: { nonresident: 0, resident: 0, citizen: 0 }, service: 0,
      art: { motif: "coast", sky: ["#A8421B", "#F6B731"], animals: [] },
      hotels: [
        { id: "diani-budget", name: "Baobab Beach Cottages", tier: "Budget", rate: 90, note: "Bed and breakfast, a short walk to the sand" },
        { id: "diani-mid", name: "Palm Reef Resort", tier: "Mid-range resort", rate: 200, note: "Half board, beachfront pool" },
        { id: "diani-lux", name: "Dhow Point Resort", tier: "Luxury resort", rate: 450, note: "Half board, private beach villas" }
      ]
    },
    {
      id: "serengeti", name: "Serengeti", full: "Serengeti National Park (Tanzania)", country: "TZ", type: "safari",
      lat: -2.8167, lng: 35.0, gate: "Naabi Hill Gate",
      blurb: "Endless plains, large lion prides and the great migration moving through the year. Reached by a long road journey across the border.",
      highlights: ["Year-round big game", "Migration herds on the plains and in the north", "Kopje rock outcrops with lion and leopard", "Hot-air balloon flights"],
      bestTime: "June to October for the northern river crossings. January to March for calving in the south.",
      nights: { min: 3, max: 7, def: 4 },
      fee: { nonresident: 83, resident: 25, citizen: 20 }, service: 0,
      art: { motif: "savanna", sky: ["#071E17", "#E8651A"], animals: ["zebra", "elephant", "giraffe"] },
      hotels: [
        { id: "ser-camp", name: "Seronera Budget Camp", tier: "Budget camp", rate: 150, note: "Tents with shared facilities" },
        { id: "ser-lodge", name: "Plains Wanderer Lodge", tier: "Mid-range lodge", rate: 340, note: "Rooms over the plains" },
        { id: "ser-lux", name: "Migration Tented Camp", tier: "Luxury camp", rate: 800, note: "Moves with the herds" }
      ]
    },
    {
      id: "ngorongoro", name: "Ngorongoro Crater", full: "Ngorongoro Conservation Area (Tanzania)", country: "TZ", type: "safari",
      lat: -3.196, lng: 35.57, gate: "Crater rim",
      blurb: "A collapsed volcano whose floor holds a lake, grassland and a dense population of wildlife, including black rhino.",
      highlights: ["Descent into the crater floor", "Black rhino and big-maned lions", "Lake Magadi flamingos at times", "Maasai villages on the rim"],
      bestTime: "June to September for dry roads. The crater is good all year.",
      nights: { min: 1, max: 3, def: 1 },
      fee: { nonresident: 70, resident: 25, citizen: 20 }, service: 0, oncePerVehicle: 295,
      art: { motif: "crater", sky: ["#0E3B2E", "#F6B731"], animals: ["elephant"] },
      hotels: [
        { id: "ngoro-camp", name: "Rim Road Camp", tier: "Budget camp", rate: 130, note: "Public campsite style tents" },
        { id: "ngoro-lodge", name: "Crater View Lodge", tier: "Mid-range lodge", rate: 320, note: "Rooms on the rim" },
        { id: "ngoro-lux", name: "Caldera Edge Lodge", tier: "Luxury lodge", rate: 700, note: "Suites with crater views" }
      ]
    },
    {
      id: "tarangire", name: "Tarangire", full: "Tarangire National Park (Tanzania)", country: "TZ", type: "safari",
      lat: -3.845, lng: 36.05, gate: "Main Gate",
      blurb: "Giant baobab trees and one of the biggest elephant concentrations in Tanzania, especially in the dry season.",
      highlights: ["Large elephant herds", "Baobab-studded landscape", "Tree-climbing pythons and lions", "Birdlife along the river"],
      bestTime: "June to October, when animals gather at the river.",
      nights: { min: 1, max: 3, def: 1 },
      fee: { nonresident: 59, resident: 20, citizen: 15 }, service: 0,
      art: { motif: "savanna", sky: ["#8E3A1C", "#F6B731"], animals: ["elephant", "elephant", "giraffe"] },
      hotels: [
        { id: "tar-camp", name: "Baobab Camp", tier: "Budget camp", rate: 120, note: "Tents beside the park boundary" },
        { id: "tar-lodge", name: "Tarangire Ridge Lodge", tier: "Mid-range lodge", rate: 280, note: "Hill-top rooms and a pool" },
        { id: "tar-lux", name: "River Edge Safari Camp", tier: "Luxury camp", rate: 560, note: "Tents above the river" }
      ]
    }
  ],

  experiences: [
    { id: "safari", title: "Safaris and game drives", text: "Open-roof 4x4 drives with a driver-guide who knows the animals and the tracks. Early starts for cats, long middays at waterholes, and sunset back at camp.", dests: ["masai-mara", "amboseli", "tsavo-east", "samburu", "serengeti"] },
    { id: "treks", title: "Mountain treks and hikes", text: "From a one-day gorge walk to a six-day climb to the summit of Kilimanjaro. Guides, porters and meals are arranged, and we match the route to your fitness.", dests: ["kilimanjaro", "mount-kenya", "naivasha-hells-gate"] },
    { id: "day", title: "Day tours from Nairobi", text: "Short on time? Spend a day in Nairobi National Park, at the Giraffe Centre, or on the lake at Naivasha and be back in town for dinner.", dests: ["nairobi-np", "naivasha-hells-gate", "lake-nakuru"] },
    { id: "culture", title: "Cultural journeys", text: "Meet Maasai and Samburu hosts, share a meal and hear how people live alongside wildlife. Visits are arranged with community groups and paid directly to them.", dests: ["masai-mara", "samburu", "ngorongoro"] },
    { id: "coast", title: "Beach and coast", text: "Finish a safari on the Indian Ocean coast. Snorkel the reef, sail on a dhow, or do nothing at all.", dests: ["diani-beach"] },
    { id: "families", title: "Families, groups and celebrations", text: "Honeymoons, family holidays, reunions and company retreats. We plan rooms, pacing and activities around who is travelling.", dests: ["amboseli", "nairobi-np", "diani-beach"] }
  ]
};

if (typeof module !== "undefined") module.exports = SH;
