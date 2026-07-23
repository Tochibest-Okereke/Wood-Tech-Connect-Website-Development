import { WorkerProfile, Job, TradeCategory, Article, Review, Conversation, EscrowTransaction } from '../types';

export const CATEGORIES_DATA: {
  id: TradeCategory;
  name: string;
  iconName: string;
  description: string;
  workerCount: number;
  jobCount: number;
  avgHourlyRate: number;
  imageUrl: string;
}[] = [
  {
    id: 'Carpentry',
    name: 'Carpentry & Framing',
    iconName: 'Hammer',
    description: 'Custom framing, rough carpentry, timber structures, trim work, and hardwood installations.',
    workerCount: 142,
    jobCount: 38,
    avgHourlyRate: 45,
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Furniture Making',
    name: 'Custom Furniture & Cabinetry',
    iconName: 'Armchair',
    description: 'Bespoke cabinetry, dining tables, architectural millwork, wood turning, and joinery.',
    workerCount: 98,
    jobCount: 24,
    avgHourlyRate: 52,
    imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Roofing',
    name: 'Roofing & Trussing',
    iconName: 'Home',
    description: 'Roof truss construction, shingle installation, metal roofing, leak repair, and gutter fitting.',
    workerCount: 115,
    jobCount: 42,
    avgHourlyRate: 48,
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Welding & Metalwork',
    name: 'Welding & Metal Craft',
    iconName: 'Flame',
    description: 'Structural steel welding, custom iron gates, handrails, aluminum fabrication, and repair.',
    workerCount: 84,
    jobCount: 19,
    avgHourlyRate: 55,
    imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Electrical',
    name: 'Electrical & Wiring',
    iconName: 'Zap',
    description: 'Commercial wiring, panel upgrades, lighting design, power drops, and safety inspections.',
    workerCount: 130,
    jobCount: 31,
    avgHourlyRate: 58,
    imageUrl: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Plumbing',
    name: 'Plumbing & Pipefitting',
    iconName: 'Droplet',
    description: 'Rough-in plumbing, fixture installation, pipe routing, water heater setup, and drainage.',
    workerCount: 108,
    jobCount: 27,
    avgHourlyRate: 54,
    imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Painting & Finishing',
    name: 'Painting & Wood Finishing',
    iconName: 'Paintbrush',
    description: 'Interior/exterior painting, wood staining, lacquer coats, drywalls patching, and lacquer spraying.',
    workerCount: 92,
    jobCount: 22,
    avgHourlyRate: 40,
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Masonry & General',
    name: 'Masonry & Foundation',
    iconName: 'Layers',
    description: 'Brickwork, stone veneer, concrete slab pouring, retaining walls, and site preparation.',
    workerCount: 76,
    jobCount: 16,
    avgHourlyRate: 46,
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'Flooring & Tiling',
    name: 'Hardwood & Tile Installation',
    iconName: 'Grid',
    description: 'Subfloor prep, hardwood plank laying, porcelain tile setting, grout work, and sanding.',
    workerCount: 88,
    jobCount: 21,
    avgHourlyRate: 44,
    imageUrl: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=600',
  }
];

