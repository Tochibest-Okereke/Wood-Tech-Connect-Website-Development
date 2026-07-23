import React, { useState } from 'react';
import { useMarketplaceState } from './data/store';
import { WorkerProfile, Job, TradeCategory, UserRole } from './types';

// Layout Components
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ExitIntentModal } from './components/layout/ExitIntentModal';

// Public Page Components
import { Hero } from './components/public/Hero';
import { HowItWorksSection } from './components/public/HowItWorksSection';
import { FeaturedCategories } from './components/public/FeaturedCategories';
import { FeaturedWorkers } from './components/public/FeaturedWorkers';
import { FeaturedJobs } from './components/public/FeaturedJobs';
import { AiMatcherWidget } from './components/public/AiMatcherWidget';
import { BrowseWorkersPage } from './components/public/BrowseWorkersPage';
import { BrowseJobsPage } from './components/public/BrowseJobsPage';
import { CategoriesPage } from './components/public/CategoriesPage';
import { PricingPage } from './components/public/PricingPage';
import { SuccessStoriesPage } from './components/public/SuccessStoriesPage';
import { ResourcesPage } from './components/public/ResourcesPage';
import { FAQPage } from './components/public/FAQPage';
import { ContactPage } from './components/public/ContactPage';

// Dashboards
import { ContractorDashboard } from './components/dashboard/ContractorDashboard';
import { WorkerDashboard } from './components/dashboard/WorkerDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';

// Modals
import { AuthModal } from './components/auth/AuthModal';
import { WorkerDetailModal } from './components/modals/WorkerDetailModal';
import { JobDetailModal } from './components/modals/JobDetailModal';
import { PostJobModal } from './components/modals/PostJobModal';
import { MessagingDrawer } from './components/modals/MessagingDrawer';
import { EscrowPaymentModal } from './components/modals/EscrowPaymentModal';

