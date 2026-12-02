export default {
  slug: "bjeek-driver",
  name: "Bjeek Driver",
  initials: "Bd",
  logo: "assets/images/apps/bjeek-driver/logo.png",
  year:"2026",
  category: "Drive & Delivery Management",
  gradient: ["#269344", "#134922"],
  short: "A driver management application for handling ride requests, deliveries, live location sharing, trip management, and earnings.",
  summary: "A driver-focused app for managing availability, receiving ride requests, handling trips and delivery orders, and sharing live location, with an integrated digital wallet for tracking earnings, balances, deposits, top-ups, and payments.",
  role: {
    title: "Flutter Developer",
    bullets: [
      "Built and maintained driver workflows for availability management and ride request handling.",
      "Integrated SignalR and Google Maps for live location sharing, driver tracking, and real-time trip updates.",
      "Implemented trip management and driver-side delivery workflows.",
      "Developed wallet features for tracking earnings, managing balances, deposits, top-ups, and payments."
    ]
  },
  stack: ["Flutter", "Dart", "Clean Architecture", "BLoC", "SignalR", "Google Maps", "Digital Wallet", "Payment Integration", "Firebase", "Hive"],
  availability: "App Store and Google Play",
  stores: [
    {
      label: "App Store",
      url: "https://apps.apple.com/cy/app/bjeek-driver-drive-earn/id6758960900"
    },
    {
      label: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.bw.bjeek.driver"
    }
  ],
  features: [
    {
      title: "Welcome",
      description: "A branded start screen with sign-in and join options, plus a language toggle.",
      screenshots: [
        "assets/images/apps/bjeek-driver/welcome-1.jpg"
      ]
    },
    {
      title: "Sign in",
      description: "Drivers log in with their phone number and a verification code, and new drivers can jump straight to account creation.",
      screenshots: [
        "assets/images/apps/bjeek-driver/sign-in-1.jpg"
      ]
    },
    {
      title: "Create your driver account",
      description: "Sign up with a full name, phone number, city and ID details, and accept the privacy terms before continuing.",
      screenshots: [
        "assets/images/apps/bjeek-driver/create-your-driver-account-1.jpg"
      ]
    },
    {
      title: "Four-step onboarding",
      description: "A guided sign-up with a progress bar that collects everything needed to approve a new driver.",
      screenshots: [
        { src: "assets/images/apps/bjeek-driver/four-step-onboarding-1.jpg", caption: "1 \u00b7 Vehicle details" },
        { src: "assets/images/apps/bjeek-driver/four-step-onboarding-2.jpg", caption: "2 \u00b7 Legal documents" },
        { src: "assets/images/apps/bjeek-driver/four-step-onboarding-3.jpg", caption: "3 \u00b7 Vehicle photos" },
        { src: "assets/images/apps/bjeek-driver/four-step-onboarding-4.jpg", caption: "4 \u00b7 Bank details" }
      ]
    },
    {
      title: "Go online and wait for requests",
      description: "A live map with an online switch, today\u2019s trips and earnings, and a panel that waits for incoming ride requests.",
      screenshots: [
        "assets/images/apps/bjeek-driver/go-online-and-wait-for-requests-1.jpg",
        "assets/images/apps/bjeek-driver/go-online-and-wait-for-requests-2.jpg"
      ]
    },
    {
      title: "Incoming ride requests",
      description: "A request card shows the expected earnings with a countdown to accept, the ride category, the estimated fare per km, pickup distance, route preview and an accept button.",
      screenshots: [
        "assets/images/apps/bjeek-driver/incoming-ride-requests-1.jpg"
      ]
    },
    {
      title: "Trip stages",
      description: "The driver is guided through the whole trip. Turn-by-turn navigation draws the route on the map and, during the trip, a banner shows the next turn and the distance to it.",
      screenshots: [
        { src: "assets/images/apps/bjeek-driver/trip-stages-1.jpg", caption: "Heading to the rider" },
        { src: "assets/images/apps/bjeek-driver/trip-stages-2.jpg", caption: "Waiting for the rider" },
        { src: "assets/images/apps/bjeek-driver/trip-stages-3.jpg", caption: "Trip in progress \u00b7 navigation" },
        { src: "assets/images/apps/bjeek-driver/trip-stages-4.jpg", caption: "Collecting cash" }
      ]
    },
    {
      title: "Filter stats by date",
      description: "Filter today\u2019s trips and earnings by day, yesterday, last week, last month or a custom date range, and the home screen updates right away.",
      screenshots: [
        "assets/images/apps/bjeek-driver/filter-stats-by-date-1.jpg",
        "assets/images/apps/bjeek-driver/filter-stats-by-date-2.jpg"
      ]
    },
    {
      title: "Earnings and wallet",
      description: "Current balance with top-up and cash withdrawal, daily statistics and the latest transactions.",
      screenshots: [
        "assets/images/apps/bjeek-driver/earnings-and-wallet-1.jpg"
      ]
    },
    {
      title: "My trips and trip details",
      description: "Every completed trip with its route, cost and payment status, plus rider rating, distance, duration and a route map.",
      screenshots: [
        "assets/images/apps/bjeek-driver/my-trips-and-trip-details-1.jpg",
        "assets/images/apps/bjeek-driver/my-trips-and-trip-details-2.jpg"
      ]
    },
    {
      title: "Shared trips",
      description: "Publish an upcoming shared trip and filter your trips by scheduled, active, completed or cancelled.",
      screenshots: [
        "assets/images/apps/bjeek-driver/shared-trips-1.jpg"
      ]
    },
    {
      title: "Performance and incentives",
      description: "Safety score, Driver Pro level, performance tracking, zone benefits and incentive earnings, each explained on one screen.",
      screenshots: [
        "assets/images/apps/bjeek-driver/performance-and-incentives-1.jpg"
      ]
    },
    {
      title: "Service types",
      description: "Switch ride categories on or off, from economy and large cars to ladies-only rides, vans and parcel delivery.",
      screenshots: [
        "assets/images/apps/bjeek-driver/service-types-1.jpg"
      ]
    },
    {
      title: "Violations and penalties",
      description: "A safety and compliance screen that lists active, under-review and closed violations.",
      screenshots: [
        "assets/images/apps/bjeek-driver/violations-and-penalties-1.jpg"
      ]
    },
    {
      title: "Fleets",
      description: "See the fleets you belong to and manage fleet invitations.",
      screenshots: [
        "assets/images/apps/bjeek-driver/fleets-1.jpg"
      ]
    },
    {
      title: "Profile and documents",
      description: "A profile with trip count and total earnings, plus access to personal, vehicle, bank and document details, with the review status of each document.",
      screenshots: [
        "assets/images/apps/bjeek-driver/profile-and-documents-1.jpg",
        "assets/images/apps/bjeek-driver/profile-and-documents-2.jpg"
      ]
    }
  ]
};
