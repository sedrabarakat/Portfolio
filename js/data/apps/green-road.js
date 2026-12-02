export default {
  slug: "green-road",
  name: "Green Road",
  initials: "Gr",
  logo: "assets/images/apps/green-road/logo.png",
  category: "Electric Vehicle Charging",
  year:"2026",
  gradient: ["#22c55e", "#15803d"],
  short: "An EV services platform helping users discover charging stations, explore services, and manage installation requests.",
  summary: "A mobile platform helping electric vehicle owners locate nearby charging stations and access EV-related services, with an interactive map showing station details and navigation directions, a catalog of products and services, WhatsApp contact options, and charging station installation request tracking.",
  role: {
    title: "Software Engineer",
    bullets: [
      "Analyzed project requirements and translated business needs into technical specifications.",
      "Designed system workflows and UI/UX prototypes using Figma.",
      "Implemented interactive maps and charging station discovery features.",
      "Built service browsing, provider contact, and WhatsApp integration workflows.",
      "Developed installation request submission and status tracking features."
    ]
  },
  stack: ["Flutter", "Dart", "Clean Architecture", "BLoC", "Google Maps Platform", "RESTful APIs", "WhatsApp Integration", "Requirements Engineering", "System Analysis & Design", "Figma"],
  availability: "Google Play",
  stores: [
    {
      label: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.barakat.green_road"
    }
  ],
  features: [
    {
      title: "Sign in",
      description: "Log in with a Syrian phone number and password, with a link to create an account for new users.",
      screenshots: [
        "assets/images/apps/green-road/sign-in-1.jpg"
      ]
    },
    {
      title: "Create your account",
      description: "Sign up with a full name, phone number and password. The app asks for a number linked to an active WhatsApp account.",
      screenshots: [
        "assets/images/apps/green-road/create-your-account-1.jpg"
      ]
    },
    {
      title: "Station map",
      description: "A live map of EV charging stations, with quick actions to locate yourself, zoom, sign out or delete your account.",
      screenshots: [
        "assets/images/apps/green-road/station-map-1.jpg",
        "assets/images/apps/green-road/station-map-2.jpg"
      ]
    },
    {
      title: "Station details",
      description: "Tap a station to see its working hours, electricity, service and parking fees, and the available connectors with their speed and power.",
      screenshots: [
        "assets/images/apps/green-road/station-details-1.jpg",
        "assets/images/apps/green-road/station-details-2.jpg"
      ]
    },
    {
      title: "Charging stations list",
      description: "Every station in one scrollable list with its area, service, electricity and parking fees, working hours and connector types.",
      screenshots: [
        "assets/images/apps/green-road/charging-stations-list-1.jpg"
      ]
    },
    {
      title: "Directions to a station",
      description: "Pick a station and get a route drawn on the map from your location, with a button to cancel the trip.",
      screenshots: [
        "assets/images/apps/green-road/directions-to-a-station-1.jpg"
      ]
    },
    {
      title: "Products by category",
      description: "Browse chargers and accessories filtered by category, each with a photo, short description and price.",
      screenshots: [
        "assets/images/apps/green-road/products-by-category-1.jpg"
      ]
    },
    {
      title: "Product details",
      description: "A full page for each product, from fast DC chargers to adapters and smart wall chargers, with a large image, price, description, category and date added.",
      screenshots: [
        "assets/images/apps/green-road/product-details-1.jpg",
        "assets/images/apps/green-road/product-details-2.jpg",
        "assets/images/apps/green-road/product-details-3.jpg"
      ]
    },
    {
      title: "Request an installation",
      description: "Enter your car make and model, pick an installation service, set the location on the map, and choose a date and time. A note explains the price and that the slot is not binding.",
      screenshots: [
        "assets/images/apps/green-road/request-an-installation-1.jpg",
        "assets/images/apps/green-road/request-an-installation-2.jpg",
        "assets/images/apps/green-road/request-an-installation-3.jpg"
      ]
    },
    {
      title: "Track and cancel requests",
      description: "See every installation request with its status, and cancel one after a confirmation step.",
      screenshots: [
        "assets/images/apps/green-road/track-and-cancel-requests-1.jpg",
        "assets/images/apps/green-road/track-and-cancel-requests-2.jpg",
        "assets/images/apps/green-road/track-and-cancel-requests-3.jpg"
      ]
    },
    {
      title: "Contact us",
      description: "Reach the team through WhatsApp, Facebook, Instagram or a phone call.",
      screenshots: [
        "assets/images/apps/green-road/contact-us-1.jpg"
      ]
    },
    {
      title: "Delete your account",
      description: "A clear confirmation dialog warns that deleting the account is permanent.",
      screenshots: [
        "assets/images/apps/green-road/delete-your-account-1.jpg"
      ]
    }
  ]
};
