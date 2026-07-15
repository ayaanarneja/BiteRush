export const restaurants = [
  {
    id: 1,
    name: "Burger Lab & Craft Co.",
    rating: 4.8,
    deliveryTime: 20,
    category: "Burgers",
    priceIndicator: "$$",
    description: "Gourmet brioche smash burgers with house-secret truffle sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    featured: true,
    menu: [
      {
        id: 101,
        name: "Classic Smash Burger",
        description: "Angus beef patty, cheddar, secret sauce, pickles, toasted brioche bun.",
        price: 12.99,
        category: "Main Course",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 102,
        name: "Truffle Bacon Cheeseburger",
        description: "Double patty, smoked bacon, white cheddar, wild mushrooms, truffle aioli.",
        price: 15.49,
        category: "Main Course",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 103,
        name: "Loaded Cheese Fries",
        description: "Crispy skin-on fries drenched in warm cheddar sauce and crisp scallions.",
        price: 6.99,
        category: "Starters",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 104,
        name: "Fudge Hot Cookie & Ice Cream",
        description: "Freshly baked skillet chocolate chip cookie served with real vanilla bean gelato.",
        price: 7.99,
        category: "Desserts",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 105,
        name: "Craft Vanilla Shake",
        description: "Hand-spun organic cream milk shake topped with authentic Madagascar vanilla whipped cream.",
        price: 4.99,
        category: "Beverages",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: 2,
    name: "Napoli Woodfired Pizza",
    rating: 4.9,
    deliveryTime: 25,
    category: "Pizza",
    priceIndicator: "$$$",
    description: "Authentic Neapolitan standard sourdough crust baked inside 900°F brick oven.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    featured: true,
    menu: [
      {
        id: 201,
        name: "Margherita Extra D.O.C.",
        description: "San Marzano tomatoes, fresh buffalo mozzarella, fragrant wild basil, organic EVOO.",
        price: 16.99,
        category: "Main Course",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 202,
        name: "Hot Honey & Salami Diavola",
        description: "Spicy Calabrian salami, red pepper flakes, fresh mozzarella, topped with artisan spicy honey.",
        price: 18.99,
        category: "Main Course",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 203,
        name: "Garlic Butter Dough Balls",
        description: "Sourdough bites drenched in warm parsley garlic butter. Crispy and pillowy.",
        price: 7.49,
        category: "Starters",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 204,
        name: "Classic Tiramisu",
        description: "Mascarpone whipped cream, espresso-soaked ladyfinger cookies, dust of dark Dutch cocoa.",
        price: 8.99,
        category: "Desserts",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 205,
        name: "San Pellegrino Limonata",
        description: "Refreshing sparkling natural lemon water straight from real Sicilian lemons.",
        price: 3.49,
        category: "Beverages",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: 3,
    name: "The Curry House",
    rating: 4.7,
    deliveryTime: 30,
    category: "Indian",
    priceIndicator: "$$",
    description: "Signature classic tandoori recipes cooked with complex whole toasted spices.",
    image: "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?auto=format&fit=crop&w=800&q=80",
    featured: true,
    menu: [
      {
        id: 301,
        name: "Royal Butter Chicken",
        description: "Tandoori roasted chicken pieces simmered down in rich, velvety tomato butter cream sauce.",
        price: 17.99,
        category: "Main Course",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 302,
        name: "Aromatic Mutton Biryani",
        description: "Slow wood-dum cooked long-grain basmati layers with tender premium lamb chunks, rosewater essence.",
        price: 19.99,
        category: "Main Course",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 303,
        name: "Crispy Samosa Platter",
        description: "Four hand-folded golden fried pastries packed with spiced potatoes and local green peas.",
        price: 6.99,
        category: "Starters",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 304,
        name: "Gulab Jamun with Rabri",
        description: "Delicate reduced warm milk spheres soaked sweet saffron syrup, topped with thick cream rabri.",
        price: 6.49,
        category: "Desserts",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 305,
        name: "Mango Lassi",
        description: "Thick creamy Greek style yogurt blended smooth with absolute pure sweet Alphonso mango pulp.",
        price: 4.49,
        category: "Beverages",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: 4,
    name: "Golden Dragon Bistro",
    rating: 4.5,
    deliveryTime: 35,
    category: "Chinese",
    priceIndicator: "$$",
    description: "High-heat wok-tossed premium noodles and dynamic regional dim sum baskets.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
    featured: false,
    menu: [
      {
        id: 401,
        name: "Wok Hei Beef Lo Mein",
        description: "Flat wheat noodles tossed with tender flank steak, wild scallions, and signature dark soy sauce.",
        price: 14.99,
        category: "Main Course",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 402,
        name: "Crystal Shrimp Har Gow",
        description: "Five steamed hand-pinched translucent wheat wrappers filled completely with succulent juicy shrimp.",
        price: 8.99,
        category: "Starters",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 403,
        name: "Sesame Mochi Sweetballs",
        description: "Glutinous rice dough coated in roasted sesame seeds, filled with warm, sweet red bean paste.",
        price: 5.99,
        category: "Desserts",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 404,
        name: "Premium Jasmine Oolong Tea",
        description: "Steeped premium whole loose-leaf green tea with heavy aromatic hints of fresh jasmine flowers.",
        price: 3.99,
        category: "Beverages",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: 5,
    name: "The Daily Green Cafe",
    rating: 4.6,
    deliveryTime: 18,
    category: "Healthy",
    priceIndicator: "$$",
    description: "Power salad greens, clean plant-based macro bowls, and fresh cold-pressed super juices.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    featured: false,
    menu: [
      {
        id: 501,
        name: "Avocado Quinoa Power Bowl",
        description: "Fluffy tri-color quinoa, sliced hass avocado, raw heirloom kale, organic cherry tomatoes, tahini glaze.",
        price: 13.49,
        category: "Main Course",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 502,
        name: "Green Goddess Hummus Plate",
        description: "Smooth spinach-infused chickpeas, accompanied by cucumbers, raw carrots, and toasted pita wedges.",
        price: 7.99,
        category: "Starters",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 503,
        name: "Chia Coconut Dream Jam",
        description: "Cold layered chia seed pudding made with raw coconut milk, sweet organic strawberry puree crust.",
        price: 6.99,
        category: "Desserts",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 504,
        name: "Cold-Pressed Citrus Shield",
        description: "100% cold extracted combination juice of fresh orange, ginger root, whole lemon, turmeric powder.",
        price: 5.99,
        category: "Beverages",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=500&q=80"
      }
    ]
  },
  {
    id: 6,
    name: "Artisan Brew Roasters",
    rating: 4.9,
    deliveryTime: 15,
    category: "Coffee",
    priceIndicator: "$",
    description: "Premium single-origin craft cold brews and micro-lot espresso roasts.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    featured: false,
    menu: [
      {
        id: 601,
        name: "Nitro Honey Oat Latte",
        description: "Creamy cold-draft espresso combined with creamy oat milk and organic local honeycomb drizzle.",
        price: 5.49,
        category: "Beverages",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 602,
        name: "Warm Almond Butter Croissant",
        description: "Freshly flaked layers filled with sweet house-ground frangipane paste, toasted slivered almonds.",
        price: 4.99,
        category: "Starters",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=500&q=80"
      },
      {
        id: 603,
        name: "Double Chocolate Espresso Brownie",
        description: "Dense, chewy premium chocolate brownie laced with fresh-ground espresso powder and sea salt.",
        price: 4.49,
        category: "Desserts",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80"
      }
    ]
  }
];

export const categories = [
  { id: "Pizza", name: "Pizza", icon: "mdi-pizza" },
  { id: "Burgers", name: "Burgers", icon: "mdi-hamburger" },
  { id: "Indian", name: "Indian", icon: "mdi-curry" },
  { id: "Chinese", name: "Chinese", icon: "mdi-bowl-mix" },
  { id: "Desserts", name: "Desserts", icon: "mdi-cupcake" },
  { id: "Healthy", name: "Healthy", icon: "mdi-leaf" },
  { id: "Coffee", name: "Coffee", icon: "mdi-coffee" }
];