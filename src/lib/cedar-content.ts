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
    alt: "A comfortable Anderson Gardens room with a bed and sitting area",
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
    title: "A look at Anderson Gardens",
    src: "https://res.cloudinary.com/o0dssxuo/video/upload/v1795551300/WhatsApp_Video_2026-11-23_at_17.50.093.mp4",
    poster: cedarPhotos.hero.src,
  },
  {
    title: "Another view of Anderson Gardens",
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
    question: "What accommodation options are available at Anderson Gardens Nanyuki?",
    answer:
      "Anderson Gardens offers thoughtfully designed private residences including Single Ensuite Cottages, One-Bedroom Cottages, and Signature Rondavel Cottages—each blending into mature gardens and indigenous trees while providing modern comforts and personalized services.",
  },
  {
    question: "What wellness and healthcare services are available on site?",
    answer:
      "Residents enjoy a heated swimming pool for relaxation, hydrotherapy, and low-impact exercise, alongside a comprehensive wellness centre offering physiotherapy, fitness programmes, mobility support, massage therapy, health education, and preventative wellness. Regular wellness assessments and emergency response arrangements provide complete peace of mind.",
  },
  {
    question: "Can family and grandchildren visit and stay within the community?",
    answer:
      "Yes. Family remains at the heart of life at Anderson Gardens. Dedicated family guest accommodation allows children, grandchildren, relatives, and friends to stay comfortably within the community, supported by children's play areas, family gathering spaces, and outdoor recreation facilities.",
  },
  {
    question: "What is there to do in and around Nanyuki?",
    answer:
      "Residents enjoy easy access to golf courses, social clubs, nature trails, and equestrian facilities, plus excursions to Ol Pejeta Conservancy, Lewa Wildlife Conservancy, Solio Ranch, Ngare Ndare Forest, Mount Kenya National Park, and Samburu National Reserve. Nanyuki town also offers banking, shopping centres, pharmacies, restaurants, and healthcare.",
  },
  {
    question: "How accessible is Anderson Gardens for international residents and visiting family?",
    answer:
      "Nanyuki Airstrip provides convenient flights to Nairobi and beyond, with international travel readily accessible through Nairobi's major airports. Nanyuki itself is home to a vibrant international community of expatriates, conservation professionals, entrepreneurs, and retirees.",
  },
  {
    question: "How can we arrange a visit or request more information?",
    answer:
      "You can email us at info@cedarretreat.org, call +254 185 424 632, or use the Plan a Visit form on our Contact page.",
  },
  {
    question: "Can I legally live in Kenya?",
    answer:
      "Yes. Foreign nationals can live in Kenya provided they have the appropriate immigration status, visa or residence permit for their circumstances. The correct option depends on factors such as nationality, length of stay, income and intended activities. For example, Kenya's Class K Ordinary Resident Permit has specific eligibility requirements, including an age requirement of at least 35 and an assured annual income of at least USD 24,000. We recommend reviewing the official immigration requirements and seeking independent immigration advice before making relocation arrangements.",
  },
  {
    question: "What happens if I become unwell?",
    answer:
      "Anderson Gardens is designed around independent living, comfort and wellbeing. However, independent living is different from residential nursing or hospital care. Before moving in, prospective residents should discuss their healthcare requirements with our team to understand the support arrangements available, external healthcare providers, emergency procedures and any associated costs. Residents should also maintain access to appropriate medical care and emergency contacts.",
  },
  {
    question: "Will my insurance cover me?",
    answer:
      "Insurance policies differ, particularly when it comes to long-term stays outside your home country. We recommend contacting your insurance provider before relocating to confirm in writing that your policy covers: long-term residence in Kenya; routine and emergency medical treatment; hospitalisation and specialist care; and medical evacuation and repatriation, where applicable. Anderson Gardens can help prospective residents understand the accommodation arrangements, but insurance eligibility and coverage must be confirmed directly with the insurer.",
  },
  {
    question: "What does the monthly fee include?",
    answer:
      "Monthly fees depend on the accommodation selected and the services included in the applicable residence package. Before making a commitment, prospective residents receive information about the applicable charges and what is covered. This includes clarification of accommodation, meals, housekeeping, utilities, wellness facilities, activities and any additional services that may attract separate fees. We encourage prospective residents to request a detailed breakdown before signing an agreement.",
  },
  {
    question: "How accessible is the property?",
    answer:
      "Anderson Gardens aims to provide a comfortable living environment for older adults who value independence. Accessibility can vary between residences and shared facilities. We encourage prospective residents to arrange a property visit to assess pathways, steps, entrances, bathroom layouts and other features relevant to their mobility. Where adaptations are needed, these should be discussed with our team before confirming accommodation.",
  },
  {
    question: "How do family visits work?",
    answer:
      "Family connections are an important part of life at Anderson Gardens. The community provides dedicated family guest accommodation, allowing children, grandchildren and friends to visit and stay within the community. Guest accommodation is subject to availability and booking arrangements. Any applicable accommodation charges and visitor policies can be confirmed with our team before arrival.",
  },
  {
    question: "What happens if my needs change?",
    answer:
      "Anderson Gardens is designed for independent living, where residents can maintain their privacy, independence and personal routines. If your health, mobility or daily support requirements change, we encourage you and your family to discuss the situation with our management team. Together, we can review the available arrangements and determine whether the community remains suitable for your needs. Anderson Gardens is not a substitute for specialist nursing or residential medical care.",
  },
  {
    question: "How secure and dependable is daily life?",
    answer:
      "Anderson Gardens aims to provide a professionally managed residential environment where residents can enjoy comfort, privacy and peace of mind. Prospective residents are encouraged to enquire about the property's security arrangements, on-site management, access procedures, utilities, internet connectivity, emergency response arrangements and continuity plans. These details can be discussed and demonstrated during a personal property visit.",
  },
] as const;