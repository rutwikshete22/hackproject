import { useState, useEffect } from 'react';
import { OnboardingFlow } from './components/OnboardingFlow';
import { HomePage } from './components/HomePage';
import { MapView } from './components/MapView';
import { ReportIssue } from './components/ReportIssue';
import { ServiceStatus } from './components/ServiceStatus';
import { NotificationsCenter } from './components/NotificationsCenter';
import { LocalServices } from './components/LocalServices';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';
import {
  UserProfile,
  Alert,
  IssueReport,
  mockUserProfile,
  mockAlerts,
  mockReports,
  mockServiceStatus,
  mockLocalServices
} from './data/mockData';
import { Home, Map, FileText, Zap, MapPin, Bell, WifiOff, Wifi } from 'lucide-react';
import { registerServiceWorker, setupNetworkListeners, isPWA } from './utils/registerSW';

type Page = 'onboarding' | 'home' | 'map' | 'report' | 'services' | 'local' | 'notifications';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('onboarding');
  const [userProfile, setUserProfile] = useState<Partial<UserProfile> | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [reports, setReports] = useState<IssueReport[]>(mockReports);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Register Service Worker and setup PWA
  useEffect(() => {
    registerServiceWorker();
    
    // Show PWA status
    if (isPWA()) {
      console.log('Running as installed PWA');
    }
  }, []);

  // Network status monitoring
  useEffect(() => {
    const cleanup = setupNetworkListeners(
      () => {
        setIsOnline(true);
        toast.success('Back online', {
          description: 'Connection restored',
          icon: <Wifi className="w-4 h-4" />
        });
      },
      () => {
        setIsOnline(false);
        toast.error('You\'re offline', {
          description: 'Some features may be limited',
          icon: <WifiOff className="w-4 h-4" />
        });
      }
    );

    return cleanup;
  }, []);

  // Check if user has completed onboarding
  useEffect(() => {
    const storedProfile = localStorage.getItem('userProfile');
    if (storedProfile) {
      setUserProfile(JSON.parse(storedProfile));
      setCurrentPage('home');
    }
  }, []);

  // PWA install prompt
  useEffect(() => {
    let deferredPrompt: any;
    
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      deferredPrompt = e;
      
      // Show install prompt after a delay
      setTimeout(() => {
        if (currentPage === 'home') {
          toast('Install CitizenConnect', {
            description: 'Add to home screen for quick access',
            action: {
              label: 'Install',
              onClick: async () => {
                if (deferredPrompt) {
                  deferredPrompt.prompt();
                  const { outcome } = await deferredPrompt.userChoice;
                  deferredPrompt = null;
                }
              }
            }
          });
        }
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, [currentPage]);

  const handleOnboardingComplete = (profile: Partial<UserProfile>) => {
    const completeProfile = { ...mockUserProfile, ...profile };
    setUserProfile(completeProfile);
    localStorage.setItem('userProfile', JSON.stringify(completeProfile));
    setCurrentPage('home');
    toast.success('Welcome to CitizenConnect!', {
      description: 'You\'re all set up and ready to go.'
    });
  };

  const handleNavigate = (page: Page, data?: any) => {
    setCurrentPage(page);
  };

  const handleMarkAsRead = (alertId: string) => {
    setAlerts(alerts.map(alert =>
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
    toast.success('Alert marked as read');
  };

  const handleMarkAllAsRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, read: true })));
    toast.success('All alerts marked as read');
  };

  const handleSnooze = (alertId: string, duration: number) => {
    // In a real app, this would reschedule the notification
    toast.info(`Alert snoozed for ${duration} minutes`);
  };

  const handleReportSubmit = (report: any) => {
    const newReport: IssueReport = {
      ...report,
      id: String(reports.length + 1),
      timeline: [
        {
          status: 'Submitted',
          timestamp: new Date(),
          note: 'Report received and queued for review'
        }
      ]
    };
    setReports([...reports, newReport]);
    
    // Add a confirmation alert
    const confirmationAlert: Alert = {
      id: String(alerts.length + 1),
      type: 'utility',
      title: 'Issue Report Submitted',
      message: `Your report (${report.ticketId}) has been submitted successfully.`,
      severity: 'low',
      timestamp: new Date(),
      read: false
    };
    setAlerts([confirmationAlert, ...alerts]);
  };

  const handleToggleSubscription = (serviceId: string) => {
    if (!userProfile) return;
    
    const subscriptions = userProfile.serviceSubscriptions || [];
    const newSubscriptions = subscriptions.includes(serviceId)
      ? subscriptions.filter(s => s !== serviceId)
      : [...subscriptions, serviceId];
    
    const updatedProfile = {
      ...userProfile,
      serviceSubscriptions: newSubscriptions
    };
    
    setUserProfile(updatedProfile);
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    
    toast.success(
      subscriptions.includes(serviceId)
        ? 'Unsubscribed from alerts'
        : 'Subscribed to alerts'
    );
  };

  if (currentPage === 'onboarding') {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  if (!userProfile) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <>
      <div className="pb-16">
        {currentPage === 'home' && (
          <HomePage
            alerts={alerts}
            userName={userProfile.name || 'User'}
            onNavigate={handleNavigate}
            onMarkAsRead={handleMarkAsRead}
          />
        )}
        
        {currentPage === 'map' && (
          <MapView onBack={() => handleNavigate('home')} />
        )}
        
        {currentPage === 'report' && (
          <ReportIssue
            onBack={() => handleNavigate('home')}
            onSubmit={handleReportSubmit}
          />
        )}
        
        {currentPage === 'services' && (
          <ServiceStatus
            services={mockServiceStatus}
            subscriptions={userProfile.serviceSubscriptions || []}
            onBack={() => handleNavigate('home')}
            onToggleSubscription={handleToggleSubscription}
          />
        )}
        
        {currentPage === 'local' && (
          <LocalServices
            services={mockLocalServices}
            onBack={() => handleNavigate('home')}
          />
        )}
        
        {currentPage === 'notifications' && (
          <NotificationsCenter
            alerts={alerts}
            onBack={() => handleNavigate('home')}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onSnooze={handleSnooze}
          />
        )}
      </div>

      {/* Bottom Navigation */}
      {currentPage !== 'onboarding' && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t z-50">
          <div className="max-w-4xl mx-auto flex items-center justify-around p-2">
            <button
              onClick={() => handleNavigate('home')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                currentPage === 'home'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs">Home</span>
            </button>
            
            <button
              onClick={() => handleNavigate('map')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                currentPage === 'map'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Map className="w-6 h-6" />
              <span className="text-xs">Map</span>
            </button>
            
            <button
              onClick={() => handleNavigate('report')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                currentPage === 'report'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FileText className="w-6 h-6" />
              <span className="text-xs">Report</span>
            </button>
            
            <button
              onClick={() => handleNavigate('services')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                currentPage === 'services'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Zap className="w-6 h-6" />
              <span className="text-xs">Services</span>
            </button>
            
            <button
              onClick={() => handleNavigate('local')}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                currentPage === 'local'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <MapPin className="w-6 h-6" />
              <span className="text-xs">Local</span>
            </button>
          </div>
        </nav>
      )}

      <Toaster />
    </>
  );
}
