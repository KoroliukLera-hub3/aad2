// Centralized static image paths for the entire project.
// These images are generated via "node scripts/generate-assets.js"
// and stored in the "public/images" directory.

export const IMAGES = {
  // Hero & Background Images
  hero: {
    main: "/images/hero-main.jpg",
    video: "/images/hero-video.jpg",
    cta: "/images/hero-cta.jpg",
  },

  // Destinations (Vertical / Portrait optimized)
  destinations: {
    paris: "/images/destinations-paris.jpg",
    tokyo: "/images/destinations-tokyo.jpg",
    newYork: "/images/destinations-newYork.jpg",
    dubai: "/images/destinations-dubai.jpg",
    london: "/images/destinations-london.jpg",
    maldives: "/images/destinations-maldives.jpg",
    bali: "/images/destinations-bali.jpg",
    santorini: "/images/destinations-santorini.jpg",
  },

  // Blog & Editorial
  blog: {
    travel: "/images/blog-travel.jpg",
    luxury: "/images/blog-luxury.jpg",
    adventure: "/images/blog-adventure.jpg",
    budget: "/images/blog-budget.jpg",
    family: "/images/blog-family.jpg",
    business: "/images/blog-business.jpg",
  },

  // Testimonials / Avatars (Square)
  avatars: {
    male1: "/images/avatars-male1.jpg",
    female1: "/images/avatars-female1.jpg",
    male2: "/images/avatars-male2.jpg",
    female2: "/images/avatars-female2.jpg",
    male3: "/images/avatars-male3.jpg",
  },

  // Airlines Logos
  airlines: {
    emiratesLogo: "/images/airlines-emiratesLogo.jpg",
    lufthansaLogo: "/images/airlines-lufthansaLogo.jpg",
    singaporeLogo: "/images/airlines-singaporeLogo.jpg",
  },

  // Features & Icons
  features: {
    bestPrice: "/images/features-bestPrice.jpg",
    support: "/images/features-support.jpg",
    flexibility: "/images/features-flexibility.jpg",
  },

  // About Section Images
  about: {
    team: "/images/about-team.jpg",
  },
}

// Helper function to safely get an image or fallback
export const getImageUrl = (path: string | undefined | null, fallback = IMAGES.hero.main) => {
  return path || fallback
}