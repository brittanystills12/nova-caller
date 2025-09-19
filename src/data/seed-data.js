module.exports = {
  users: [
    {
      id: "u-amelia",
      name: "Amelia Chen",
      username: "amelia.eats",
      email: "amelia@example.com",
      location: "New York, USA",
      favoriteCuisines: ["Japanese", "Korean", "Seafood"],
      pricePreference: "premium",
      bio: "Food photographer who documents luxury tasting menus and late-night ramen joints.",
      following: ["u-leo", "u-priya"],
      createdAt: "2024-05-02T16:30:00.000Z"
    },
    {
      id: "u-leo",
      name: "Leo Martinez",
      username: "leo.travels",
      email: "leo@example.com",
      location: "Mexico City, Mexico",
      favoriteCuisines: ["Mexican", "Street Food", "Fusion"],
      pricePreference: "casual",
      bio: "Street food connoisseur uncovering the world's best taquerias and night markets.",
      following: ["u-amelia"],
      createdAt: "2024-04-18T11:12:00.000Z"
    },
    {
      id: "u-priya",
      name: "Priya Singh",
      username: "priya.plants",
      email: "priya@example.com",
      location: "London, UK",
      favoriteCuisines: ["Indian", "Plant-Based", "Mediterranean"],
      pricePreference: "midrange",
      bio: "Plant-based chef sharing sustainable dining guides across major cities.",
      following: ["u-amelia", "u-samir"],
      createdAt: "2024-06-10T08:50:00.000Z"
    },
    {
      id: "u-samir",
      name: "Samir Haddad",
      username: "samir.global",
      email: "samir@example.com",
      location: "Dubai, UAE",
      favoriteCuisines: ["Middle Eastern", "Fine Dining", "Mediterranean"],
      pricePreference: "premium",
      bio: "Hospitality consultant reviewing Michelin tasting menus and local comfort foods.",
      following: ["u-amelia", "u-leo"],
      createdAt: "2024-03-21T09:10:00.000Z"
    },
    {
      id: "u-zoe",
      name: "Zoé Laurent",
      username: "zoe.laurent",
      email: "zoe@example.com",
      location: "Paris, France",
      favoriteCuisines: ["French", "Pastry", "Wine Bar"],
      pricePreference: "midrange",
      bio: "Sommelier curating wine bar crawls with perfect cheese pairings.",
      following: ["u-amelia", "u-priya"],
      createdAt: "2024-01-15T18:05:00.000Z"
    }
  ],
  restaurants: [
    {
      id: "r-sushi-atelier",
      name: "Sushi Atelier",
      cuisineType: "Japanese",
      city: "New York",
      country: "USA",
      priceTier: "premium",
      averageSpend: 110,
      imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      tags: ["Omakase", "Seafood"],
      description: "Intimate omakase counter spotlighting seasonal Atlantic seafood.",
      createdAt: "2023-11-01T10:00:00.000Z"
    },
    {
      id: "r-midnight-market",
      name: "Midnight Market",
      cuisineType: "Street Food",
      city: "New York",
      country: "USA",
      priceTier: "casual",
      averageSpend: 25,
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      tags: ["Late Night", "Global"],
      description: "Rotating stalls inspired by Bangkok, Mexico City, and Seoul night markets.",
      createdAt: "2024-02-15T15:45:00.000Z"
    },
    {
      id: "r-verdant-table",
      name: "Verdant Table",
      cuisineType: "Plant-Based",
      city: "London",
      country: "UK",
      priceTier: "midrange",
      averageSpend: 45,
      imageUrl: "https://images.unsplash.com/photo-1529042410759-befb1204b468",
      tags: ["Seasonal", "Local"],
      description: "Farm-to-table restaurant with a vibrant rotating vegetable tasting menu.",
      createdAt: "2023-12-20T12:00:00.000Z"
    },
    {
      id: "r-casa-abierta",
      name: "Casa Abierta",
      cuisineType: "Mexican",
      city: "Mexico City",
      country: "Mexico",
      priceTier: "midrange",
      averageSpend: 38,
      imageUrl: "https://images.unsplash.com/photo-1608033227063-520eca3f42a5",
      tags: ["Modern", "Tasting Menu"],
      description: "Contemporary Mexican tasting menu with seasonal mezcal pairings.",
      createdAt: "2024-03-08T20:30:00.000Z"
    },
    {
      id: "r-spice-route",
      name: "Spice Route Club",
      cuisineType: "Indian",
      city: "London",
      country: "UK",
      priceTier: "premium",
      averageSpend: 95,
      imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      tags: ["Fine Dining", "Chef's Table"],
      description: "Progressive Indian restaurant blending regional classics with British produce.",
      createdAt: "2024-01-12T19:15:00.000Z"
    },
    {
      id: "r-marais-wine",
      name: "Marais Wine Atelier",
      cuisineType: "Wine Bar",
      city: "Paris",
      country: "France",
      priceTier: "midrange",
      averageSpend: 55,
      imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      tags: ["Wine", "Small Plates"],
      description: "Natural wine bar with biodynamic pours and shareable plates.",
      createdAt: "2024-04-01T21:20:00.000Z"
    },
    {
      id: "r-garden-maze",
      name: "Garden Maze",
      cuisineType: "Mediterranean",
      city: "Dubai",
      country: "UAE",
      priceTier: "premium",
      averageSpend: 120,
      imageUrl: "https://images.unsplash.com/photo-1447078806655-40579c2520d6",
      tags: ["Rooftop", "Sharing Plates"],
      description: "Skyline rooftop with Levant-inspired tasting menus and mocktail pairings.",
      createdAt: "2024-05-05T17:00:00.000Z"
    },
    {
      id: "r-brooklyn-bakehouse",
      name: "Brooklyn Bakehouse",
      cuisineType: "Pastry",
      city: "New York",
      country: "USA",
      priceTier: "casual",
      averageSpend: 18,
      imageUrl: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
      tags: ["Coffee", "Bakery"],
      description: "Morning bakery with laminated pastries and single-origin coffee flights.",
      createdAt: "2024-02-28T07:30:00.000Z"
    }
  ],
  groups: [
    {
      id: "g-tastebuds-nyc",
      name: "TasteBuds NYC",
      description: "Exploring innovative dining across Manhattan and Brooklyn.",
      city: "New York",
      country: "USA",
      creatorId: "u-amelia",
      memberIds: ["u-amelia", "u-leo", "u-zoe"],
      createdAt: "2024-06-01T14:00:00.000Z"
    },
    {
      id: "g-global-gourmands",
      name: "Global Gourmands",
      description: "Keeping tabs on standout tasting menus worldwide.",
      city: "London",
      country: "UK",
      creatorId: "u-priya",
      memberIds: ["u-priya", "u-samir", "u-amelia"],
      createdAt: "2024-06-20T09:00:00.000Z"
    }
  ],
  rankings: [
    {
      id: "rank-001",
      groupId: "g-tastebuds-nyc",
      userId: "u-amelia",
      restaurantId: "r-sushi-atelier",
      cuisineScore: 5,
      priceScore: 4,
      locationScore: 5,
      comment: "Seasonal fish and a stellar sake list. Worth the splurge!",
      visitDate: "2024-06-05",
      createdAt: "2024-06-06T12:00:00.000Z"
    },
    {
      id: "rank-002",
      groupId: "g-tastebuds-nyc",
      userId: "u-leo",
      restaurantId: "r-midnight-market",
      cuisineScore: 4,
      priceScore: 5,
      locationScore: 4,
      comment: "Perfect night market energy with bites from everywhere.",
      visitDate: "2024-06-03",
      createdAt: "2024-06-04T18:15:00.000Z"
    },
    {
      id: "rank-003",
      groupId: "g-tastebuds-nyc",
      userId: "u-zoe",
      restaurantId: "r-brooklyn-bakehouse",
      cuisineScore: 5,
      priceScore: 4,
      locationScore: 3,
      comment: "Morning croissants are unreal, but seating is limited.",
      visitDate: "2024-06-02",
      createdAt: "2024-06-02T10:25:00.000Z"
    },
    {
      id: "rank-004",
      groupId: "g-global-gourmands",
      userId: "u-priya",
      restaurantId: "r-verdant-table",
      cuisineScore: 5,
      priceScore: 4,
      locationScore: 4,
      comment: "Inventive vegetable tasting menu with gorgeous plating.",
      visitDate: "2024-06-14",
      createdAt: "2024-06-15T11:40:00.000Z"
    },
    {
      id: "rank-005",
      groupId: "g-global-gourmands",
      userId: "u-samir",
      restaurantId: "r-garden-maze",
      cuisineScore: 4,
      priceScore: 3,
      locationScore: 5,
      comment: "Views for days and mezze that feels both refined and soulful.",
      visitDate: "2024-06-12",
      createdAt: "2024-06-12T21:00:00.000Z"
    },
    {
      id: "rank-006",
      groupId: "g-global-gourmands",
      userId: "u-amelia",
      restaurantId: "r-spice-route",
      cuisineScore: 5,
      priceScore: 3,
      locationScore: 4,
      comment: "Elevated spices and pacing made for a memorable chef's table.",
      visitDate: "2024-06-10",
      createdAt: "2024-06-10T22:00:00.000Z"
    }
  ]
};
