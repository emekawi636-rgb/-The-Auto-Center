import {
  Award,
  CarFront,
  CircleSlash,
  ClipboardCheck,
  Droplets,
  Flame,
  Gauge,
  Repeat,
  Search,
  Settings2,
  ShieldCheck,
  Snowflake,
  Timer,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const business = {
  name: "The Auto Center",
  legalName: "The Auto Center",
  tagline: "Auto Repair & Tire Service",
  phone: "3174095377",
  phoneDisplay: "(317) 409-5377",
  email: "service@theautocenterindy.com",
  address: {
    street: "7006 Southeastern Avenue",
    city: "Indianapolis",
    region: "IN",
    postalCode: "46239",
    country: "US",
  },
  geo: { lat: 39.7245926, lng: -86.0443342 },
  hours: {
    monday: "8:00 AM – 5:00 PM",
    tuesday: "8:00 AM – 5:00 PM",
    wednesday: "8:00 AM – 5:00 PM",
    thursday: "8:00 AM – 5:00 PM",
    friday: "8:00 AM – 5:00 PM",
    saturday: "Closed",
    sunday: "Closed",
  },
  rating: 4.9,
  reviewCount: 673,
  facebook: "https://www.facebook.com/profile.php?id=100075928717741",
  gbpUrl:
    "https://www.google.com/maps/place/THE+AUTO+CENTER/@39.7245926,-86.0443342",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=7006+Southeastern+Ave%2C+Indianapolis%2C+IN+46239",
  owner: "Greg Hearl",
  neighborhood: "Five Points",
  established: "H.A. Waterman building",
  siteUrl: "https://www.theautocenterindy.com",
} as const;

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;

export const stats = [
  { value: 12000, suffix: "+", label: "Vehicles Serviced" },
  { value: 600, suffix: "+", label: "Five-Star Reviews" },
  { value: 4.9, suffix: "\u2605", label: "Google Rating", decimals: 1 },
  { value: 20, suffix: "+", label: "Years Experience" },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  features: string[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  popular?: boolean;
};

const step = (title: string, text: string) => ({ title, text });

export const services: Service[] = [
  {
    slug: "oil-change",
    name: "Oil Change & Fluid Services",
    short: "Premium synthetic & conventional oil changes, filters, and full fluid checks to keep your engine running clean.",
    description:
      "Regular oil changes are the single most important part of preventative maintenance. At The Auto Center, we perform factory-spec oil and filter changes for every make and model — domestic or foreign — and inspect all of your vehicle's fluids so nothing gets overlooked.",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1600",
    alt: "Car on a lift during an oil change service in Indianapolis",
    features: [
      "Synthetic & conventional oil options",
      "Premium filter included",
      "Multi-point fluid level inspection",
      "Complimentary safety inspection",
      "All makes & models",
    ],
    process: [
      step("Inspection", "We document your current oil level, condition, and mileage before we begin."),
      step("Service", "Engine oil and filter are replaced to exact factory specifications."),
      step("Fluid Check", "Brake, coolant, power steering, and washer fluids are topped off."),
      step("Road-Ready", "You receive a digital summary of the service and any future recommendations."),
    ],
    faqs: [
      {
        question: "How often should I change my oil?",
        answer:
          "Most modern vehicles are good for 5,000–7,500 miles on synthetic oil. We check your owner's manual spec and recommend a schedule based on how you drive.",
      },
      {
        question: "Do you use synthetic or conventional oil?",
        answer:
          "Both. We'll recommend the correct oil for your engine and climate — synthetic is best for newer vehicles and extreme temperatures.",
      },
    ],
    popular: true,
  },
  {
    slug: "brake-repair",
    name: "Brake Repair & Replacement",
    short: "Pads, rotors, calipers, and full brake system service for confident, quiet stopping.",
    description:
      "Your brakes are your vehicle's most critical safety system. Our technicians diagnose and repair brakes with precision — from pads and rotors to calipers, lines, and fluid flushes — so you stop safely and quietly every time.",
    icon: CircleSlash,
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=1600",
    alt: "New brake rotor and caliper installed on a wheel",
    features: [
      "Brake pad & rotor replacement",
      "Caliper repair & replacement",
      "Brake fluid flush",
      "Brake line inspection",
      "ABS diagnostics",
    ],
    process: [
      step("Road Test", "We evaluate pedal feel, vibration, noise, and stopping distance."),
      step("Teardown & Measure", "Pads, rotors, and calipers are measured against manufacturer spec."),
      step("Replacement", "Worn components are replaced with quality parts."),
      step("Bedding & Test", "We bed the new pads and verify everything before you drive away."),
    ],
    faqs: [
      {
        question: "Why does my brake pedal feel spongy?",
        answer:
          "Spongy pedals usually mean air in the lines or low fluid. It's a safety issue — bring it in and we'll flush the system and inspect for leaks.",
      },
      {
        question: "How long do brake pads last?",
        answer: "Typically 30,000–50,000 miles, but heavy city driving wears them faster. We inspect thickness on every visit.",
      },
    ],
    popular: true,
  },
  {
    slug: "tire-services",
    name: "Tire Services",
    short: "Tire installation, rotation, balancing, and flat repair from the trusted shop in Five Points.",
    description:
      "From new tire installation to rotation, balancing, and flat repairs, The Auto Center keeps you rolling safely. We mount and balance all brands and sizes, inspect tread and pressure, and make honest recommendations on replacements.",
    icon: Repeat,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1600",
    alt: "Vehicle wheel and tire detail",
    features: [
      "New tire installation",
      "Tire rotation",
      "Computerized balancing",
      "Flat tire repair",
      "Tread & pressure inspection",
    ],
    process: [
      step("Assessment", "We check tread depth, wear patterns, pressure, and age of every tire."),
      step("Mount & Balance", "New tires are mounted and computer-balanced for a smooth ride."),
      step("Torque & Test", "Lug nuts are torqued to spec and the vehicle is road-tested."),
    ],
    faqs: [
      {
        question: "How often should I rotate my tires?",
        answer: "Every 5,000–7,500 miles, ideally with every other oil change. Rotation extends tire life and evens out wear.",
      },
      {
        question: "Can a flat tire be repaired?",
        answer: "Most punctures in the tread area can be safely patched. Sidewall damage usually requires replacement — we'll always be straight with you.",
      },
    ],
    popular: true,
  },
  {
    slug: "wheel-alignment",
    name: "Wheel Alignment",
    short: "Precision alignment to correct pulling, uneven wear, and steering issues.",
    description:
      "Misaligned wheels cause uneven tire wear, poor fuel economy, and a drifting steering wheel. Using precision equipment, we set your camber, caster, and toe back to factory spec so your car tracks straight and your tires last longer.",
    icon: Gauge,
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1600",
    alt: "Wheel alignment measurement on a precision machine",
    features: [
      "Computerized 4-wheel alignment",
      "Camber, caster & toe adjustment",
      "Steering wheel centering",
      "Uneven tire wear diagnosis",
      "Suspension component check",
    ],
    process: [
      step("Lift & Sensors", "Sensors are mounted and your vehicle's measurements are captured."),
      step("Compare to Spec", "Measurements are compared to the manufacturer's spec."),
      step("Adjust", "All adjustable angles are set precisely."),
      step("Verify", "Final measurements are verified and saved for your records."),
    ],
    faqs: [
      {
        question: "How often do I need an alignment?",
        answer: "Every 12,000 miles or if you hit a big pothole, notice pulling, or see uneven tire wear.",
      },
      {
        question: "Will alignment fix my shaking steering wheel?",
        answer: "Sometimes. If a recent pothole knocked things out of spec, yes — but shaking can also mean unbalanced tires. We'll diagnose the real cause.",
      },
    ],
    popular: true,
  },
  {
    slug: "engine-diagnostics",
    name: "Engine Diagnostics",
    short: "Advanced computer diagnostics for check engine lights, no-starts, and performance issues.",
    description:
      "Modern vehicles are packed with computers, and the check engine light can mean dozens of things. We use factory-grade diagnostic equipment to read trouble codes, interpret live data, and pinpoint the real issue — so you never pay for parts you don't need.",
    icon: Search,
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&q=80&w=1600",
    alt: "Engine diagnostic scan tool connected under the hood",
    features: [
      "Check engine light diagnosis",
      "No-start & drivability issues",
      "Live data & freeze-frame analysis",
      "Electrical & sensor testing",
      "Clear explanations before repair",
    ],
    process: [
      step("Code Read", "We scan all modules and record every fault code."),
      step("Verify", "We confirm the actual cause — not just the code — with live data and component tests."),
      step("Explain", "You get a clear, honest explanation and an accurate estimate."),
      step("Repair", "Only approved work is performed, with your written authorization."),
    ],
    faqs: [
      {
        question: "My check engine light is on — should I worry?",
        answer: "A flashing light means urgent — stop driving. A steady light should be diagnosed promptly to avoid bigger, costlier damage.",
      },
      {
        question: "Do you charge for diagnostics?",
        answer: "Yes, we charge a diagnostic fee for the time and equipment — and that fee is applied to the repair if you approve it with us.",
      },
    ],
    popular: true,
  },
  {
    slug: "engine-repair",
    name: "Engine Repair",
    short: "Complete engine repair services — from minor component replacement to full rebuilds.",
    description:
      "Whether it's a misfire, oil leak, overheating, or a more serious failure, our experienced technicians handle engine repair on every make and model. We source quality parts, stand behind our work, and get you back on the road.",
    icon: Flame,
    image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=1600",
    alt: "Engine bay under repair",
    features: [
      "Engine component replacement",
      "Timing belts & chains",
      "Oil & coolant leak repair",
      "Overheating diagnosis",
      "Head gasket service",
    ],
    process: [
      step("Diagnosis", "Full evaluation of the failure and its root cause."),
      step("Estimate", "Transparent, itemized estimate before any work begins."),
      step("Repair", "Precision repair using quality parts and factory procedures."),
      step("Test Drive", "Extended road test to confirm the repair before delivery."),
    ],
    faqs: [
      {
        question: "Is it cheaper to rebuild or replace my engine?",
        answer: "It depends on the vehicle and the failure. We'll give you an honest cost comparison so you can decide with confidence.",
      },
    ],
  },
  {
    slug: "transmission-repair",
    name: "Transmission Repair",
    short: "Transmission service, diagnostics, and repair for smooth, dependable shifting.",
    description:
      "Transmissions are complex — but they don't always need a rebuild. From fluid services to solenoid and clutch repairs, we diagnose exactly what's wrong and fix it right the first time.",
    icon: Settings2,
    image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&q=80&w=1600",
    alt: "Transmission service under a vehicle",
    features: [
      "Transmission fluid service",
      "Slipping & shifting diagnostics",
      "Solenoid & sensor repair",
      "Clutch service",
      "Cooler flush",
    ],
    process: [
      step("Diagnosis", "Computer scan, fluid inspection, and road test."),
      step("Plan", "We explain exactly what's failing and your options."),
      step("Service", "Fluid services or component repair performed to spec."),
      step("Verify", "Road test confirms smooth, correct shifting."),
    ],
    faqs: [
      {
        question: "What are signs my transmission needs service?",
        answer: "Delayed or harsh shifting, slipping, whining, shuddering, or a burning smell are all signs to have it checked promptly.",
      },
    ],
  },
  {
    slug: "suspension",
    name: "Suspension & Steering",
    short: "Struts, shocks, ball joints, control arms, and steering system repair for a smooth, stable ride.",
    description:
      "A worn suspension ruins ride quality, tires, and safety. We inspect and repair struts, shocks, control arms, tie rods, and steering components — restoring the way your vehicle handles and rides.",
    icon: CarFront,
    image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&q=80&w=1600",
    alt: "Suspension component inspection",
    features: [
      "Struts & shock replacement",
      "Ball joints & control arms",
      "Tie rods & steering repair",
      "Noise & vibration diagnosis",
      "Suspension safety inspections",
    ],
    process: [
      step("Test Drive", "We feel exactly what you're describing."),
      step("Lift Inspection", "Every bushing, joint, and component is checked for play."),
      step("Repair", "Worn parts are replaced with quality components."),
      step("Alignment", "We recommend alignment after suspension work to protect your tires."),
    ],
    faqs: [
      {
        question: "How do I know if my shocks are bad?",
        answer: "Bouncy ride, nose-diving under braking, uneven tire wear, or fluid leaking from the shock body are common warning signs.",
      },
    ],
  },
  {
    slug: "battery-electrical",
    name: "Battery & Electrical Repair",
    short: "Battery replacement, charging system testing, and electrical diagnostics for all makes.",
    description:
      "Dead batteries, dim lights, flickering accessories, and no-starts are our specialty. We test the battery, alternator, and starter as a system and repair wiring and electrical faults with precision.",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1551522435-a13afa10f103?auto=format&fit=crop&q=80&w=1600",
    alt: "Battery and electrical system testing",
    features: [
      "Battery replacement & testing",
      "Alternator & starter testing",
      "Parasitic drain diagnosis",
      "Wiring & fuse repair",
      "Premium battery options",
    ],
    process: [
      step("System Test", "Battery, alternator, and starter tested as one system."),
      step("Diagnosis", "Electrical faults traced to their source."),
      step("Repair", "Battery or components replaced and tested under load."),
      step("Verify", "Charging output confirmed before delivery."),
    ],
    faqs: [
      {
        question: "How long should a car battery last?",
        answer: "Most last 3–5 years. Extreme heat and cold shorten lifespan — we test the health of yours every visit.",
      },
    ],
    popular: true,
  },
  {
    slug: "ac-service",
    name: "AC Service & Repair",
    short: "A/C recharge, leak repair, and climate system service to keep you cool all summer.",
    description:
      "Nothing beats an Indiana summer like working air conditioning. We recharge, test, and repair A/C systems — finding leaks and restoring factory-cold performance.",
    icon: Snowflake,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600",
    alt: "Air conditioning service",
    features: [
      "A/C performance testing",
      "Refrigerant recharge",
      "Leak detection & repair",
      "Compressor & condenser service",
      "Cabin air filter replacement",
    ],
    process: [
      step("Performance Test", "Vent temperature and system pressures are measured."),
      step("Diagnose", "Leaks and failing components are located."),
      step("Service", "System repaired and recharged to spec."),
      step("Confirm", "Vent temperature verified ice-cold."),
    ],
    faqs: [
      {
        question: "Why is my A/C blowing warm air?",
        answer: "Usually low refrigerant from a leak. We find and fix the leak rather than just recharging — so it stays fixed.",
      },
    ],
  },
  {
    slug: "inspection",
    name: "Vehicle Inspection",
    short: "Complete multi-point inspections and Indiana state safety inspections.",
    description:
      "Buying a used car? Getting ready for a road trip? Our thorough multi-point inspections cover brakes, tires, suspension, fluids, belts, and more — with a clear digital report and honest recommendations.",
    icon: ClipboardCheck,
    image: "https://images.unsplash.com/photo-1552286450-4a669f880062?auto=format&fit=crop&q=80&w=1600",
    alt: "Technician performing a vehicle inspection",
    features: [
      "Multi-point safety inspection",
      "Pre-purchase inspection",
      "State inspection",
      "Digital report with photos",
      "No-pressure recommendations",
    ],
    process: [
      step("Lift & Lights", "Full walkaround, undercarriage, and under-hood inspection."),
      step("Diagnostics", "Computer scan for pending and stored codes."),
      step("Report", "You get a clear, photo-backed report."),
      step("Decide", "Repairs only happen when you approve them."),
    ],
    faqs: [
      {
        question: "Do you do pre-purchase inspections?",
        answer: "Yes — a smart, low-cost way to know exactly what you're buying before you hand over your money.",
      },
    ],
  },
  {
    slug: "maintenance",
    name: "Preventative Maintenance",
    short: "Tune-ups, filters, belts, and scheduled maintenance to protect your investment.",
    description:
      "Catching small issues before they become expensive repairs is what we do best. We follow your manufacturer's maintenance schedule and keep your vehicle dependable for the long haul.",
    icon: Wrench,
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&q=80&w=1600",
    alt: "Routine preventative maintenance service",
    features: [
      "Scheduled maintenance",
      "Tune-ups & spark plugs",
      "Air & cabin filter service",
      "Belts, hoses & coolant",
      "Battery & wiper checks",
    ],
    process: [
      step("Review", "We review your mileage and maintenance history."),
      step("Inspect", "Key wear items are inspected against spec."),
      step("Service", "Scheduled items completed with quality parts."),
      step("Advise", "We flag anything coming due so there are no surprises."),
    ],
    faqs: [
      {
        question: "Is dealer maintenance required to keep my warranty?",
        answer: "No — as long as services are performed per the schedule and documented, factory warranties remain valid.",
      },
    ],
  },
  {
    slug: "fleet-services",
    name: "Fleet Services",
    short: "Reliable maintenance and repair programs for business fleets and work vehicles.",
    description:
      "Downtime costs you money. The Auto Center offers fleet maintenance programs with scheduled service, priority scheduling, and consistent pricing to keep your vehicles on the road and your business moving.",
    icon: Truck,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1600",
    alt: "Fleet vehicle service",
    features: [
      "Scheduled fleet maintenance",
      "Priority appointment windows",
      "Consistent fleet pricing",
      "Detailed service records",
      "Bilingual service coordination",
    ],
    process: [
      step("Onboard", "We catalog your fleet and maintenance needs."),
      step("Schedule", "Services are planned to minimize downtime."),
      step("Service", "Vehicles are serviced with detailed reporting."),
      step("Report", "You get complete records for compliance and planning."),
    ],
    faqs: [
      {
        question: "Can you handle a mixed fleet of makes?",
        answer: "Absolutely. We service domestic and foreign vehicles of every type — sedans, trucks, and vans.",
      },
    ],
  },
];

export const galleryCategories = [
  "All",
  "Completed Repairs",
  "Tire & Wheel",
  "Diagnostics",
  "Workshop",
  "Vehicles",
] as const;

export type GalleryItem = {
  src: string;
  alt: string;
  category: (typeof galleryCategories)[number];
  title: string;
  tall?: boolean;
};

export const galleryItems: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1200",
    alt: "Vehicle raised on a lift for brake service",
    category: "Completed Repairs",
    title: "Brake System Overhaul",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "New brake rotor and caliper installed",
    category: "Completed Repairs",
    title: "Rotors & Calipers",
  },
  {
    src: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1200",
    alt: "Wheel alignment measurement",
    category: "Tire & Wheel",
    title: "Precision Alignment",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200",
    alt: "Performance wheel and tire detail",
    category: "Tire & Wheel",
    title: "Tire & Wheel Packages",
  },
  {
    src: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&q=80&w=1200",
    alt: "Engine diagnostic scan tool connected",
    category: "Diagnostics",
    title: "Computer Diagnostics",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=1200",
    alt: "Engine bay inspection",
    category: "Diagnostics",
    title: "Engine Health Check",
  },
  {
    src: "https://images.unsplash.com/photo-1727893304219-063d142ce6f3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Technician working in the workshop",
    category: "Workshop",
    title: "Inside Our Shop",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=1200",
    alt: "Technician servicing a vehicle",
    category: "Workshop",
    title: "On the Job",
  },
  {
    src: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&q=80&w=1200",
    alt: "Luxury vehicle in the service bay",
    category: "Vehicles",
    title: "European Performance",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1200",
    alt: "Sedan serviced at the shop",
    category: "Vehicles",
    title: "Daily Drivers",
  },
  {
    src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200",
    alt: "Sports car with fresh tires",
    category: "Vehicles",
    title: "Performance Builds",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=1200",
    alt: "Meticulously detailed vehicle front",
    category: "Workshop",
    title: "Quality Detail",
  },
];

