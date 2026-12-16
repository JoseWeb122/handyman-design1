export const IMG = {
  hero: "https://images.pexels.com/photos/6474460/pexels-photo-6474460.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1000",
  craftLarge:
    "https://images.pexels.com/photos/11427055/pexels-photo-11427055.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1300",
  craftA:
    "https://images.pexels.com/photos/7218567/pexels-photo-7218567.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=620&w=800",
  craftB:
    "https://images.pexels.com/photos/8447885/pexels-photo-8447885.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=620&w=800",
  quote:
    "https://images.pexels.com/photos/7218104/pexels-photo-7218104.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
};

const px = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export type Service = {
  id: string;
  number: string;
  title: string;
  short: string;
  long: string;
  image: string;
  includes: string[];
  category: "Repairs" | "Painting" | "Installation" | "Improvements";
};

export const SERVICES: Service[] = [
  {
    id: "general-home-repairs",
    number: "01",
    title: "General Home Repairs",
    short: "Get help with everyday household repairs, adjustments, and maintenance tasks.",
    long: "Those small jobs that keep getting pushed to next weekend — squeaky doors, loose fittings, patching, adjustments and odd fixes around the house. Share your list and we can work through it together.",
    image: px(4792521, 900, 640),
    includes: [
      "Everyday household fixes and adjustments",
      "Squeaks, sticking doors and loose fittings",
      "Patch-up work and small odd jobs",
      "Walk-through lists of multiple small repairs",
    ],
    category: "Repairs",
  },
  {
    id: "painting-wall-repairs",
    number: "02",
    title: "Painting & Wall Repairs",
    short: "Refresh your living spaces with wall touch-ups, painting, and surface repairs.",
    long: "From touching up scuffed corners to repainting a whole room, careful preparation is what makes the finish last. Fill, sand, prime, paint — done in the right order, with the edges kept clean.",
    image: px(5798972, 900, 640),
    includes: [
      "Interior room painting and refreshes",
      "Wall touch-ups and colour matching",
      "Hole filling, sanding and surface prep",
      "Trim, skirting and detail work",
    ],
    category: "Painting",
  },
  {
    id: "furniture-assembly",
    number: "03",
    title: "Furniture Assembly",
    short: "Professional assistance putting together furniture and getting your space organized.",
    long: "Flat-pack boxes stacking up in the hallway? Assembly handled carefully, with the right tools, all the fasteners accounted for and the packaging cleared away afterwards.",
    image: px(31755424, 900, 640),
    includes: [
      "Flat-pack and ready-to-assemble furniture",
      "Wardrobes, beds, shelving and desks",
      "Wall anchoring and stabilising",
      "Packaging cleared away after the job",
    ],
    category: "Installation",
  },
  {
    id: "doors-hardware",
    number: "04",
    title: "Doors & Hardware",
    short: "Door adjustments, hardware installation, and everyday fixture improvements.",
    long: "Doors that swing themselves shut, handles that wobble, locks that need updating. Adjusting, refitting and finishing hardware so everything operates the way it should.",
    image: px(7285920, 900, 640),
    includes: [
      "Door alignment and adjustment",
      "Handles, hinges and latches",
      "Cabinet and drawer hardware",
      "Hooks, rails and wall fixtures",
    ],
    category: "Installation",
  },
  {
    id: "home-improvements",
    number: "05",
    title: "Home Improvements",
    short: "Practical improvements that make your home more comfortable and functional.",
    long: "The projects in between a repair and a full renovation — shelving built in, storage added, finishes upgraded, rooms reworked to work better for how you actually live.",
    image: px(11427401, 900, 640),
    includes: [
      "Shelving, storage and built-in additions",
      "Fixtures, fittings and finish upgrades",
      "Trim, mouldings and detailing",
      "Small room refreshes and reworks",
    ],
    category: "Improvements",
  },
  {
    id: "general-maintenance",
    number: "06",
    title: "General Maintenance",
    short: "Routine maintenance and small projects that help keep your home in great condition.",
    long: "A little attention on a regular basis prevents bigger jobs later. Seasonal checks, routine upkeep and those small tasks that keep a home looking after itself.",
    image: px(6473973, 900, 640),
    includes: [
      "Seasonal check-arounds and upkeep",
      "Preventative small fixes",
      "Re-sealing, re-fixing and tidying up",
      "Ongoing home care lists",
    ],
    category: "Improvements",
  },
];

export const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Other"];

export type GalleryItem = {
  id: number;
  title: string;
  category: "Repairs" | "Painting" | "Installation" | "Improvements";
  description: string;
  image: string;
  tall?: boolean;
};

