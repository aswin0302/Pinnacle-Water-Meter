/* Content for the four solution pages (rendered by components/SolutionPage.jsx).
   Copy carried over from the original pages. */
import {
  Building2,
  Gauge,
  Droplets,
  Radio,
  BarChart3,
  Layers,
  Plug,
  Hand,
  LineChart,
  Factory,
  Hotel,
  House,
  Wrench,
  Eye,
  ClipboardList,
  MonitorSmartphone,
  Database,
  UtensilsCrossed,
  BedDouble,
  Landmark,
  Warehouse,
} from "lucide-react";

export const apartments = {
  hero: {
    crumb: "Apartments",
    eyebrow: "Smart water management",
    title: "Smarter water management for",
    hl: "apartments.",
    lead:
      "Simplify water consumption management across apartment communities with smart metering solutions designed for better visibility, accurate readings and efficient operations.",
    primary: { label: "Request a consultation", to: "/contact" },
    points: ["Designed for modern residential communities", "Unit-wise monitoring"],
    image: "images/apartments-building.png",
    alt: "Modern residential apartment complex",
    chip: { icon: Building2, title: "Smart water management", text: "For apartment communities" },
  },
  challenge: {
    eyebrow: "The challenges",
    title: "Understanding water management challenges in",
    hl: "apartments.",
    lead:
      "Managing water consumption across multiple residential units can create operational challenges for property managers and residents.",
    items: [
      { icon: ClipboardList, title: "Manual billing issues", text: "Manual meter readings and calculations can make apartment water billing time-consuming and difficult to manage." },
      { icon: Droplets, title: "Water wastage", text: "Limited visibility into consumption patterns can make it harder to identify unnecessary water usage." },
      { icon: Eye, title: "Lack of visibility", text: "Without accessible consumption data, monitoring water usage across multiple units becomes challenging." },
    ],
  },
  solution: {
    eyebrow: "The solution",
    title: "A smarter way to manage",
    hl: "water in apartments.",
    lead:
      "Pinnacle smart water metering solutions help apartment communities improve water consumption visibility with modern metering technology. Simplify monitoring across residential units and support more informed water management.",
    points: [
      { title: "Accurate measurement", text: "Ultrasonic metering technology measures water consumption without moving parts." },
      { title: "Unit-wise monitoring", text: "Support water consumption monitoring across individual residential units." },
      { title: "Better usage visibility", text: "Make water consumption information easier to access and understand." },
    ],
    link: { label: "Explore smart water meters", to: "/products" },
  },
  capabilities: {
    eyebrow: "Smart metering capabilities",
    title: "Features designed for",
    hl: "modern apartments.",
    lead:
      "Smart metering capabilities that support better water consumption measurement and management across residential communities.",
    items: [
      { icon: Gauge, title: "Ultrasonic measurement", text: "Measure water consumption using ultrasonic technology without moving parts." },
      { icon: Building2, title: "Unit-wise monitoring", text: "Organise consumption information for individual residential units." },
      { icon: Radio, title: "Remote reading", text: "Access meter readings remotely where the supported communication system is available." },
      { icon: Layers, title: "Multi-unit management", text: "Support organised water metering across multiple apartments and residential buildings." },
      { icon: BarChart3, title: "Consumption insights", text: "Use available meter readings to understand water consumption patterns." },
      { icon: Plug, title: "Flexible integration", text: "Explore communication and system integration options based on project requirements." },
    ],
  },
  extra: {
    type: "process",
    eyebrow: "How it works",
    title: "Simple steps towards",
    hl: "smarter water management.",
    lead:
      "A straightforward approach to measuring and accessing water consumption information across apartment communities.",
    items: [
      { icon: Wrench, title: "Install smart meters", text: "Smart water meters are installed at the designated water measurement points across residential units." },
      { icon: Gauge, title: "Measure consumption", text: "Ultrasonic metering technology measures water consumption at each installed metering point." },
      { icon: MonitorSmartphone, title: "Access meter readings", text: "Access available meter readings through the supported reading and communication system." },
    ],
  },
  benefits: {
    eyebrow: "Why choose Pinnacle",
    title: "Smarter water management.",
    hl: "Better communities.",
    lead: "Bring greater clarity and convenience to water consumption management across your residential community.",
    items: [
      { title: "Improved measurement", text: "Ultrasonic technology provides a modern approach to measuring water consumption." },
      { title: "Organised monitoring", text: "Support structured water consumption monitoring across individual residential units." },
      { title: "Better decision making", text: "Use available consumption information to support informed water management decisions." },
      { title: "Residential convenience", text: "Support a more organised approach to water consumption management for residents." },
    ],
  },
  cta: {
    eyebrow: "Smarter water management",
    title: "Make water management simpler for your community.",
    lead: "Explore smart water metering solutions designed to support organised monitoring and better visibility across apartment communities.",
  },
};

