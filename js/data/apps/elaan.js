export default {
  slug: "elaan",
  name: "Elaan",
  initials: "El",
  logo: "assets/images/apps/elaan/logo.png",
  category: "Reward-Based Advertising",
  year:"2025-2026",
  gradient: ["#2563eb", "#1e40af"],
  short: "A reward-based advertising platform where users earn through interactive campaigns while advertisers manage budgets, videos, and surveys.",
  summary: "A reward-based advertising and campaign management platform connecting advertisers with users through interactive campaigns. Advertisers create video and survey campaigns, set budgets, and define target engagement volumes; users earn rewards by watching videos and completing surveys; and an admin app handles moderation, withdrawals, and analytics.",
  role: {
    title: "Flutter Developer",
    bullets: [
      "Built user-facing and admin applications, supporting advertiser, user, and administrator workflows.",
      "Implemented video and survey campaign creation, budget allocation, and campaign approval workflows.",
      "Developed reward tracking and in-app balance management for users.",
      "Built withdrawal request workflows with admin-side approval and rejection.",
      "Created administrative dashboards for campaign monitoring and performance analytics."
    ]
  },
  stack: ["Flutter", "Dart", "Clean Architecture", "BLoC", "Firebase", "RESTful APIs", "Hive", "Video Streaming", "Survey Management", "Campaign Management", "Reward Management", "Financial Transactions", "Push Notifications"],
  availability: "Two Flutter apps: Elaan (users and advertisers) and Elaan Admin",
  stores: [],
  features: [
    {
      title: "Sign in and choose account type",
      group: "Elaan app: users and advertisers",
      description: "Users sign in with a phone number, choose their account type (user or advertiser) and confirm with a one-time code.",
      screenshots: [
        { src: "assets/images/apps/elaan/sign-in-and-choose-account-type-1.jpg", caption: "Login" },
        { src: "assets/images/apps/elaan/sign-in-and-choose-account-type-2.jpg", caption: "Account type" },
        { src: "assets/images/apps/elaan/sign-in-and-choose-account-type-3.jpg", caption: "Verification code" }
      ]
    },
    {
      title: "User profile",
      group: "Elaan app: users and advertisers",
      description: "New users finish a profile with a photo, full name, phone number, gender, birth date, field of work, education level, city and area before continuing.",
      screenshots: [
        "assets/images/apps/elaan/user-profile-1.jpg"
      ]
    },
    {
      title: "Choose your interests",
      group: "Elaan app: users and advertisers",
      description: "Users pick the topics they care about, such as restaurants, travel, cars, cinema and electronics, so Elaan can suggest the most relevant campaigns and deals.",
      screenshots: [
        "assets/images/apps/elaan/choose-your-interests-1.jpg"
      ]
    },
    {
      title: "Campaign details",
      group: "Elaan app: users and advertisers",
      description: "Each campaign shows its status, type and length, the reward per view, the start date, a description, the advertiser\u2019s contact card with a WhatsApp shortcut and the campaign\u2019s categories. Survey campaigns open their questions from a preview card.",
      screenshots: [
        "assets/images/apps/elaan/campaign-details-1.jpg",
        "assets/images/apps/elaan/campaign-details-2.jpg"
      ]
    },
    {
      title: "Watch and earn",
      group: "Elaan app: users and advertisers",
      description: "Watching a campaign records the view and confirms it right away with a notification. The home screen then updates the balance, total earnings and total views, and lists the latest campaigns by category.",
      screenshots: [
        "assets/images/apps/elaan/watch-and-earn-1.jpg",
        "assets/images/apps/elaan/watch-and-earn-2.jpg"
      ]
    },
    {
      title: "Answer campaign surveys",
      group: "Elaan app: users and advertisers",
      description: "Survey campaigns mix single-choice, multiple-choice, checkbox and number questions, mark each one as required or optional and are submitted with one tap.",
      screenshots: [
        "assets/images/apps/elaan/answer-campaign-surveys-1.jpg"
      ]
    },
    {
      title: "Watched campaigns",
      group: "Elaan app: users and advertisers",
      description: "Every campaign the user has watched is kept in one searchable, filterable list with its title, description, reward, date, type and view count.",
      screenshots: [
        "assets/images/apps/elaan/watched-campaigns-1.jpg"
      ]
    },
    {
      title: "Rewards wallet",
      group: "Elaan app: users and advertisers",
      description: "The wallet shows the total balance in US dollars, any withdrawal requests and a history of transfers, with a reward credited for each watched campaign and each completed survey.",
      screenshots: [
        "assets/images/apps/elaan/rewards-wallet-1.jpg"
      ]
    },
    {
      title: "Advertiser profile",
      group: "Elaan app: users and advertisers",
      description: "New advertisers complete a profile with a photo, name, contact details, address and profession before continuing.",
      screenshots: [
        "assets/images/apps/elaan/advertiser-profile-1.jpg"
      ]
    },
    {
      title: "Advertiser dashboard",
      group: "Elaan app: users and advertisers",
      description: "A home screen with campaign statistics in US dollars, campaign categories such as education, cooking and entertainment, and the latest campaigns with their views and budget.",
      screenshots: [
        "assets/images/apps/elaan/advertiser-dashboard-1.jpg"
      ]
    },
    {
      title: "Create a campaign",
      group: "Elaan app: users and advertisers",
      description: "Advertisers set up a video or survey campaign with a title, media, required views, budget in USD, audience, start date and category. Surveys get their own question builder with multiple choice and checkbox questions, each marked required or optional.",
      screenshots: [
        "assets/images/apps/elaan/create-a-campaign-1.jpg",
        "assets/images/apps/elaan/create-a-campaign-2.jpg"
      ]
    },
    {
      title: "Manage campaigns",
      group: "Elaan app: users and advertisers",
      description: "Campaigns can be searched and filtered, start as drafts and are published for approval. Each campaign page shows its status, requested budget, approved price, start date and requested, approved and remaining views.",
      screenshots: [
        { src: "assets/images/apps/elaan/manage-campaigns-1.jpg", caption: "Campaigns list" },
        { src: "assets/images/apps/elaan/manage-campaigns-2.jpg", caption: "Draft campaign" },
        { src: "assets/images/apps/elaan/manage-campaigns-3.jpg", caption: "Waiting for approval" },
        { src: "assets/images/apps/elaan/manage-campaigns-4.jpg", caption: "Video campaign" }
      ]
    },
    {
      title: "Advertiser wallet",
      group: "Elaan app: users and advertisers",
      description: "Total, available and reserved balances in US dollars or Syrian pounds, with a list of the advertiser\u2019s transfers.",
      screenshots: [
        { src: "assets/images/apps/elaan/advertiser-wallet-1.jpg", caption: "USD wallet" },
        { src: "assets/images/apps/elaan/advertiser-wallet-2.jpg", caption: "SYP wallet" }
      ]
    },
    {
      title: "Admin dashboard",
      group: "Elaan Admin app",
      description: "Admins land on a dashboard with campaign totals and revenue that can be switched between US dollars and Syrian pounds, along with campaign categories and the campaigns waiting for approval.",
      screenshots: [
        { src: "assets/images/apps/elaan/admin-dashboard-1.jpg", caption: "USD statistics" },
        { src: "assets/images/apps/elaan/admin-dashboard-2.jpg", caption: "SYP statistics" }
      ]
    },
    {
      title: "Review and approve campaigns",
      group: "Elaan Admin app",
      description: "Admins search and filter every campaign and approve or reject it from the list or from the campaign page, which shows the media, budget, views and the advertiser\u2019s contact card with a WhatsApp shortcut.",
      screenshots: [
        { src: "assets/images/apps/elaan/review-and-approve-campaigns-1.jpg", caption: "Campaigns list" },
        { src: "assets/images/apps/elaan/review-and-approve-campaigns-2.jpg", caption: "Survey campaign" },
        { src: "assets/images/apps/elaan/review-and-approve-campaigns-3.jpg", caption: "Video campaign" }
      ]
    },
    {
      title: "Cash payment requests",
      group: "Elaan Admin app",
      description: "Cash top-ups requested by advertisers are listed with the amount, status and date, and an admin confirms each one with an accept button.",
      screenshots: [
        "assets/images/apps/elaan/cash-payment-requests-1.jpg"
      ]
    },
    {
      title: "Campaign categories",
      group: "Elaan Admin app",
      description: "Admins manage the categories advertisers choose from, adding a category with a name and description or deleting one.",
      screenshots: [
        { src: "assets/images/apps/elaan/campaign-categories-1.jpg", caption: "Categories" },
        { src: "assets/images/apps/elaan/campaign-categories-2.jpg", caption: "Add a category" }
      ]
    },
    {
      title: "Platform settings",
      group: "Elaan Admin app",
      description: "Admins set the price per view, the minimum and maximum withdrawal limits and the user\u2019s share percentage, each with its own currency selector and save button.",
      screenshots: [
        "assets/images/apps/elaan/platform-settings-1.jpg"
      ]
    },
    {
      title: "Notifications",
      group: "Elaan Admin app",
      description: "A notification center keeps admins informed about campaigns waiting for approval and cash payments awaiting confirmation, and advertisers get the same kind of updates about their own campaigns.",
      screenshots: [
        { src: "assets/images/apps/elaan/notifications-1.jpg", caption: "Admin" },
        { src: "assets/images/apps/elaan/notifications-2.jpg", caption: "Advertiser" }
      ]
    },
    {
      title: "Campaign viewers report",
      group: "Elaan Admin app",
      description: "For each campaign, admins see impressions and views, along with the people who watched it, their phone numbers, the reward each one earned and whether it has been paid.",
      screenshots: [
        "assets/images/apps/elaan/campaign-viewers-report-1.jpg"
      ]
    }
  ]
};
