export type UserRole = 'contractor' | 'worker' | 'admin' | 'guest';

export type TradeCategory = 
  | 'Carpentry'
  | 'Roofing'
  | 'Furniture Making'
  | 'Welding & Metalwork'
  | 'Electrical'
  | 'Plumbing'
  | 'Painting & Finishing'
  | 'Masonry & General'
  | 'Flooring & Tiling';

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: TradeCategory;
  completedDate: string;
  clientRating?: number;
}

export interface Review {
  id: string;
  reviewerName: string;
  reviewerRole: 'contractor' | 'worker';
  reviewerAvatar: string;
  rating: number;
  date: string;
  comment: string;
  projectTitle: string;
}

export interface WorkerProfile {
  id: string;
  name: string;
  avatar: string;
  title: string;
  primaryTrade: TradeCategory;
  secondaryTrades: TradeCategory[];
  bio: string;
  location: string;
  hourlyRate: number;
  dailyRate: number;
  yearsExperience: number;
  rating: number;
  totalReviews: number;
  jobsCompleted: number;
  isVerified: boolean;
  isPremium: boolean;
  isAvailable: boolean;
  phone: string;
  email: string;
  skills: string[];
  certifications: string[];
  portfolio: PortfolioItem[];
  reviews: Review[];
  responseRate: string;
}

export interface JobAttachment {
  name: string;
  url: string;
  type: string;
}

export interface Job {
  id: string;
  contractorId: string;
  contractorName: string;
  contractorAvatar: string;
  contractorCompany: string;
  contractorRating: number;
  title: string;
  category: TradeCategory;
  description: string;
  location: string;
  budget: number;
  budgetType: 'fixed' | 'hourly' | 'daily';
  deadline: string;
  postedDate: string;
  status: 'open' | 'in_progress' | 'completed' | 'closed';
  requiredSkills: string[];
  applicantsCount: number;
  isFeatured?: boolean;
  attachments?: JobAttachment[];
  hiredWorkerId?: string;
}

export type ApplicationStatus = 'pending' | 'shortlisted' | 'offered' | 'hired' | 'rejected';

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  contractorId: string;
  workerId: string;
  workerName: string;
  workerAvatar: string;
  workerTrade: TradeCategory;
  proposalText: string;
  bidAmount: number;
  estimatedDays: number;
  appliedDate: string;
  status: ApplicationStatus;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  timestamp: string;
  attachmentUrl?: string;
  isOfferQuote?: boolean;
  quoteAmount?: number;
}

export interface Conversation {
  id: string;
  participant1Id: string;
  participant2Id: string;
  participant1Name: string;
  participant2Name: string;
  participant1Avatar: string;
  participant2Avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  jobId?: string;
  jobTitle?: string;
  messages: ChatMessage[];
}

export interface EscrowTransaction {
  id: string;
  jobId: string;
  jobTitle: string;
  contractorId: string;
  contractorName: string;
  workerId: string;
  workerName: string;
  amount: number;
  status: 'held_in_escrow' | 'released' | 'refunded' | 'disputed';
  createdAt: string;
  releasedAt?: string;
  milestoneTitle: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  imageUrl: string;
  content: string;
}
