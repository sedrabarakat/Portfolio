export default {
  slug: "bazaar",
  name: "Bazaar",
  initials: "Bz",
  logo: "assets/images/apps/bazaar/logo.jpg",
  category: "Car Marketplace",
  year:'2024-2025',
  gradient: ["#13b9fd", "#0553b1"],
  short: "An online car marketplace connecting buyers and sellers through vehicle listings, detailed specifications, and direct communication.",
  summary: "An online car marketplace connecting sellers with potential buyers. Sellers publish vehicle listings with detailed specifications, descriptions, and photos, while buyers browse available cars, explore listing details, and contact sellers directly.",
  role: {
    title: "Flutter Developer",
    bullets: [
      "Implemented buyer and seller account workflows.",
      "Built vehicle listing creation and management, including specifications and image uploads.",
      "Developed car browsing and detailed listing views.",
      "Integrated direct communication between buyers and sellers."
    ]
  },
  stack: ["Flutter", "Dart", "Clean Architecture", "BLoC", "Firebase", "RESTful APIs", "Hive", "Image Upload", "Push Notifications"],
  availability: "App Store and Google Play",
  stores: [
    {
      label: "App Store",
      url: "https://apps.apple.com/tn/app/bazaar-963/id6747673830"
    },
    {
      label: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.bwire.bazaar"
    }
  ],
  features: [
    {
      title: "Welcome and onboarding",
      description: "A start screen, then a choice between a seller account, a normal account or just exploring the app.",
      screenshots: [
        "assets/images/apps/bazaar/welcome-and-onboarding-1.jpg",
        "assets/images/apps/bazaar/welcome-and-onboarding-2.jpg"
      ]
    },
    {
      title: "Create an account",
      description: "Quick sign-up with phone number, password confirmation and terms acceptance.",
      screenshots: ["assets/images/apps/bazaar/create-an-account-1.jpg"]
    },
    {
      title: "Sign in",
      description: "Phone-and-password login, with Google and Facebook as faster options.",
      screenshots: ["assets/images/apps/bazaar/sign-in-1.jpg"]
    },
    {
      title: "Home",
      description: "A promo banner, car categories and the latest vehicles, with search by name.",
      screenshots: ["assets/images/apps/bazaar/home-1.jpg"]
    },
    {
      title: "Vehicles list",
      description: "Browse every listing with its price, mileage and year, and search by name.",
      screenshots: ["assets/images/apps/bazaar/vehicles-list-1.jpg"]
    },
    {
      title: "Filters",
      description: "Narrow results by brand, category, year range and price, in dollars or Syrian currency.",
      screenshots: ["assets/images/apps/bazaar/filters-1.jpg"]
    },
    {
      title: "Car details",
      description: "Price in dollars and local currency, location, seller contact, engine, fuel, transmission, mileage and extra features at a glance.",
      screenshots: ["assets/images/apps/bazaar/car-details-1.jpg"]
    },
    {
      title: "Seller dashboard",
      description: "Sellers see their cars and switch between available and not available listings.",
      screenshots: ["assets/images/apps/bazaar/seller-dashboard-1.jpg"]
    },
    {
      title: "Add a car",
      description: "A guided form: upload a photo, then pick category, make, city, transmission and fuel type.",
      screenshots: ["assets/images/apps/bazaar/add-a-car-1.jpg"]
    }
  ]
};