export type Testimonial = {
  quote: string;
  initials: string;
  name: string;
  service: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "These guys do incredible work on vehicles, but are even better people! They got a long-time customer after my first visit.",
    initials: "GM",
    name: "Greg M.",
    service: "Engine Repair",
    rating: 5,
  },
  {
    quote:
      "I thought I'd be out of commission for a day or two, but they had my car back to me within just a few hours. Fair price. Excellent work. THESE GUYS ARE MY MECHANICS IN INDY!!",
    initials: "JC",
    name: "James C.",
    service: "Transmission",
    rating: 5,
  },
  {
    quote:
      "The staff is professional, knowledgeable, and friendly. Repairs completed when promised; estimate was accurate.",
    initials: "MR",
    name: "Mike R.",
    service: "Brake Service",
    rating: 5,
  },
  {
    quote:
      "Greg & Scott were very professional and friendly. They put wheel bearings on my car, front rotors and brakes — the car is quiet and running great!",
    initials: "ST",
    name: "Susan T.",
    service: "Brakes & Bearings",
    rating: 5,
  },
  {
    quote:
      "They diagnosed the issue quickly and explained the repair needed. Their customer service was excellent. I'll definitely be going back and highly recommend them.",
    initials: "DK",
    name: "David K.",
    service: "Engine Diagnostics",
    rating: 5,
  },
  {
    quote:
      "I've been a loyal customer for almost two years now. Mr. Greg is honest & personable, and the team will make sure you get the best treatment and service possible for the best price — domestic or foreign.",
    initials: "AB",
    name: "Amber B.",
    service: "Full Service",
    rating: 5,
  },
  {
    quote:
      "Excellent customer service and work! One of the best experiences I have ever had getting my car fixed. Thank you, Greg!",
    initials: "RP",
    name: "Robert P.",
    service: "Electrical Repair",
    rating: 5,
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "What services does The Auto Center offer?",
    answer:
      "We offer complete auto repair and maintenance: oil changes, brake repair, tire services, wheel alignment, engine diagnostics and repair, transmission service, suspension, battery and electrical repair, A/C service, vehicle inspections, and fleet programs — for domestic and foreign vehicles of every make and model.",
  },
  {
    question: "Where are you located and what are your hours?",
    answer:
      "We're at 7006 Southeastern Avenue in Indianapolis (the Five Points area, in the historic H.A. Waterman building). We're open Monday through Friday, 8:00 AM to 5:00 PM, and closed on weekends.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Walk-ins are welcome, but appointments guarantee your time slot and let us prep parts in advance. Call (317) 409-5377 or book online.",
  },
  {
    question: "Can I get a free estimate?",
    answer:
      "Yes. We provide clear, honest estimates before any work begins. Diagnostic fees, where they apply, are applied to your repair when you approve the work with us.",
  },
  {
    question: "Do you work on all makes and models?",
    answer:
      "Yes. Our technicians work on domestic and imported vehicles — cars, trucks, and SUVs of every brand, including European and Asian models.",
  },
  {
    question: "Do you offer any warranty on repairs?",
    answer:
      "Yes, we stand behind our work with warranties on parts and labor. We'll explain the coverage that applies to your repair before you approve it.",
  },
  {
    question: "My check engine light is on. What should I do?",
    answer:
      "If the light is flashing, stop driving and call us immediately. If it's steady, schedule a diagnostic soon — we use factory-grade scanners to pinpoint the real cause so you never pay for parts you don't need.",
  },
  {
    question: "Do you perform state inspections?",
    answer:
      "Yes, we perform vehicle safety inspections and can handle anything that needs attention to pass.",
  },
  {
    question: "How long will my repair take?",
    answer:
      "It depends on the job. Most maintenance and brake services are same-day. We give you an honest time estimate upfront and many customers have us back on the road within hours.",
  },
  {
    question: "How do I get to the shop?",
    answer:
      "We're at 7006 Southeastern Avenue, at the corner of Southeastern, Troy, and Five Points Road. Get directions on Google Maps or call and we'll guide you in.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  category: string;
  image: string;
  alt: string;
  sections: { heading?: string; body: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "check-engine-light-what-it-really-means",
    title: "Check Engine Light: What It Really Means (And What To Do)",
    excerpt:
      "Don't panic — but don't ignore it either. Here's exactly what a check engine light does and doesn't tell you, and why a proper diagnosis saves you money.",
    date: "2026-07-15",
    readingTime: "5 min read",
    category: "Diagnostics",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&q=80&w=1600",
    alt: "Diagnostic scan tool connected to a vehicle",
    sections: [
      {
        heading: "Steady light vs. flashing light",
        body: "A flashing check engine light means a severe misfire that can damage your catalytic converter — stop driving and call a shop right away. A steady light is less urgent but should still be diagnosed within a week or two. Continuing to drive with a steady light risks turning a $150 sensor into a $1,500 repair.",
      },
      {
        heading: "The code is not the diagnosis",
        body: "A P0420 code doesn't mean 'buy a catalytic converter.' It means the computer suspects an issue with the converter's efficiency — the cause could be a bad O2 sensor, an exhaust leak, or a misfire. That's why our technicians verify the actual cause with live data before recommending any part.",
      },
      {
        heading: "Why free 'code reads' cost you money",
        body: "Many parts stores will read your codes for free, but that readout can send you down a parts-cannon path. A proper diagnostic isolates the root cause. At The Auto Center, our diagnostic fee is applied to your repair, so you're never paying twice.",
      },
    ],
  },
  {
    slug: "tire-rotation-and-balancing-when-and-why",
    title: "Tire Rotation & Balancing: When, Why, and How It Saves You Money",
    excerpt:
      "Two of the cheapest maintenance services on your vehicle — and two of the most overlooked. Here's the schedule and the payoff.",
    date: "2026-06-28",
    readingTime: "4 min read",
    category: "Tires",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1600",
    alt: "Vehicle tire being serviced",
    sections: [
      {
        heading: "Why rotation matters",
        body: "Front tires wear faster than rears because they handle steering, braking, and most of the vehicle's weight. Rotating them every 5,000–7,500 miles evens out that wear, giving you thousands more miles of usable tread — and better handling along the way.",
      },
      {
        heading: "Balancing vs. rotation",
        body: "Rotation moves the tires to different positions; balancing corrects weight distribution on each wheel. If your steering wheel shakes at highway speeds, that's usually a balance issue. Both are quick, affordable, and best done together.",
      },
      {
        heading: "Uneven wear is a clue",
        body: "One tire wearing faster than the others isn't just a tire problem — it's often an alignment or suspension issue. Catching it early protects your tires and your safety. That's why we inspect tread and wear patterns on every visit.",
      },
    ],
  },
  {
    slug: "indiana-summer-car-care-checklist",
    title: "Indiana Summer Car Care Checklist",
    excerpt:
      "90-degree days and long drives put stress on your cooling, A/C, and tires. This pre-summer checklist keeps you from being stranded.",
    date: "2026-05-30",
    readingTime: "6 min read",
    category: "Maintenance",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1600",
    alt: "Vehicle on a sunny summer day",
    sections: [
      {
        heading: "Cooling system",
        body: "Your coolant does double duty in an Indiana summer. We test the coolant condition and concentration, check belts and hoses for cracking, and inspect the radiator cap — a cooling failure at highway speed is one of the most common summer breakdowns.",
      },
      {
        heading: "A/C performance",
        body: "If your A/C is blowing warm, get it checked before a heat wave, not during one. We measure vent temperatures and system pressures to find leaks rather than just topping off refrigerant that will leak again.",
      },
      {
        heading: "Tires and battery",
        body: "Heat increases tire pressure and accelerates tread wear — check pressure monthly and inspect tread depth. Summer heat also shortens battery life. A quick load test tells you whether your battery will survive the season.",
      },
    ],
  },
  {
    slug: "brake-noise-means-they-need-service",
    title: "Brake Noise 101: What Those Sounds Actually Mean",
    excerpt:
      "Squealing, grinding, pulsing, clunking — every brake sound tells a different story. Here's how to read them before it gets expensive.",
    date: "2026-04-18",
    readingTime: "5 min read",
    category: "Brakes",
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=1600",
    alt: "Brake rotor and caliper",
    sections: [
      {
        heading: "Squealing",
        body: "A high-pitched squeal often means your brake pads have worn to their wear indicators — it's a built-in warning that pads are due. It can also be harmless dust or moisture, but if the squeal is consistent, have the pads measured.",
      },
      {
        heading: "Grinding",
        body: "Metal-on-metal grinding means the friction material is gone and the rotor is being damaged. This is the one to take seriously — every mile you drive is wearing away expensive rotor metal. It won't fix itself.",
      },
      {
        heading: "Pulsing or vibration",
        body: "A pulsing brake pedal usually means a warped or unevenly worn rotor. Vibration while braking can also come from suspension issues. Either way, it's worth a measurement against manufacturer spec before it affects safety.",
      },
    ],
  },
  {
    slug: "oil-change-synthetic-vs-conventional",
    title: "Synthetic vs. Conventional Oil: Which Does Your Car Need?",
    excerpt:
      "The short answer is usually synthetic. Here's the honest breakdown of the difference, the cost, and what's actually right for your engine.",
    date: "2026-03-22",
    readingTime: "4 min read",
    category: "Maintenance",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1600",
    alt: "Oil change service",
    sections: [
      {
        heading: "What's the difference?",
        body: "Conventional oil is refined from crude. Synthetic oil is engineered for consistent molecule sizes, which means better high-temperature stability and cold-weather flow. Most engines built in the last 15 years specify synthetic-blend or full synthetic.",
      },
      {
        heading: "What your owner's manual says",
        body: "Your manufacturer's spec is the only opinion that matters. We follow it exactly — the right oil, the right filter, the right interval. Using the wrong oil can void warranty coverage and shorten engine life.",
      },
      {
        heading: "The honest cost math",
        body: "Synthetic costs a bit more per change, but its longer interval means you may change less often — and the engine protection it provides is cheaper than an engine repair. For most drivers, full synthetic is the smartest money on the car.",
      },
    ],
  },
  {
    slug: "buying-a-used-car-get-a-pre-purchase-inspection",
    title: "Buying a Used Car? Get a Pre-Purchase Inspection First",
    excerpt:
      "The most expensive mistake in the used-car market is skipping a $150 inspection. Here's what we check and why it's the best money you'll spend.",
    date: "2026-02-14",
    readingTime: "5 min read",
    category: "Buying Advice",
    image: "https://images.unsplash.com/photo-1552286450-4a669f880062?auto=format&fit=crop&q=80&w=1600",
    alt: "Technician inspecting a used vehicle",
    sections: [
      {
        heading: "The 10-minute test drive tells you nothing",
        body: "By the time a car is parked in your driveway, the 'little' problems are yours. A pre-purchase inspection catches worn suspension bushings, leaky valve covers, and about-to-fail components that a test drive can't reveal.",
      },
      {
        heading: "What we inspect",
        body: "We put the car on a lift and check brakes, tires, suspension, drivetrain, exhaust, fluids, and electrical systems. We scan all computers for stored codes — including the ones the seller cleared before you arrived.",
      },
      {
        heading: "The report is leverage",
        body: "An inspection report gives you negotiating power. Finding a $900 repair on a $9,000 car is either a $8,100 price or a clean walk-away — either way, it's money in your pocket.",
      },
    ],
  },
];

export const whyUs = [
  {
    icon: Award,
    title: "Certified Technicians",
    text: "Experienced, factory-trained techs who treat every vehicle like their own.",
  },
  {
    icon: Search,
    title: "Advanced Diagnostics",
    text: "Factory-grade scanners and digital inspections pinpoint issues — no guesswork.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Estimates",
    text: "Clear, itemized estimates and a warranty on our work. No surprises.",
  },
  {
    icon: Timer,
    title: "Fast Turnaround",
    text: "Many repairs are same-day. We respect your time and your schedule.",
  },
  {
    icon: CircleSlash,
    title: "Fair, Transparent Pricing",
    text: "Quality parts at a fair price — customers save hundreds vs. dealerships.",
  },
  {
    icon: CarFront,
    title: "All Makes & Models",
    text: "Domestic and foreign vehicles serviced with manufacturer-spec care.",
  },
];

export const serviceTicker = [
  "Oil Changes",
  "Brake Repair",
  "Tire Installation",
  "Wheel Alignment",
  "Engine Diagnostics",
  "Transmission Service",
  "Suspension & Steering",
  "Battery & Electrical",
  "A/C Service",
  "State Inspections",
  "Fleet Maintenance",
  "Preventative Care",
];
