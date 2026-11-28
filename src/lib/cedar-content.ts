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
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Living options", to: "/living" },
  { label: "Activities", to: "/activities" },
  { label: "Resources", to: "/resources" },
  { label: "Media", to: "/media" },
  { label: "Contact", to: "/contact" },
] as const;

export const cedarContact = {
  phoneNumber: "+254 185 424 632",
  phoneLink: "+254185424632",
  whatsappLink: "254185424632",
  email: "info@cedarretreat.org",
  location: "Nanyuki, Kenya",
} as const;

export const cedarFaqs = [
  {
    question: "Who is Cedar Retreat Nanyuki designed for?",
    answer:
      "Cedar Retreat welcomes active adults looking for comfort, independence, wellbeing, and meaningful connection in a professionally managed community beneath Mount Kenya.",
  },
  {
    question: "What accommodation options are available?",
    answer:
      "Cedar Retreat offers Single Ensuite Cottages, One-Bedroom Cottages, and Signature Rondavel Cottages. Residents can make their private residence feel personal while enjoying the community's shared spaces and gardens.",
  },
  {
    question: "What wellness and daily support is available?",
    answer:
      "The supplied programme includes a heated pool, a wellness centre with physiotherapy, fitness programmes, mobility support, massage therapy, health education, and preventative wellness services. Daily nursing support and weekly doctor clinics are also part of the offering.",
  },
  {
    question: "How can residents access healthcare?",
    answer:
      "Cedar Retreat coordinates access to medical professionals and is close to healthcare facilities in Nanyuki. The team can discuss the available arrangements with residents and families directly.",
  },
  {
    question: "Can family and friends stay or visit?",
    answer:
      "Family remains central to life at Cedar Retreat. The community includes family guest accommodation, gathering spaces, children's play areas, and outdoor recreation for multi-generational visits.",
  },
  {
    question: "How can we arrange a visit or ask about availability?",
    answer:
      "Call +254 185 424 632, email info@cedarretreat.org, or send a WhatsApp enquiry. The team can help arrange a personal visit for you and your family.",
  },
] as const;