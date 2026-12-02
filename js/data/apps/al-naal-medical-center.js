export default {
  slug: "al-naal-medical-center",
  name: "Al-Naal Medical Center",
  initials: "An",
  logo: "assets/images/apps/al-naal-medical-center/logo.png",
  category: "Medical Center Management & Healthcare",
  year:'2023-2024',
  gradient: ["#2826ad", "#181462"],
  short: "A medical center platform supporting patient records, doctor workflows, visit history, video consultations, and patient-doctor interaction.",
  summary: "A medical center management and telemedicine platform that streamlines clinic operations and patient-doctor communication, with patient and doctor accounts, comprehensive medical records, visit history, real-time video consultations, and a community where patients share health posts and receive feedback from doctors.",
  role: {
    title: "Software Engineer",
    bullets: [
      "Gathered and analyzed requirements, translating business needs into technical specifications.",
      "Designed UML diagrams, system workflows, and UI/UX prototypes using Figma.",
      "Developed patient and doctor workflows, including medical records and visit history.",
      "Integrated Agora SDK for real-time video consultations.",
      "Implemented the patient community and doctor feedback features.",
      "Conducted testing to verify functionality and reliability."
    ]
  },
  stack: ["Flutter", "Dart", "Clean Architecture", "BLoC", "Agora SDK", "RESTful APIs", "Firebase", "Hive", "Video Calling", "Requirements Engineering", "System Analysis & Design", "UML Modeling", "Figma", "Unit Testing", "Integration Testing"],
  availability: "Two-role healthcare platform",
  stores: [],
  features: [
    {
      title: "Welcome, sign up and verification",
      description: "Patients open the app to a branded splash screen, sign in with their phone number, create an account with their health profile, and confirm with a one-time code.",
      screenshots: [
        { src: "assets/images/apps/al-naal-medical-center/welcome-sign-up-and-verification-1.jpg", caption: "Splash" },
        { src: "assets/images/apps/al-naal-medical-center/welcome-sign-up-and-verification-2.jpg", caption: "Login" },
        { src: "assets/images/apps/al-naal-medical-center/welcome-sign-up-and-verification-3.jpg", caption: "Sign up" },
        { src: "assets/images/apps/al-naal-medical-center/welcome-sign-up-and-verification-4.jpg", caption: "OTP verification" }
      ]
    },
    {
      title: "Find a doctor",
      description: "The home screen suggests a doctor, lets patients pick a specialization and lists popular doctors. Favorites are saved in one list.",
      screenshots: [
        "assets/images/apps/al-naal-medical-center/find-a-doctor-1.jpg",
        "assets/images/apps/al-naal-medical-center/find-a-doctor-2.jpg"
      ]
    },
    {
      title: "Book a session",
      description: "A calendar with the available days highlighted and time slots below, so booking takes a date, a slot and one tap.",
      screenshots: [
        "assets/images/apps/al-naal-medical-center/book-a-session-1.jpg"
      ]
    },
    {
      title: "Patient profile",
      description: "A profile with blood type, age, gender and wallet balance, with access to personal information and past sessions.",
      screenshots: [
        "assets/images/apps/al-naal-medical-center/patient-profile-1.jpg",
        "assets/images/apps/al-naal-medical-center/patient-profile-2.jpg"
      ]
    },
    {
      title: "Sessions and files",
      description: "Sessions are split into archive and opened, and each session holds the patient card, services and the files attached to it.",
      screenshots: [
        { src: "assets/images/apps/al-naal-medical-center/sessions-and-files-1.jpg", caption: "Sessions" },
        { src: "assets/images/apps/al-naal-medical-center/sessions-and-files-2.jpg", caption: "Session details" },
        { src: "assets/images/apps/al-naal-medical-center/sessions-and-files-3.jpg", caption: "Session files" }
      ]
    },
    {
      title: "Doctor registration",
      description: "Doctors register with their details and set the session duration, how many days ahead patients can book, and the working hours for each weekday.",
      screenshots: [
        "assets/images/apps/al-naal-medical-center/doctor-registration-1.jpg"
      ]
    },
    {
      title: "Doctor schedule",
      description: "Doctors manage their online schedule, add new dates and time ranges, and open an appointment to see who registered, with a call shortcut for each patient.",
      screenshots: [
        { src: "assets/images/apps/al-naal-medical-center/doctor-schedule-1.jpg", caption: "Online schedule" },
        { src: "assets/images/apps/al-naal-medical-center/doctor-schedule-2.jpg", caption: "Add a date" },
        { src: "assets/images/apps/al-naal-medical-center/doctor-schedule-3.jpg", caption: "Appointment details" }
      ]
    }
  ]
};