export const villas = {
  hero: {
    crumb: "Villas",
    eyebrow: "Smart water management",
    title: "Smarter water management for",
    hl: "modern villas.",
    lead:
      "Bring greater visibility to water consumption with smart metering solutions designed for modern private villas and residential properties.",
    primary: { label: "Talk to our team", to: "/contact" },
    points: ["Accurate measurement", "Convenient reading access"],
    image: "images/indian-villa.jpg",
    alt: "Modern Indian residential villa",
    chip: { icon: House, title: "Designed for modern living", text: "Private villas & residences" },
  },
  challenge: {
    eyebrow: "The challenge",
    title: "Water management",
    hl: "shouldn't be complicated.",
    lead:
      "Managing water consumption in private villas requires accurate measurement and convenient access to meter readings.",
    items: [
      { icon: Hand, title: "Manual meter readings", text: "Traditional meter reading can require physical access to the meter, making regular monitoring less convenient." },
      { icon: Eye, title: "Limited consumption visibility", text: "Without accessible meter readings, understanding water usage patterns can become difficult." },
      { icon: LineChart, title: "Consumption tracking", text: "Keeping track of water consumption over time requires a more organised approach to meter data." },
    ],
  },
  solution: {
    eyebrow: "The Pinnacle solution",
    title: "Better visibility.",
    hl: "Smarter water decisions.",
    lead:
      "Pinnacle smart water metering solutions help villa owners and property managers measure water consumption with greater accuracy and access meter readings through supported reading systems.",
    points: [
      "Accurate water consumption measurement",
      "Convenient access to meter readings where supported",
      "Better visibility into residential water usage",
    ],
    link: { label: "Explore our products", to: "/products" },
  },
  capabilities: {
    eyebrow: "Built for modern living",
    title: "Smart capabilities.",
    hl: "Practical benefits.",
    lead: "Explore the capabilities that support more organised water consumption measurement and monitoring in villas.",
    items: [
      { icon: Gauge, title: "Ultrasonic measurement", text: "Measure water consumption using ultrasonic metering technology." },
      { icon: Radio, title: "Convenient meter reading", text: "Access meter readings remotely where supported by the selected communication system." },
      { icon: BarChart3, title: "Consumption insights", text: "Use available meter data to understand water consumption patterns over time." },
    ],
  },
  extra: {
    type: "process",
    eyebrow: "Simple and effective",
    title: "From measurement",
    hl: "to better understanding.",
    lead: "A straightforward approach to measuring water consumption and accessing meter readings.",
    items: [
      { icon: Gauge, title: "Water measurement", text: "The smart meter measures water consumption using ultrasonic technology." },
      { icon: Database, title: "Data collection", text: "Meter readings are recorded for consumption tracking and reference." },
      { icon: Radio, title: "Reading access", text: "Access readings through the supported communication system, where available." },
      { icon: LineChart, title: "Usage understanding", text: "Use available meter data to better understand water consumption over time." },
    ],
  },
  benefits: {
    eyebrow: "Why choose Pinnacle",
    title: "Designed around",
    hl: "your property.",
    lead: "Make water consumption measurement a more organised part of managing your villa with Pinnacle smart metering solutions.",
    items: [
      { title: "Accurate measurement", text: "Measure water consumption with ultrasonic metering technology." },
      { title: "Convenient reading access", text: "Access meter readings through supported remote reading systems, where available." },
      { title: "Better usage visibility", text: "Refer to available consumption data to understand water usage over time." },
      { title: "Residential applications", text: "Explore metering options suited to individual villas and residential properties." },
    ],
  },
  cta: {
    eyebrow: "Let's make water management smarter",
    title: "Ready for smarter water management?",
    lead: "Talk to our team to explore smart water metering solutions for your villa or residential property.",
  },
};