export const INITIAL_WORKERS: WorkerProfile[] = [
  {
    id: 'w-1',
    name: 'Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    title: 'Master Carpenter & Architectural Joiner',
    primaryTrade: 'Carpentry',
    secondaryTrades: ['Furniture Making', 'Flooring & Tiling'],
    bio: '14+ years in timber framing, high-end residential carpentry, custom staircase construction, and roof truss building. OSHA certified with a fully equipped mobile workshop.',
    location: 'Denver, CO (Willing to travel 45 miles)',
    hourlyRate: 50,
    dailyRate: 380,
    yearsExperience: 14,
    rating: 4.9,
    totalReviews: 48,
    jobsCompleted: 62,
    isVerified: true,
    isPremium: true,
    isAvailable: true,
    phone: '+1 (303) 555-0192',
    email: 'marcus.vance.craft@gmail.com',
    skills: ['Timber Framing', 'Roof Trusses', 'Custom Staircases', 'Trim & Baseboards', 'Cabinet Fitting', 'Hardwood Flooring'],
    certifications: ['Red Seal Journeyman Carpenter', 'OSHA 30 Safety Certified', 'Festool Guild Master'],
    responseRate: '98% (Avg 15 mins)',
    portfolio: [
      {
        id: 'p-1',
        title: 'Exposed Walnut Timber Frame Barn House',
        description: 'Complete heavy timber framing for a 3,200 sq ft luxury mountain lodge featuring mortise-and-tenon joints.',
        imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
        category: 'Carpentry',
        completedDate: 'May 2026',
        clientRating: 5
      },
      {
        id: 'p-2',
        title: 'Spiral Floating Oak Staircase',
        description: 'Custom curved floating oak stairs with concealed steel structural support and recessed LED channels.',
        imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
        category: 'Carpentry',
        completedDate: 'March 2026',
        clientRating: 5
      },
      {
        id: 'p-3',
        title: 'Commercial Restaurant Bar Canopy',
        description: 'Architectural reclaimed barn wood ceiling feature with integrated lighting grid.',
        imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
        category: 'Furniture Making',
        completedDate: 'Jan 2026',
        clientRating: 5
      }
    ],
    reviews: [
      {
        id: 'r-1',
        reviewerName: 'Summit Peak Construction',
        reviewerRole: 'contractor',
        reviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: 'June 14, 2026',
        comment: 'Marcus and his team framed our 4-bedroom mountain home ahead of schedule. Flawless craftsmanship, zero waste, and crystal clear communication.',
        projectTitle: 'Luxury Mountain Home Framing'
      },
      {
        id: 'r-2',
        reviewerName: 'Apex Roofing & Builders',
        reviewerRole: 'contractor',
        reviewerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: 'April 22, 2026',
        comment: 'Top-tier artisan. His knowledge of timber load calculations Saved us hours on-site. Will definitely rehire for our next project.',
        projectTitle: 'Heavy Timber Pergola & Decking'
      }
    ]
  },
  {
    id: 'w-2',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    title: 'Custom Furniture Designer & Fine Cabinetmaker',
    primaryTrade: 'Furniture Making',
    secondaryTrades: ['Carpentry', 'Painting & Finishing'],
    bio: 'Specialist in custom kitchen cabinetry, live-edge slab tables, and hand-rubbed wood finishes. Passionate about bringing raw timber to life through precision woodworking.',
    location: 'Austin, TX (Available nationwide for custom shipments)',
    hourlyRate: 58,
    dailyRate: 440,
    yearsExperience: 10,
    rating: 5.0,
    totalReviews: 36,
    jobsCompleted: 45,
    isVerified: true,
    isPremium: true,
    isAvailable: true,
    phone: '+1 (512) 555-0841',
    email: 'elena.woodcraft@austin.io',
    skills: ['Bespoke Cabinetry', 'Live-Edge Slabs', 'Dovetail Joinery', 'CNC Routing', 'French Polish & Lacquer', 'Veneer Inlay'],
    certifications: ['Master Fine Woodworker Guild', 'Safe Spray Specialist'],
    responseRate: '100% (Avg 8 mins)',
    portfolio: [
      {
        id: 'p-4',
        title: 'Walnut & Brass Executive Desk',
        description: 'Black walnut executive desk with integrated wireless charger and soft-close brass hardware.',
        imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800',
        category: 'Furniture Making',
        completedDate: 'June 2026',
        clientRating: 5
      },
      {
        id: 'p-5',
        title: 'Modern Minimalist Oak Kitchen Cabinets',
        description: 'Full custom white oak frameless kitchen cabinetry with concealed touch-to-open doors.',
        imageUrl: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800',
        category: 'Furniture Making',
        completedDate: 'February 2026',
        clientRating: 5
      }
    ],
    reviews: [
      {
        id: 'r-3',
        reviewerName: 'Heritage Developers LLC',
        reviewerRole: 'contractor',
        reviewerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
        rating: 5,
        date: 'May 30, 2026',
        comment: 'Elena delivered 12 custom vanity units for our boutique hotel project. Exceptional grain matching and pristine finishing.',
        projectTitle: 'Boutique Hotel Millwork Package'
      }
    ]
  },
  {
    id: 'w-3',
    name: 'David O\'Connor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    title: 'Lead Commercial & Residential Roofer',
    primaryTrade: 'Roofing',
    secondaryTrades: ['Carpentry', 'Welding & Metalwork'],
    bio: '18 years of experience covering copper standing seam, slate restoration, cedar shake, and architectural shingles. Certified installer for GAF and CertainTeed.',
    location: 'Chicago, IL (Willing to travel 30 miles)',
    hourlyRate: 48,
    dailyRate: 360,
    yearsExperience: 18,
    rating: 4.8,
    totalReviews: 54,
    jobsCompleted: 89,
    isVerified: true,
    isPremium: false,
    isAvailable: true,
    phone: '+1 (312) 555-0144',
    email: 'david.roofs.chicago@gmail.com',
    skills: ['Standing Seam Metal', 'Cedar Shake', 'Slate Roofing', 'Flashing & Waterproofing', 'Roof Inspection & Repair', 'Gutter Systems'],
    certifications: ['GAF Master Elite Certified', 'OSHA 10 Fall Protection'],
    responseRate: '95% (Avg 30 mins)',
    portfolio: [
      {
        id: 'p-6',
        title: 'Historic Victorian Slate Roof Restoration',
        description: 'Complete tear-off and installation of Vermont black slate with custom copper flashing.',
        imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
        category: 'Roofing',
        completedDate: 'April 2026',
        clientRating: 5
      }
    ],
    reviews: []
  },
  {
    id: 'w-4',
    name: 'Javier Mendez',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300',
    title: 'Structural Steel Welder & Architectural Ironworker',
    primaryTrade: 'Welding & Metalwork',
    secondaryTrades: ['Masonry & General'],
    bio: 'AWS Certified Welder specializing in MIG, TIG, and Stick welding. Experienced in structural beams, ornamental gates, steel staircases, and heavy machinery repairs.',
    location: 'Houston, TX (Willing to travel 60 miles)',
    hourlyRate: 55,
    dailyRate: 420,
    yearsExperience: 12,
    rating: 4.9,
    totalReviews: 29,
    jobsCompleted: 41,
    isVerified: true,
    isPremium: true,
    isAvailable: false,
    phone: '+1 (713) 555-0922',
    email: 'javier.weldtech@gmail.com',
    skills: ['TIG Welding Stainless', 'MIG Heavy Steel', 'Structural Beams', 'Custom Railings', 'Pipe Welding', 'Plasma Cutting'],
    certifications: ['AWS D1.1 Structural Welding Certified', 'Rigging & Crane Signalman'],
    responseRate: '99% (Avg 10 mins)',
    portfolio: [],
    reviews: []
  },
  {
    id: 'w-5',
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    title: 'Master Electrician & Smart Site Specialist',
    primaryTrade: 'Electrical',
    secondaryTrades: ['Plumbing'],
    bio: 'Licensed Master Electrician with 11 years in industrial construction, high-voltage panel upgrades, solar installations, and jobsite automation.',
    location: 'Seattle, WA (Willing to travel 25 miles)',
    hourlyRate: 62,
    dailyRate: 480,
    yearsExperience: 11,
    rating: 5.0,
    totalReviews: 42,
    jobsCompleted: 58,
    isVerified: true,
    isPremium: true,
    isAvailable: true,
    phone: '+1 (206) 555-0311',
    email: 'sarah.chen.electric@seattle.net',
    skills: ['Subpanel Upgrades', 'Commercial Conduit', '3-Phase Power', 'Jobsite Temporary Power', 'Lighting Automation', 'EV Charger Install'],
    certifications: ['WA Master Electrician License #ELE-88392', 'NEC Code Safety Master'],
    responseRate: '100% (Avg 5 mins)',
    portfolio: [],
    reviews: []
  },
  {
    id: 'w-6',
    name: 'Antoine Dubois',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=300',
    title: 'French Antique Restorer & Wood Finisher',
    primaryTrade: 'Painting & Finishing',
    secondaryTrades: ['Furniture Making', 'Carpentry'],
    bio: 'Specialist in wood preservation, French polishing, distressed antique finishes, and high-end airless spray finishes for luxury residential projects.',
    location: 'Atlanta, GA',
    hourlyRate: 46,
    dailyRate: 350,
    yearsExperience: 16,
    rating: 4.9,
    totalReviews: 21,
    jobsCompleted: 33,
    isVerified: true,
    isPremium: false,
    isAvailable: true,
    phone: '+1 (404) 555-0188',
    email: 'antoine.dubois.finishes@gmail.com',
    skills: ['French Polish', 'Lacquer Spraying', 'Color Matching', 'Wood Staining', 'Veneer Repair', 'Gold Leaf Inlay'],
    certifications: ['Guild of Master Craftsmen'],
    responseRate: '94% (Avg 45 mins)',
    portfolio: [],
    reviews: []
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'j-101',
    contractorId: 'c-1',
    contractorName: 'Apex Commercial Builders',
    contractorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    contractorCompany: 'Apex Commercial Builders Inc.',
    contractorRating: 4.9,
    title: 'Custom Cedar Pergola & Heavy Timber Framing for Hotel Rooftop',
    category: 'Carpentry',
    description: 'We require 2 skilled timber framing carpenters to construct a 40x25ft Western Red Cedar pergola on a downtown rooftop lounge. All materials, crane lifts, and hardware supplied on-site. Must have experience with heavy post-and-beam connections and concealed brackets.',
    location: 'Denver, CO',
    budget: 6500,
    budgetType: 'fixed',
    deadline: 'August 15, 2026',
    postedDate: 'July 20, 2026',
    status: 'open',
    requiredSkills: ['Timber Framing', 'Post & Beam', 'Roof Structure', 'Cedar Work'],
    applicantsCount: 7,
    isFeatured: true,
    attachments: [
      { name: 'Rooftop_Pergola_Blueprints.pdf', url: '#', type: 'PDF Spec' }
    ]
  },
  {
    id: 'j-102',
    contractorId: 'c-2',
    contractorName: 'Boutique Living Interiors',
    contractorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    contractorCompany: 'Boutique Living Interiors',
    contractorRating: 5.0,
    title: 'Custom Walnut Reception Desk & Wall Paneling for Tech Headquarters',
    category: 'Furniture Making',
    description: 'Seeking a master furniture maker or cabinetmaking team to fabricate and install a 14ft curved walnut reception desk with brushed brass inlay and 800 sq ft of acoustical slat wood wall paneling. Substantial bonus for early completion.',
    location: 'Austin, TX',
    budget: 14500,
    budgetType: 'fixed',
    deadline: 'September 1, 2026',
    postedDate: 'July 22, 2026',
    status: 'open',
    requiredSkills: ['Bespoke Cabinetry', 'Walnut Veneer', 'Acoustical Slats', 'Brass Inlay'],
    applicantsCount: 5,
    isFeatured: true
  },
  {
    id: 'j-103',
    contractorId: 'c-3',
    contractorName: 'Skyline Roofing Solutions',
    contractorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    contractorCompany: 'Skyline Roofing Solutions LLC',
    contractorRating: 4.7,
    title: 'Standing Seam Metal Roof Installation for Modern Farmhouse Project',
    category: 'Roofing',
    description: 'Need an experienced roofing crew or lead roofer for a 4,500 sq ft standing seam matte black metal roof installation. Pitch is 8:12. Safety harnesses and scaffolding set up by site crew. Must bring metal seamers.',
    location: 'Chicago, IL',
    budget: 55,
    budgetType: 'hourly',
    deadline: 'August 10, 2026',
    postedDate: 'July 18, 2026',
    status: 'open',
    requiredSkills: ['Standing Seam Metal', 'Flashing', 'Metal Seamer', 'Fall Protection'],
    applicantsCount: 11,
    isFeatured: false
  },
  {
    id: 'j-104',
    contractorId: 'c-4',
    contractorName: 'Vanguard Industrial Steel',
    contractorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150',
    contractorCompany: 'Vanguard Industrial Steel',
    contractorRating: 4.8,
    title: 'Structural I-Beam Welding & Custom Steel Spiral Staircase',
    category: 'Welding & Metalwork',
    description: 'Urgent need for an AWS certified welder to perform full-penetration groove welds on structural I-beams for a mezzanine extension, followed by installation of a pre-fabricated steel spiral staircase.',
    location: 'Houston, TX',
    budget: 480,
    budgetType: 'daily',
    deadline: 'August 5, 2026',
    postedDate: 'July 21, 2026',
    status: 'open',
    requiredSkills: ['AWS Certified', 'MIG/Stick Welding', 'Structural Steel', 'Rigging'],
    applicantsCount: 8,
    isFeatured: true
  },
  {
    id: 'j-105',
    contractorId: 'c-5',
    contractorName: 'Cascade Craft Homes',
    contractorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    contractorCompany: 'Cascade Craft Homes',
    contractorRating: 4.9,
    title: 'Complete Electrical Wiring Rough-in for 3 Luxury Cabins',
    category: 'Electrical',
    description: 'Looking for a licensed electrician to handle rough-in wiring, 200A panel placement, generator transfer switches, and low-voltage lighting conduits for three high-end rental cabins.',
    location: 'Seattle, WA',
    budget: 9200,
    budgetType: 'fixed',
    deadline: 'August 30, 2026',
    postedDate: 'July 15, 2026',
    status: 'open',
    requiredSkills: ['Licensed Electrician', 'Panel Upgrade', 'Conduit Routing', 'Low-Voltage'],
    applicantsCount: 4,
    isFeatured: false
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'How to VET & Hire High-Skill Carpenters Without Project Delays',
    slug: 'how-to-vet-hire-carpenters',
    excerpt: 'Key interviewing techniques, portfolio red flags, and trade verification steps to ensure your jobsite stays on schedule.',
    category: 'Hiring Guide',
    readTime: '5 min read',
    date: 'July 18, 2026',
    author: 'Robert Sterling, Master Builder',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600',
    content: `Hiring the right timber framer or finish carpenter can make or break your construction budget. In this guide, we break down the 5 essential questions to ask during pre-screening, how to evaluate joinery photos, and why Escrow protection eliminates payment disputes.`
  },
  {
    id: 'art-2',
    title: 'Roofing Safety & OSHA Compliance Standards for 2026',
    slug: 'roofing-safety-osha-2026',
    excerpt: 'Updated fall protection guidelines, anchor point specifications, and crew safety checklists for residential and commercial roofing.',
    category: 'Safety & Regulations',
    readTime: '7 min read',
    date: 'July 10, 2026',
    author: 'David O\'Connor',
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600',
    content: `Safety on high-pitch roof installations is non-negotiable. Learn how Wood-Tech Connect enforces mandatory safety badge verifications for all roofing specialists listed on the platform.`
  },
  {
    id: 'art-3',
    title: 'Pricing Your Custom Woodworking: A Complete Guide for Artisans',
    slug: 'pricing-custom-woodworking-guide',
    excerpt: 'Calculate material waste, shop overhead, tool wear, and labor rates so you never underbid a custom furniture or millwork project again.',
    category: 'Artisan Business',
    readTime: '6 min read',
    date: 'June 28, 2026',
    author: 'Elena Rostova',
    imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=600',
    content: `Many woodworkers struggle to turn a profit because they only quote for board feet and raw hours. Discover our mathematical pricing framework used by top-rated furniture makers.`
  }
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-1',
    participant1Id: 'c-1',
    participant2Id: 'w-1',
    participant1Name: 'Apex Commercial Builders',
    participant2Name: 'Marcus Vance',
    participant1Avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    participant2Avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    lastMessage: 'Hi Marcus, we loved your timber frame portfolio. Can you review the rooftop pergola specs?',
    lastMessageTime: '10:14 AM',
    unreadCount: 1,
    jobId: 'j-101',
    jobTitle: 'Custom Cedar Pergola & Heavy Timber Framing',
    messages: [
      {
        id: 'm-1',
        senderId: 'c-1',
        senderName: 'Apex Commercial Builders',
        senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        text: 'Hello Marcus! We saw your Red Seal credentials and high ratings for timber frame projects in Denver.',
        timestamp: '10:10 AM'
      },
      {
        id: 'm-2',
        senderId: 'c-1',
        senderName: 'Apex Commercial Builders',
        senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
        text: 'We have a rooftop cedar pergola project starting August 1st. Are you available for a 5-day contract?',
        timestamp: '10:12 AM',
        isOfferQuote: true,
        quoteAmount: 6500
      },
      {
        id: 'm-3',
        senderId: 'w-1',
        senderName: 'Marcus Vance',
        senderAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
        text: 'Hi Apex Builders! Absolutely, rooftop cedar pergolas are right up my alley. I have my mobile timber framing setup ready. Let me check the blueprint details.',
        timestamp: '10:14 AM'
      }
    ]
  }
];

export const MOCK_ESCROW: EscrowTransaction[] = [
  {
    id: 'esc-901',
    jobId: 'j-101',
    jobTitle: 'Custom Cedar Pergola & Heavy Timber Framing',
    contractorId: 'c-1',
    contractorName: 'Apex Commercial Builders',
    workerId: 'w-1',
    workerName: 'Marcus Vance',
    amount: 3250,
    status: 'held_in_escrow',
    createdAt: 'July 21, 2026',
    milestoneTitle: 'Milestone 1: Post Anchor Placement & Timber Prep'
  }
];