export const GALLERY: GalleryItem[] = [
  {
    id: 1,
    title: "Interior Painting",
    category: "Painting",
    description:
      "Cutting in clean lines before rolling the field — careful prep makes the finish last. Sample project visual.",
    image: px(36153946, 900, 1200),
    tall: true,
  },
  {
    id: 2,
    title: "Wall Repairs",
    category: "Repairs",
    description:
      "Sanding back a repaired section to a flush finish, ready for priming. Sample project visual.",
    image: px(6473978, 900, 640),
  },
  {
    id: 3,
    title: "Hardware Installation",
    category: "Installation",
    description:
      "Fixings driven to the correct depth and torque so hardware stays put for years. Sample project visual.",
    image: px(8478354, 900, 640),
  },
  {
    id: 4,
    title: "Ceiling & Wall Finishing",
    category: "Repairs",
    description:
      "Working a ceiling patch smooth and level with the surrounding surface. Sample project visual.",
    image: px(6474129, 900, 1200),
    tall: true,
  },
  {
    id: 5,
    title: "Interior Refresh",
    category: "Painting",
    description:
      "Even coverage worked top to bottom with edges kept crisp and clean. Sample project visual.",
    image: px(7218006, 900, 640),
  },
  {
    id: 6,
    title: "Wall Fixings",
    category: "Installation",
    description:
      "Setting anchors for shelving and wall-mounted fixtures, level and load-bearing. Sample project visual.",
    image: px(7218101, 900, 1200),
    tall: true,
  },
  {
    id: 7,
    title: "Home Improvements",
    category: "Improvements",
    description:
      "Board work measured and cut to fit an older property's uneven walls. Sample project visual.",
    image: px(11427405, 900, 640),
  },
  {
    id: 8,
    title: "Room Improvements",
    category: "Improvements",
    description:
      "A bright room brought back to life after a range of small improvements. Sample project visual.",
    image: px(15798784, 900, 640),
  },
  {
    id: 9,
    title: "Tool Care & Setup",
    category: "Improvements",
    description:
      "The unglamorous part of the job — the right tool, maintained and ready. Sample project visual.",
    image: px(6473981, 900, 640),
  },
];

export const GALLERY_FILTERS = ["All Projects", "Repairs", "Painting", "Installation", "Improvements"] as const;

export const FAQS = [
  {
    q: "What types of handyman services do you offer?",
    a: "Common requests include everyday household repairs, painting and wall touch-ups, furniture assembly, door and hardware adjustments, small home improvements and routine maintenance. Every home and every list is a little different, so the best first step is to describe what you need — then we can confirm whether it's a good fit.",
  },
  {
    q: "How do I request a quote?",
    a: "Use the quote form on this page. Fill in your name, contact details, the type of service you're interested in and a short description of the work. Once it's submitted, you'll see a confirmation on screen. From there, the next step is a conversation about the details of your project.",
  },
  {
    q: "Can I request help with multiple repairs?",
    a: "Absolutely — that's often the most efficient way to work. Many homeowners put together a list of small jobs around the house so they can be handled in one organised visit rather than one at a time. List everything you'd like looked at when you get in touch.",
  },
  {
    q: "Do I need to provide materials?",
    a: "It varies by project. Some jobs only need tools and basic supplies, while others involve specific materials, fittings or finishes you may already have in mind. This is best discussed directly so the details are agreed before any work begins.",
  },
  {
    q: "How do I know if my location is covered?",
    a: "Service availability depends on the location of the project and the schedule at the time. Rather than assume, send a note with your area and a short description of the work — you'll get a clear answer on availability before anything is arranged.",
  },
  {
    q: "How far in advance should I schedule?",
    a: "It depends on the type of work and how full the diary is. Smaller jobs can sometimes be fitted in sooner, while larger or multi-day projects usually need more notice. Getting in touch early gives you the best chance of securing the date you'd prefer.",
  },
  {
    q: "How can I contact Brian?",
    a: "The quickest route is the quote form on this page — include your preferred contact method and a little about the project. Contact details such as phone number and email will be added here once Brian confirms the information he'd like published.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Customer Name Placeholder",
    location: "Sample review — replace before launch",
    rating: 5,
    text: "[ Sample testimonial placeholder ] This is where a genuine customer review will appear. Replace this text with a real review once customer feedback has been collected and permission granted to publish it.",
  },
  {
    name: "Customer Name Placeholder",
    location: "Sample review — replace before launch",
    rating: 5,
    text: "[ Sample testimonial placeholder ] A second review sits here. Keep the tone natural and specific — what the job was, how it went, and whether the customer would recommend the service.",
  },
  {
    name: "Customer Name Placeholder",
    location: "Sample review — replace before launch",
    rating: 5,
    text: "[ Sample testimonial placeholder ] A third review sits here. Three to five short, honest reviews are usually more persuasive than one long one. Never publish a review without the customer's consent.",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "FAQ", href: "#faq" },
];