export const hotels = {
  hero: {
    crumb: "Hotels",
    eyebrow: "Smart water management",
    title: "Smarter water management for",
    hl: "modern hospitality.",
    lead:
      "Support efficient water management across hotels and hospitality properties with accurate measurement and better visibility into water consumption.",
    primary: { label: "Talk to our team", to: "/contact" },
    points: ["Rooms, kitchens & laundry", "Remote reading where configured"],
    image: "images/hotel-building.jpg",
    alt: "Modern luxury hotel building",
    chip: { icon: Hotel, title: "Hospitality properties", text: "Rooms, kitchens & service areas" },
  },
  challenge: {
    eyebrow: "The challenge",
    title: "Every guest experience",
    hl: "depends on water.",
    lead:
      "Hotels rely on water across guest rooms, kitchens, laundry facilities and common areas. Understanding consumption across these operations can be challenging.",
    items: [
      { icon: Building2, title: "Multiple consumption areas", text: "Water is used across different hotel facilities, making consumption difficult to review in one place." },
      { icon: Gauge, title: "Manual meter readings", text: "Depending on manual meter readings can make regular consumption reviews time-consuming." },
      { icon: Droplets, title: "Limited usage visibility", text: "Without accessible consumption information, reviewing water usage patterns can be difficult." },
    ],
  },
  solution: {
    eyebrow: "The Pinnacle solution",
    title: "Better water insights.",
    hl: "Smarter hotel operations.",
    lead:
      "Pinnacle Smart Water Meters help hospitality properties measure water consumption and access meter readings through supported reading systems.",
    points: [
      "Ultrasonic water measurement",
      "Remote reading support where configured",
      "Accessible consumption information",
    ],
    link: { label: "Discover our smart meters", to: "/products" },
  },
  capabilities: {
    eyebrow: "Smart metering capabilities",
    title: "Designed for the",
    hl: "demands of hospitality.",
    lead:
      "Practical smart metering capabilities that support water measurement and consumption visibility across hospitality properties.",
    items: [
      { icon: Gauge, title: "Ultrasonic measurement", text: "Measure water consumption using ultrasonic metering technology." },
      { icon: Radio, title: "Remote reading support", text: "Access meter readings remotely when a compatible communication system is configured." },
      { icon: BarChart3, title: "Consumption tracking", text: "Review available water consumption information to understand usage patterns." },
    ],
  },
  extra: {
    type: "applications",
    eyebrow: "Where it fits",
    title: "Water management across",
    hl: "every hospitality space.",
    lead: "Support water measurement across different facilities within hotels and hospitality properties.",
    feature: {
      tag: "Hotel facilities",
      title: "One property. Multiple water needs.",
      text: "From guest accommodation to service areas, water measurement plays an important role throughout hotel operations.",
    },
    items: [
      { icon: BedDouble, title: "Guest accommodation", text: "Support water measurement across guest rooms and residential-style accommodation areas." },
      { icon: UtensilsCrossed, title: "Kitchens & laundry", text: "Measure water consumption in food preparation and laundry facilities." },
      { icon: Building2, title: "Common & service areas", text: "Include shared facilities and operational spaces in water measurement planning." },
    ],
  },
  benefits: {
    eyebrow: "Why Pinnacle",
    title: "Make every",
    hl: "reading count.",
    lead:
      "Bring greater visibility to water consumption and support informed water management decisions across your hospitality property.",
    items: [
      { title: "Accurate water measurement", text: "Ultrasonic technology supports accurate measurement of water consumption." },
      { title: "Improved usage visibility", text: "Access available consumption information to better understand water usage patterns." },
      { title: "Support for smarter decisions", text: "Use meter readings and consumption information to support operational planning." },
      { title: "Flexible reading options", text: "Support remote meter reading when compatible communication systems are configured." },
    ],
  },
  cta: {
    eyebrow: "Let's build smarter water management",
    title: "Ready to rethink water management?",
    lead:
      "Discover how Pinnacle Smart Water Meters can support better water measurement and consumption visibility across your hospitality property.",
  },
};

