import { useState, useEffect } from 'react';
import { WorkerProfile, Job, UserRole, JobApplication, Conversation, EscrowTransaction, TradeCategory } from '../types';
import { INITIAL_WORKERS, INITIAL_JOBS, MOCK_CONVERSATIONS, MOCK_ESCROW } from './mockData';

const WORKERS_KEY = 'woodtech_workers_v1';
const JOBS_KEY = 'woodtech_jobs_v1';
const APPS_KEY = 'woodtech_applications_v1';
const CONVS_KEY = 'woodtech_conversations_v1';
const ESCROW_KEY = 'woodtech_escrow_v1';
const SAVED_WORKERS_KEY = 'woodtech_saved_workers_v1';

export function useMarketplaceState() {
  const [role, setRole] = useState<UserRole>('guest');
  const [currentWorkerId, setCurrentWorkerId] = useState<string>('w-1'); // Default logged in artisan
  const [currentContractorId, setCurrentContractorId] = useState<string>('c-1'); // Default logged in contractor
  
  const [workers, setWorkers] = useState<WorkerProfile[]>(() => {
    const saved = localStorage.getItem(WORKERS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_WORKERS;
  });

  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem(JOBS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const saved = localStorage.getItem(APPS_KEY);
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'app-1',
        jobId: 'j-101',
        jobTitle: 'Custom Cedar Pergola & Heavy Timber Framing for Hotel Rooftop',
        contractorId: 'c-1',
        workerId: 'w-1',
        workerName: 'Marcus Vance',
        workerAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
        workerTrade: 'Carpentry',
        proposalText: 'I have 14 years of heavy timber framing experience in Colorado. I bring my full Festool setup and laser level rig. I can complete this rooftop pergola in 4 days.',
        bidAmount: 6200,
        estimatedDays: 4,
        appliedDate: 'July 21, 2026',
        status: 'shortlisted'
      }
    ];
  });

  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const saved = localStorage.getItem(CONVS_KEY);
    return saved ? JSON.parse(saved) : MOCK_CONVERSATIONS;
  });

  const [escrows, setEscrows] = useState<EscrowTransaction[]>(() => {
    const saved = localStorage.getItem(ESCROW_KEY);
    return saved ? JSON.parse(saved) : MOCK_ESCROW;
  });

  const [savedWorkerIds, setSavedWorkerIds] = useState<string[]>(() => {
    const saved = localStorage.getItem(SAVED_WORKERS_KEY);
    return saved ? JSON.parse(saved) : ['w-1', 'w-2'];
  });

  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('woodtech_theme') === 'dark';
  });

  useEffect(() => {
    localStorage.setItem(WORKERS_KEY, JSON.stringify(workers));
  }, [workers]);

  useEffect(() => {
    localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem(APPS_KEY, JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(CONVS_KEY, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem(ESCROW_KEY, JSON.stringify(escrows));
  }, [escrows]);

  useEffect(() => {
    localStorage.setItem(SAVED_WORKERS_KEY, JSON.stringify(savedWorkerIds));
  }, [savedWorkerIds]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('woodtech_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('woodtech_theme', 'light');
    }
  }, [isDarkMode]);

  // Actions
  const addJob = (newJobData: Omit<Job, 'id' | 'postedDate' | 'status' | 'applicantsCount'>) => {
    const newJob: Job = {
      ...newJobData,
      id: `j-${Date.now()}`,
      postedDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      status: 'open',
      applicantsCount: 0
    };
    setJobs(prev => [newJob, ...prev]);
    return newJob;
  };

  const applyForJob = (
    jobId: string,
    proposalText: string,
    bidAmount: number,
    estimatedDays: number
  ) => {
    const job = jobs.find(j => j.id === jobId);
    const worker = workers.find(w => w.id === currentWorkerId) || workers[0];
    if (!job) return;

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId,
      jobTitle: job.title,
      contractorId: job.contractorId,
      workerId: worker.id,
      workerName: worker.name,
      workerAvatar: worker.avatar,
      workerTrade: worker.primaryTrade,
      proposalText,
      bidAmount,
      estimatedDays,
      appliedDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      status: 'pending'
    };

    setApplications(prev => [newApp, ...prev]);
    // increment applicant count on job
    setJobs(prev => prev.map(j => j.id === jobId ? { ...j, applicantsCount: j.applicantsCount + 1 } : j));
    return newApp;
  };

  const updateApplicationStatus = (appId: string, newStatus: JobApplication['status']) => {
    setApplications(prev => prev.map(app => app.id === appId ? { ...app, status: newStatus } : app));
  };

  const addWorkerReview = (workerId: string, comment: string, rating: number, projectTitle: string, reviewerName: string) => {
    const newReview = {
      id: `r-${Date.now()}`,
      reviewerName,
      reviewerRole: 'contractor' as const,
      reviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      rating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      comment,
      projectTitle
    };

    setWorkers(prev => prev.map(w => {
      if (w.id === workerId) {
        const updatedReviews = [newReview, ...w.reviews];
        const avgRating = Number((updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length).toFixed(1));
        return {
          ...w,
          reviews: updatedReviews,
          totalReviews: updatedReviews.length,
          rating: avgRating
        };
      }
      return w;
    }));
  };

  const toggleSaveWorker = (workerId: string) => {
    setSavedWorkerIds(prev => 
      prev.includes(workerId) ? prev.filter(id => id !== workerId) : [...prev, workerId]
    );
  };

  const updateWorkerProfile = (workerId: string, updates: Partial<WorkerProfile>) => {
    setWorkers(prev => prev.map(w => w.id === workerId ? { ...w, ...updates } : w));
  };

  const sendMessage = (conversationId: string, text: string, senderId: string, senderName: string, senderAvatar: string) => {
    const newMsg = {
      id: `m-${Date.now()}`,
      senderId,
      senderName,
      senderAvatar,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          lastMessage: text,
          lastMessageTime: newMsg.timestamp,
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    }));
  };

  const createEscrow = (jobId: string, jobTitle: string, amount: number, workerId: string, workerName: string, milestoneTitle: string) => {
    const newEscrow: EscrowTransaction = {
      id: `esc-${Date.now()}`,
      jobId,
      jobTitle,
      contractorId: currentContractorId,
      contractorName: 'Apex Commercial Builders',
      workerId,
      workerName,
      amount,
      status: 'held_in_escrow',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      milestoneTitle
    };
    setEscrows(prev => [newEscrow, ...prev]);
    return newEscrow;
  };

  const releaseEscrow = (escrowId: string) => {
    setEscrows(prev => prev.map(e => e.id === escrowId ? { ...e, status: 'released', releasedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) } : e));
  };

  return {
    role,
    setRole,
    currentWorkerId,
    setCurrentWorkerId,
    currentContractorId,
    setCurrentContractorId,
    workers,
    jobs,
    applications,
    conversations,
    escrows,
    savedWorkerIds,
    isDarkMode,
    setIsDarkMode,
    addJob,
    applyForJob,
    updateApplicationStatus,
    addWorkerReview,
    toggleSaveWorker,
    updateWorkerProfile,
    sendMessage,
    createEscrow,
    releaseEscrow
  };
}