export function App() {
  const {
    role,
    setRole,
    workers,
    jobs,
    applications,
    conversations,
    escrows,
    isDarkMode,
    setIsDarkMode,
    addJob,
    applyForJob,
    updateApplicationStatus,
    updateWorkerProfile,
    sendMessage,
    createEscrow,
    releaseEscrow
  } = useMarketplaceState();

  // Navigation & Filtering State
  const [currentView, setCurrentView] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');

  // Modals visibility state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authRoleType, setAuthRoleType] = useState<'contractor' | 'worker'>('contractor');
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Selected entities for detail modals
  const [selectedWorker, setSelectedWorker] = useState<WorkerProfile | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Escrow Payment Modal State
  const [isEscrowPayOpen, setIsEscrowPayOpen] = useState(false);
  const [escrowPayDetails, setEscrowPayDetails] = useState({ workerName: '', jobTitle: '', amount: 1000 });

  const handleOpenAuth = (roleType: 'contractor' | 'worker' = 'contractor') => {
    setAuthRoleType(roleType);
    setIsAuthOpen(true);
  };

  const handleSelectCategoryFromHero = (catName: string) => {
    setSelectedCategory(catName);
    setCurrentView('browse-workers');
  };

  const handleOpenEscrowModal = (workerName: string, jobTitle: string, amount: number) => {
    setEscrowPayDetails({ workerName, jobTitle, amount });
    setIsEscrowPayOpen(true);
  };

  const handleConfirmEscrowPayment = (amount: number, milestoneTitle: string) => {
    createEscrow(
      selectedJob?.id || 'j-1',
      escrowPayDetails.jobTitle,
      amount,
      selectedWorker?.id || 'w-1',
      escrowPayDetails.workerName,
      milestoneTitle
    );
  };

  const handleApplyToJobDirectly = (job: Job) => {
    applyForJob(
      job.id,
      'I have extensive heavy timber framing and custom joinery experience. Ready to supply full tools and start on site.',
      job.budget,
      7
    );
    alert(`Application submitted to ${job.contractorCompany}! You can track proposal status in your Artisan Dashboard.`);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex flex-col font-sans transition-colors duration-200 selection:bg-amber-500 selection:text-stone-950">
      
      {/* Top Header Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        role={role}
        setRole={setRole}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenPostJob={() => setIsPostJobOpen(true)}
        onOpenAuth={handleOpenAuth}
        onOpenChat={() => setIsChatOpen(true)}
        unreadCount={1}
      />

      {/* Main Dynamic View Area */}
      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <Hero
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              onSearch={() => setCurrentView('browse-workers')}
              onOpenPostJob={() => setIsPostJobOpen(true)}
              onOpenAuth={handleOpenAuth}
            />
            <HowItWorksSection
              onOpenPostJob={() => setIsPostJobOpen(true)}
              onOpenAuth={handleOpenAuth}
            />
            <FeaturedCategories
              onSelectCategory={handleSelectCategoryFromHero}
              setCurrentView={setCurrentView}
            />
            <FeaturedWorkers
              workers={workers}
              onSelectWorker={(w) => setSelectedWorker(w)}
              setCurrentView={setCurrentView}
            />
            <FeaturedJobs
              jobs={jobs}
              onSelectJob={(j) => setSelectedJob(j)}
              setCurrentView={setCurrentView}
            />
            <AiMatcherWidget
              workers={workers}
              jobs={jobs}
              onSelectWorker={(w) => setSelectedWorker(w)}
              onSelectJob={(j) => setSelectedJob(j)}
            />
          </>
        )}

        {currentView === 'how-it-works' && (
          <HowItWorksSection
            onOpenPostJob={() => setIsPostJobOpen(true)}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {currentView === 'browse-workers' && (
          <BrowseWorkersPage
            workers={workers}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectWorker={(w) => setSelectedWorker(w)}
            onHireWorker={(w) => handleOpenEscrowModal(w.name, 'General Craft Contract', w.dailyRate * 5)}
          />
        )}

        {currentView === 'browse-jobs' && (
          <BrowseJobsPage
            jobs={jobs}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectJob={(j) => setSelectedJob(j)}
            onApplyJob={handleApplyToJobDirectly}
            onOpenPostJob={() => setIsPostJobOpen(true)}
          />
        )}

        {currentView === 'categories' && (
          <CategoriesPage
            onSelectCategory={(catId) => {
              setSelectedCategory(catId);
              setCurrentView('browse-workers');
            }}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'pricing' && (
          <PricingPage
            onOpenAuth={handleOpenAuth}
            onOpenPostJob={() => setIsPostJobOpen(true)}
          />
        )}

        {currentView === 'stories' && (
          <SuccessStoriesPage
            onOpenPostJob={() => setIsPostJobOpen(true)}
            onOpenAuth={handleOpenAuth}
          />
        )}

        {currentView === 'resources' && <ResourcesPage />}

        {currentView === 'faq' && <FAQPage />}

        {currentView === 'contact' && <ContactPage />}

        {currentView === 'contractor-dashboard' && (
          <ContractorDashboard
            jobs={jobs}
            workers={workers}
            applications={applications}
            escrows={escrows}
            onOpenPostJob={() => setIsPostJobOpen(true)}
            onSelectWorker={(w) => setSelectedWorker(w)}
            onOpenChat={() => setIsChatOpen(true)}
            onOpenEscrowModal={handleOpenEscrowModal}
            onReleaseEscrow={releaseEscrow}
            onUpdateAppStatus={updateApplicationStatus}
          />
        )}

        {currentView === 'worker-dashboard' && (
          <WorkerDashboard
            workers={workers}
            applications={applications}
            escrows={escrows}
            onOpenChat={() => setIsChatOpen(true)}
            onUpdateWorkerProfile={(updates) => updateWorkerProfile('w-1', updates)}
          />
        )}

        {currentView === 'admin-dashboard' && (
          <AdminDashboard
            workers={workers}
            jobs={jobs}
            escrows={escrows}
            onApproveWorker={(wId) => updateWorkerProfile(wId, { isVerified: true })}
            onApproveJob={() => {}}
          />
        )}
      </main>

      {/* Footer */}
      <Footer setCurrentView={setCurrentView} />

      {/* Conversion Exit Intent Modal */}
      <ExitIntentModal
        onOpenPostJob={() => setIsPostJobOpen(true)}
        onOpenAuth={handleOpenAuth}
      />

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialRoleType={authRoleType}
        setRole={setRole}
        setCurrentView={setCurrentView}
      />

      <WorkerDetailModal
        worker={selectedWorker}
        onClose={() => setSelectedWorker(null)}
        onHireWorker={(w) => handleOpenEscrowModal(w.name, 'General Craft Contract', w.dailyRate * 5)}
        onOpenChat={() => {
          setSelectedWorker(null);
          setIsChatOpen(true);
        }}
      />

      <JobDetailModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        onApplyJob={handleApplyToJobDirectly}
        onOpenChat={() => {
          setSelectedJob(null);
          setIsChatOpen(true);
        }}
      />

      <PostJobModal
        isOpen={isPostJobOpen}
        onClose={() => setIsPostJobOpen(false)}
        onAddJob={addJob}
        setCurrentView={setCurrentView}
      />

      <MessagingDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        conversations={conversations}
        onSendMessage={sendMessage}
        currentUserId={role === 'contractor' ? 'c-1' : 'w-1'}
        currentUserName={role === 'contractor' ? 'Apex Commercial Builders' : 'Marcus Vance'}
        currentUserAvatar={
          role === 'contractor'
            ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
            : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
        }
      />

      <EscrowPaymentModal
        isOpen={isEscrowPayOpen}
        onClose={() => setIsEscrowPayOpen(false)}
        workerName={escrowPayDetails.workerName}
        jobTitle={escrowPayDetails.jobTitle}
        amount={escrowPayDetails.amount}
        onConfirmPayment={handleConfirmEscrowPayment}
      />

    </div>
  );
}

export default App;
