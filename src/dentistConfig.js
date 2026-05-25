import bannerImg from './assets/baner.jpg';
import doctorImg from './assets/doctor.jpg';
import smileDesignImg from './assets/image.jpg';
import case1Before from './assets/c1_before.jpg';
import case1After from './assets/c1_after.jpg';
import case2Before from './assets/c2_before.jpg';
import case2After from './assets/c2_after.jpg';
// Configuration File for Luxury Dental Practice White-Label Template
// This file acts as the central data store for all dynamic content on the landing page.

export const dentistConfig = {
  practiceName: "Great American Smiles",

  doctor: {
    name: "Dr. M. Caroline Jones, DDS",
    credentials: "Medical University of South Carolina, 1995 - Membership Dentistry Pioneer",
    bio: "Dr. Jones built Great American Smiles around one idea: dental care shouldn't come with surprise bills. A 1995 graduate of the Medical University of South Carolina, she pioneered the membership dental model in Austin - fixed monthly fees, no insurance required, no hidden costs. Even veneers and whitening are included. The practice she built reflects the care she couldn't find anywhere else.",
    imagePath: doctorImg
  },

  logoPath: "",

  contact: {
    phone: "(512) 220-1844",
    // ⚠️ Two numbers in circulation - BBB lists (512) 345-9995
    // Verify which is current before sending
    email: "mydentist@greatamericansmiles.com",
    address: "11615 Angus Rd, Suite 116, Austin, TX 78759",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed/v1/place?key=AIzaSyD-placeholder&q=Great+American+Smiles+11615+Angus+Rd+Austin+TX",
    googleMapsLink: "https://www.google.com/maps/search/?api=1&query=Great%20American%20Smiles&query_place_id=ChIJlRzWM_XMRIYRvQFbq4csWL4"
  },

  hours: [
    { day: "Mon – Fri", time: "9:00 AM – 4:00 PM" },
    { day: "Saturday", time: "By Appointment" },
    { day: "Sunday", time: "Closed" }
  ],

  colors: {
    primary: "#0F172A",
    secondary: "#D4AF37",
    accent: "#F8FAFC",
    background: "#FFFFFF",
    textMuted: "#64748B"
  },

  socialMedia: {
    facebook: "https://www.facebook.com/GreatAmericanSmiles/",
    instagram: "https://www.instagram.com/greatamericansmiles/",
    linkedin: "",
    twitter: ""
  },

  // ─── HERO ────────────────────────────────────────────────
  // The membership model IS the pitch - lead with it hard
  // "Up to 60% less than traditional dental" is their own claim
  hero: {
    headline: "All Your Dental Care.",
    subheadline: "No insurance? No problem. Great American Smiles was built for people tired of surprise dental bills. General care, cosmetic work, even veneers - all included in one predictable monthly membership.",
    backgroundImage: bannerImg
  },

  // ─── SMILE DESIGN ────────────────────────────────────────
  // Veneers specifically confirmed in reviews - Dr. Jones praised for patience
  // "Several tries until perfect match" - that's the story to tell
  smileDesign: {
    title: "Veneers Done Until They're Right",
    description: "Dr. Jones is known for staying with cosmetic work until the result is exactly what the patient envisioned - not just close enough. Multiple patients describe her redoing veneers until the color, shape, and fit were a perfect match. That patience is included in the membership.",
    features: [
      "Porcelain Veneers - included in membership",
      "Professional Whitening - no extra charge",
      "Cosmetic consultations at no additional cost"
    ],
    imagePath: smileDesignImg
  },

  // ─── AMENITIES ───────────────────────────────────────────
  // Membership model, multilingual, relaxed atmosphere - all confirmed
  amenities: {
    title: "Dentistry Built Around You, Not Your Insurance",
    description: "Dr. Jones created the membership model specifically for patients who felt trapped by insurance limitations and unpredictable costs. No surprises. No nonsense.",
    items: [
      { name: "Fixed Monthly Membership Fee", icon: "CreditCard" },
      { name: "No Insurance Required", icon: "ShieldCheck" },
      { name: "English, Spanish, French & Farsi", icon: "Globe" },
      { name: "Free Initial Consultation", icon: "MessageCircle" },
      { name: "Up to 60% Less Than Traditional Dentistry", icon: "TrendingDown" },
      { name: "Relaxed, Comfortable Environment", icon: "Heart" }
    ]
  },

  // ─── SERVICES ────────────────────────────────────────────
  // Full confirmed list from Opencare - comprehensive practice
  services: [
    {
      id: "s1",
      name: "General & Preventive Care",
      description: "Cleanings, exams, X-rays - all covered under your membership. No separate charges for routine visits.",
      icon: "Stethoscope"
    },
    {
      id: "s2",
      name: "Porcelain Veneers",
      description: "Dr. Jones works until the result is right. Patients describe her redoing veneers multiple times until the color and fit were a perfect match - all within the membership.",
      icon: "Sparkles"
    },
    {
      id: "s3",
      name: "Invisalign® Clear Aligners",
      description: "Discreet teeth straightening without the brackets. Included in membership plans - ask during your free consultation.",
      icon: "Smile"
    },
    {
      id: "s4",
      name: "Dental Implants",
      description: "Permanent tooth replacement that looks and functions like your natural teeth - priced transparently, no surprise add-ons.",
      icon: "ShieldCheck"
    },
    {
      id: "s5",
      name: "Crowns & Restorations",
      description: "Damaged teeth restored to full function with natural-looking crowns and restorations at membership pricing.",
      icon: "Wrench"
    },
    {
      id: "s6",
      name: "Teeth Whitening",
      description: "Professional whitening included in your membership - not an upsell at the end of your cleaning appointment.",
      icon: "Sun"
    }
  ],

  reviews: [
    {
      id: "r1",
      name: "Sarah Norman",
      rating: 5,
      text: "Dr. Jones is always gentle but efficient. She cares about and listen to her patients.",
      date: "3 years ago"
    },
    {
      id: "r2",
      name: "Jackie Jackson",
      rating: 5,
      text: "When I walked in the door, I felt welcomed.  My first visit with Dr. Jones was AMAZING!! She took my fear of going to the dentist away.  Because of Great American Smiles, I am now on my journey to getting my smile and my health back.",
      date: "3 years ago"
    },
    {
      id: "r3",
      name: "Lulu M",
      rating: 5,
      text: "I always enjoy the friendly environment and the good service a great  American smiles.",
      date: "3 years ago"
    }
  ],

  cases: [
    {
      id: "c1",
      title: "Crown Restoration",
      description: "Natural-looking ceramic crown replacing a cracked molar.",
      beforeImage: case1Before,
      afterImage: case1After
    },
    {
      id: "c2",
      title: "Smile Whitening",
      description: "Professional in-office whitening - visibly brighter in a single visit.",
      beforeImage: case2Before,
      afterImage: case2After
    }
  ]
};
