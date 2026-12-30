import najda from "../assets/projects/najda.png";
import najdaDark from "../assets/projects/najdaDark.png";
import najdaSceneLight from "../assets/projects/najdaSceneLight.svg";
import najdaSceneDark from "../assets/projects/najdaSceneDark.svg";
import gearage from "../assets/projects/gearage.png";
import gearageDark from "../assets/projects/gearageDark.png";
import printova from "../assets/projects/printova.png";
import printovaDark from "../assets/projects/printovaDark.png";
import ustore from "../assets/projects/ustore.png";
import socialnest from "../assets/projects/socialnest.png";

export const projects = [
  {
    id: 4,
    featured: true,
    badge: "Graduation Project",
    title: "NAJDA",
    tagline: "Network for Aid, Joint Dispatch and Assistance",
    summary:
      "An emergency dispatch platform that connects citizens, dispatchers, field crews, and hospitals around one live incident, from the first report to the hospital handoff.",
    description:
      `NAJDA is an emergency dispatch platform built for Egypt. A citizen reports an emergency from the web or a phone, AI suggests a priority, a dispatcher assigns a unit that is on shift, and everyone involved follows the response on a live map. For medical calls, the ambulance crew selects a hospital and sends the patient's vital signs ahead.

      The backend is a Java Spring Boot API on PostgreSQL that enforces every permission for ten roles, with WebSocket updates and push notifications. It serves a Next.js web console for every role and a Flutter app for citizens and responders, alongside a FastAPI service for report triage.

      The mobile app stores a report made without a connection and delivers it later without creating duplicates. Chat, incident descriptions, and clinical notes are encrypted at rest, and every read of a shared medical profile is logged. The platform works in English and Arabic, including right-to-left layouts.

      NAJDA is an academic project. It is not a real emergency service and is not connected to one.`,
    role:
      "Team of nine. I was responsible for the backend and database, and once those were in place I also contributed to the web console, the mobile app, the branding, and the documentation.",
    tech: [
      "Spring Boot",
      "PostgreSQL",
      "Next.js",
      "Flutter",
      "FastAPI",
      "Firebase",
      "WebSocket",
      "Docker",
    ],
    lightImage: najda,
    darkImage: najdaDark,
    scene: {
      light: najdaSceneLight,
      dark: najdaSceneDark,
      alt: "Animated map of a NAJDA incident: a report is filed, triaged, and assigned, an ambulance reaches the scene, then drives the patient to hospital.",
    },
    github: "https://github.com/youssefry01/najda",
    live: "https://www.najda.tech",
    liveLabel: "Live Site",
    app: "https://github.com/youssefry01/najda/releases/latest",
  },
  {
    id: 5,
    title: "Gearage",
    tagline: "PC Hardware Store for the Egyptian Market",
    summary:
      "A bilingual e-commerce platform for PC parts, bundles, and gift cards, with a compatibility-checking PC builder, card payments, and a complete back office.",
    description:
      `Gearage is a full e-commerce platform for PC hardware, built as a single Next.js application in English and Arabic and priced in EGP. It covers the catalog, search, product comparison, a PC builder with compatibility checks, cart, checkout, orders, returns, and invoices.

      Stock moves inside database transactions with row locks, so two buyers can't purchase the same last item. A bundle has no stock number of its own: its availability is computed from its parts. Card payments go through Paymob, and only a signed webhook can mark an order as paid. Refunds made at Paymob record themselves on the order.

      Gift cards are sold by region and amount. Their codes are encrypted, handed to the order in the same transaction that records its payment, and shown only to the buyer. A code that does not work is reported from the order and answered with a new code or a refund.

      Staff run the store from a role-based back office with two-step sign-in and an activity log. It handles orders, returns, stock, products, gift card codes, payment methods, promo codes, reviews, customer questions, and versioned legal texts.

      The code is a modular monolith in strict TypeScript, with business rules kept separate from the database and the interface. More than 3,900 unit, database, and end-to-end tests cover it, including accessibility checks in both languages and both themes.

      The live site is a demo: payments run in test mode and orders are not shipped.`,
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Playwright"],
    lightImage: gearage,
    darkImage: gearageDark,
    github: "https://github.com/youssefry01/gearage",
    live: "https://gearage-store.vercel.app",
  },
  {
    id: 1,
    title: "Printova",
    tagline: "Full-Stack E-Commerce & Maintenance Booking Platform",
    summary:
      "A unified platform for printer spare-parts sales and maintenance scheduling, with role-based dashboards for Admin, Manager, Technician, Delivery, and Customer roles.",
    description: 
      `Printova is a full-stack web platform designed for managing printer spare parts sales and maintenance services in a unified system.
      The platform combines an e-commerce storefront with a maintenance booking workflow, allowing customers to purchase parts, track orders, and schedule maintenance appointments.

      The frontend was built using Next.js 16, TypeScript, and Tailwind CSS, delivering a responsive user experience with role-based dashboards and dark/light mode support. The backend is powered by Java Spring Boot with Spring Security and JWT authentication, providing secure RESTful APIs and strict role-based access control.

      A key highlight of Printova is its multi-role management architecture, supporting Admin, Manager, Technician, Delivery, and Customer roles — each with dedicated permissions and workflows. The system also includes automated technician and delivery assignment, inventory management, order tracking, and appointment scheduling.

      Printova demonstrates scalable full-stack architecture, layered backend design, secure authentication, database normalization, and real-world business workflow implementation using modern web technologies.`,
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "PostgreSQL",
    ],
    lightImage: printova,
    darkImage: printovaDark,
    github: "https://github.com/youssefry01/printova",
    live: "https://printova.vercel.app",
  },
  {
    id: 2,
    title: "Ustore",
    tagline: "MERN Stack E-Commerce Platform",
    summary:
      "A digital goods storefront for gift cards, game codes, and virtual items, with a full admin panel for product and order management.",
    description: 
      `Ustore is a full-stack web application developed using the MERN stack (MongoDB, Express.js, React.js, Node.js), designed for selling digital products such as gift cards, game codes, and other virtual items. The platform delivers a seamless and secure e-commerce experience for both users and administrators.
      The application features a responsive and dynamic user interface built with React.js and Tailwind CSS, enabling users to browse, purchase, and manage digital assets with ease. Backend services are powered by Node.js and Express.js, with secure RESTful APIs and user authentication using JSON Web Tokens (JWT).
      A key highlight of Ustore is its integration with MongoDB for real-time product and user data management. The admin panel provides capabilities such as product uploads, order tracking, and user management, streamlining digital product operations for the store owner.
      This project showcases a scalable architecture, efficient frontend-backend communication, and practical implementation of core web development principles — offering a robust blueprint for real-world e-commerce solutions using modern JavaScript technologies.`,
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    lightImage: ustore,
    darkImage: ustore,
    github: "https://github.com/youssefry01/u-store",
    live: "https://u-store-jet.vercel.app",
  },
  {
    id: 3,
    title: "SocialNest",
    tagline: "Django Social Media Platform",
    summary:
      "A social platform for sharing content and connecting with friends, with profiles, posts, comments, and real-time notifications.",
    description: 
      `SocialNest is a full-stack social media platform built with Django and PostgreSQL, designed to provide users with a seamless experience for sharing content, connecting with friends, and managing their profiles. The platform features a modern UI built with Tailwind CSS and responsive design principles.
      The backend is powered by Django, offering robust user authentication, content management, and database operations using PostgreSQL. SocialNest supports features such as user profiles, friend requests, posts, comments, and real-time notifications.
      This project demonstrates the power of Django in building scalable web applications with a clean and maintainable codebase. It showcases best practices in backend development, database design, and frontend integration — providing a solid foundation for building modern social media platforms.`,
    tech: ["Django", "PostgreSQL", "Tailwind CSS"],
    lightImage: socialnest,
    darkImage: socialnest,
    github: "https://github.com/youssefry01/socialnest",
    live: "https://socialnest-iviz.onrender.com",
  },
];
