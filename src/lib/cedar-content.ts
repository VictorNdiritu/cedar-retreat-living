import livingRoom from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.06.jpeg";
import sittingArea from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.07.jpeg";
import bathroom from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.071.jpeg";
import veranda from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.08.jpeg";
import writingNook from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.081.jpeg";
import bedroom from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.083.jpeg";
import gardenPatio from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.084.jpeg";
import bathroomVanity from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.09.jpeg";
import familyMoment from "@/assets/media/WhatsApp Image 2026-11-23 at 17.50.096.jpeg";

export const cedarPhotos = {
  hero: {
    src: familyMoment,
    alt: "Two older adults enjoying a conversation on a garden veranda",
  },
  livingRoom: {
    src: livingRoom,
    alt: "A comfortable Cedar Retreat room with a bed and sitting area",
  },
  sittingArea: {
    src: sittingArea,
    alt: "A bright room with space to sit and relax",
  },
  bathroom: {
    src: bathroom,
    alt: "A spacious bathroom with a walk-in shower",
  },
  veranda: {
    src: veranda,
    alt: "A shaded veranda beside the garden",
  },
  writingNook: {
    src: writingNook,
    alt: "A writing desk beside a window",
  },
  bedroom: {
    src: bedroom,
    alt: "A bedroom with a comfortable bed and seating",
  },
  gardenPatio: {
    src: gardenPatio,
    alt: "Outdoor seating among the trees and garden plants",
  },
  bathroomVanity: {
    src: bathroomVanity,
    alt: "A bathroom vanity with twin sinks",
  },
} as const;

export const cedarGallery = [
  { title: "Room to settle in", ...cedarPhotos.livingRoom },
  { title: "A place to pause", ...cedarPhotos.sittingArea },
  { title: "A bright, quiet corner", ...cedarPhotos.writingNook },
  { title: "A comfortable bedroom", ...cedarPhotos.bedroom },
  { title: "A veranda beside the garden", ...cedarPhotos.veranda },
  { title: "Time outdoors", ...cedarPhotos.gardenPatio },
  { title: "Bathroom", ...cedarPhotos.bathroom },
  { title: "Bathroom vanity", ...cedarPhotos.bathroomVanity },
  { title: "A moment together", ...cedarPhotos.hero },
] as const;

export const cedarVideos = [
  {
    title: "A look at Cedar Retreat",
    src: "https://res.cloudinary.com/o0dssxuo/video/upload/v1795551300/WhatsApp_Video_2026-11-23_at_17.50.093.mp4",
    poster: cedarPhotos.hero.src,
  },
  {
    title: "Another view of Cedar Retreat",
    src: "https://res.cloudinary.com/o0dssxuo/video/upload/v1795551327/WhatsApp_Video_2026-11-23_at_17.50.094.mp4",
    poster: cedarPhotos.veranda.src,
  },
] as const;

export const cedarNavigation = [
  { key: "home", label: "Home", to: "/" },
  { key: "about", label: "About", to: "/about" },
  { key: "living", label: "Living options", to: "/living" },
  { key: "activities", label: "Activities", to: "/activities" },
  { key: "resources", label: "Resources", to: "/resources" },
  { key: "media", label: "Media", to: "/media" },
  { key: "contact", label: "Contact", to: "/contact" },
] as const;

export const cedarContact = {
  email: "info@cedarretreat.org",
  phoneNumber: "+254 185 424 632",
  phoneLink: "+254185424632",
  whatsappLink: "254185424632",
  location: "Nanyuki, Kenya — Beneath Mount Kenya",
  googleMapsUrl: "https://share.google/854sPKVsVVkcymR3s",
} as const;

export const cedarFaqs = [
  {
    question: "What accommodation options are available at Cedar Retreat Nanyuki?",
    answer:
      "Cedar Retreat offers thoughtfully designed private residences including Single Ensuite Cottages, One-Bedroom Cottages, and Signature Rondavel Cottages—each blending into mature gardens and indigenous trees while providing modern comforts and personalized services.",
  },
  {
    question: "What wellness and healthcare services are available on site?",
    answer:
      "Residents enjoy a heated swimming pool for relaxation, hydrotherapy, and low-impact exercise, alongside a comprehensive wellness centre offering physiotherapy, fitness programmes, mobility support, massage therapy, health education, and preventative wellness. Regular wellness assessments, daily nursing support, weekly doctor clinics, and emergency response arrangements provide complete peace of mind.",
  },
  {
    question: "Can family and grandchildren visit and stay within the community?",
    answer:
      "Yes. Family remains at the heart of life at Cedar Retreat. Dedicated family guest accommodation allows children, grandchildren, relatives, and friends to stay comfortably within the community, supported by children's play areas, family gathering spaces, and outdoor recreation facilities.",
  },
  {
    question: "What is there to do in and around Nanyuki?",
    answer:
      "Residents enjoy easy access to golf courses, social clubs, nature trails, and equestrian facilities, plus excursions to Ol Pejeta Conservancy, Lewa Wildlife Conservancy, Solio Ranch, Ngare Ndare Forest, Mount Kenya National Park, and Samburu National Reserve. Nanyuki town also offers banking, shopping centres, pharmacies, restaurants, and healthcare.",
  },
  {
    question: "How accessible is Cedar Retreat for international residents and visiting family?",
    answer:
      "Nanyuki Airstrip provides convenient flights to Nairobi and beyond, with international travel readily accessible through Nairobi's major airports. Nanyuki itself is home to a vibrant international community of expatriates, conservation professionals, entrepreneurs, and retirees.",
  },
  {
    question: "How can we arrange a visit or request more information?",
    answer:
    "You can email us at info@cedarretreat.org, call +254 185 424 632, or use the Plan a Visit form on our Contact page to message us via WhatsApp.",
  },
] as const;