export const industries = {
  hero: {
    crumb: "Industries",
    eyebrow: "Smart water management",
    title: "Intelligent water management for",
    hl: "modern industries.",
    lead:
      "Improve visibility into water consumption with smart metering solutions designed for industrial facilities and commercial operations.",
    primary: { label: "Talk to our team", to: "/contact" },
    points: ["Industrial & commercial sites", "Consumption tracking"],
    image: "images/industrial-facility.jpg",
    alt: "Modern industrial facility",
    chip: { icon: Factory, title: "Built for industry", text: "Facilities & commercial operations" },
  },
  challenge: {
    eyebrow: "Industrial water management",
    title: "Understanding water.",
    hl: "Managing operations.",
    lead:
      "Industrial facilities need reliable water measurement and better access to consumption information to support everyday operations.",
    items: [
      { icon: Gauge, tag: "Measurement", title: "Monitoring water consumption", text: "Understanding water usage across industrial facilities can be challenging without accessible and accurate meter readings." },
      { icon: Eye, tag: "Visibility", title: "Accessing meter readings", text: "Traditional reading processes may require physical access to meters across large industrial properties." },
      { icon: LineChart, tag: "Tracking", title: "Understanding usage patterns", text: "Organised meter data helps industrial teams review consumption patterns over time." },
    ],
  },
  solution: {
    eyebrow: "The Pinnacle solution",
    title: "Smarter measurement.",
    hl: "Greater water visibility.",
    lead:
      "Pinnacle smart water metering solutions support industrial facilities with accurate water consumption measurement and convenient access to meter readings through supported systems.",
    points: [
      "Ultrasonic water measurement technology",
      "Meter reading access where supported",
      "Consumption data for usage tracking",
    ],
    link: { label: "Discover our products", to: "/products" },
  },
  capabilities: {
    eyebrow: "Built for industrial applications",
    title: "Technology that",
    hl: "measures with precision.",
    lead:
      "Explore the core capabilities of Pinnacle smart water meters for industrial water measurement and consumption tracking.",
    items: [
      { icon: Gauge, title: "Ultrasonic measurement", text: "Measure water consumption using ultrasonic metering technology." },
      { icon: Radio, title: "Remote reading support", text: "Access meter readings remotely where supported by the selected communication system." },
      { icon: BarChart3, title: "Consumption tracking", text: "Refer to available meter data to understand water consumption patterns over time." },
    ],
  },
  extra: {
    type: "applications",
    eyebrow: "Industries we serve",
    title: "Water measurement across",
    hl: "industrial environments.",
    lead:
      "Explore potential applications for smart water metering across different industrial and commercial environments.",
    feature: {
      tag: "Industrial facilities",
      title: "Manufacturing facilities",
      text: "Support water consumption measurement across manufacturing and production sites.",
    },
    items: [
      { icon: Building2, title: "Commercial complexes", text: "Measure water consumption across commercial properties." },
      { icon: Warehouse, title: "Industrial campuses", text: "Organise meter reading access across large industrial properties." },
      { icon: Landmark, title: "Infrastructure projects", text: "Explore suitable metering solutions for infrastructure developments." },
    ],
  },
  benefits: {
    eyebrow: "Why choose Pinnacle",
    title: "Make every",
    hl: "reading count.",
    lead: "Bring a more organised approach to industrial water measurement with smart metering solutions from Pinnacle.",
    items: [
      { title: "Accurate water measurement", text: "Measure consumption using ultrasonic metering technology." },
      { title: "Convenient reading access", text: "Access meter readings through supported remote reading systems, where available." },
      { title: "Consumption visibility", text: "Refer to available meter data to understand water usage patterns over time." },
      { title: "Flexible applications", text: "Explore metering options for different industrial and commercial environments." },
    ],
  },
  cta: {
    eyebrow: "Smarter water management starts here",
    title: "Ready to transform your water management?",
    lead:
      "Connect with our team to explore smart water metering solutions for your industrial facility or commercial property.",
  },
};
