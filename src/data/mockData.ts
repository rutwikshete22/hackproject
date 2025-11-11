// Mock data for the Citizen Services PWA

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  medicalFlags: string[];
  commutePatterns: {
    frequency: 'daily' | 'weekly' | 'occasional';
    preferredMode: string[];
    commonRoutes: string[];
  };
  notificationsEnabled: boolean;
  serviceSubscriptions: string[];
}

export interface Alert {
  id: string;
  type: 'aqi' | 'traffic' | 'utility' | 'emergency';
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  actionButtons?: {
    label: string;
    action: string;
  }[];
  location?: string;
  read: boolean;
}

export interface IssueReport {
  id: string;
  category: string;
  description: string;
  location: { lat: number; lng: number; address: string };
  photos: string[];
  status: 'submitted' | 'in-progress' | 'resolved' | 'closed';
  ticketId: string;
  timeline: {
    status: string;
    timestamp: Date;
    note: string;
  }[];
  createdAt: Date;
}

export interface ServiceStatus {
  id: string;
  service: 'water' | 'power' | 'internet';
  zone: string;
  status: 'operational' | 'degraded' | 'outage';
  message: string;
  eta?: string;
  affectedAreas: string[];
  lastUpdated: Date;
}

export interface LocalService {
  id: string;
  name: string;
  category: 'hospital' | 'pharmacy' | 'shelter' | 'community';
  address: string;
  phone: string;
  location: { lat: number; lng: number };
  hours: string;
  distance?: string;
  isOpen?: boolean;
}

export interface TrafficRoute {
  id: string;
  from: string;
  to: string;
  duration: string;
  distance: string;
  trafficLevel: 'light' | 'moderate' | 'heavy' | 'severe';
  alternativeRoutes?: {
    name: string;
    duration: string;
    savings: string;
  }[];
}

// Mock user profile
export const mockUserProfile: UserProfile = {
  id: '1',
  name: 'Alex Johnson',
  age: 32,
  medicalFlags: ['Asthma'],
  commutePatterns: {
    frequency: 'daily',
    preferredMode: ['Public Transit', 'Walk'],
    commonRoutes: ['Home to Downtown', 'Home to Market District']
  },
  notificationsEnabled: true,
  serviceSubscriptions: ['water', 'power', 'internet']
};

// Mock alerts
export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'aqi',
    title: 'Poor Air Quality Alert',
    message: 'AQI is 156 (Unhealthy). Limit outdoor activities if you have respiratory conditions.',
    severity: 'high',
    timestamp: new Date(Date.now() - 3600000),
    actionButtons: [
      { label: 'View Details', action: 'view-aqi' },
      { label: 'Indoor Alternatives', action: 'alternatives' }
    ],
    read: false
  },
  {
    id: '2',
    type: 'traffic',
    title: 'Heavy Traffic on Main St',
    message: 'Accident reported. 25 min delay expected. Alternative route available.',
    severity: 'medium',
    timestamp: new Date(Date.now() - 1800000),
    location: 'Main St & 5th Ave',
    actionButtons: [
      { label: 'View Route', action: 'view-route' },
      { label: 'Get Alternative', action: 'alt-route' }
    ],
    read: false
  },
  {
    id: '3',
    type: 'utility',
    title: 'Scheduled Power Maintenance',
    message: 'Power will be off in Zone 3A tomorrow from 2-4 PM.',
    severity: 'low',
    timestamp: new Date(Date.now() - 7200000),
    location: 'Zone 3A',
    actionButtons: [
      { label: 'View Map', action: 'view-map' }
    ],
    read: true
  },
  {
    id: '4',
    type: 'utility',
    title: 'Water Service Restored',
    message: 'Water service has been restored in your area after emergency repairs.',
    severity: 'low',
    timestamp: new Date(Date.now() - 10800000),
    location: 'Zone 2B',
    read: false
  }
];

// Mock issue reports
export const mockReports: IssueReport[] = [
  {
    id: '1',
    category: 'Road Damage',
    description: 'Large pothole causing traffic hazard',
    location: { lat: 40.7128, lng: -74.0060, address: '123 Main St' },
    photos: [],
    status: 'in-progress',
    ticketId: 'TKT-2024-1156',
    timeline: [
      { status: 'Submitted', timestamp: new Date(Date.now() - 172800000), note: 'Report received' },
      { status: 'Verified', timestamp: new Date(Date.now() - 86400000), note: 'Issue verified by inspection team' },
      { status: 'Assigned', timestamp: new Date(Date.now() - 43200000), note: 'Assigned to maintenance crew' }
    ],
    createdAt: new Date(Date.now() - 172800000)
  }
];

// Mock service status
export const mockServiceStatus: ServiceStatus[] = [
  {
    id: '1',
    service: 'power',
    zone: 'Zone 3A',
    status: 'degraded',
    message: 'Scheduled maintenance in progress',
    eta: 'Tomorrow 4:00 PM',
    affectedAreas: ['Downtown', 'Market District'],
    lastUpdated: new Date()
  },
  {
    id: '2',
    service: 'water',
    zone: 'Zone 2B',
    status: 'operational',
    message: 'All systems operational',
    affectedAreas: [],
    lastUpdated: new Date()
  },
  {
    id: '3',
    service: 'internet',
    zone: 'All Zones',
    status: 'operational',
    message: 'Network operating normally',
    affectedAreas: [],
    lastUpdated: new Date()
  }
];

// Mock local services
export const mockLocalServices: LocalService[] = [
  {
    id: '1',
    name: 'City General Hospital',
    category: 'hospital',
    address: '456 Healthcare Ave',
    phone: '(555) 123-4567',
    location: { lat: 40.7150, lng: -74.0080 },
    hours: '24/7',
    distance: '0.8 mi',
    isOpen: true
  },
  {
    id: '2',
    name: 'HealthPlus Pharmacy',
    category: 'pharmacy',
    address: '789 Wellness Blvd',
    phone: '(555) 234-5678',
    location: { lat: 40.7140, lng: -74.0070 },
    hours: 'Mon-Sat 8am-9pm, Sun 9am-6pm',
    distance: '0.3 mi',
    isOpen: true
  },
  {
    id: '3',
    name: 'Community Shelter',
    category: 'shelter',
    address: '321 Support St',
    phone: '(555) 345-6789',
    location: { lat: 40.7120, lng: -74.0050 },
    hours: '24/7',
    distance: '1.2 mi',
    isOpen: true
  },
  {
    id: '4',
    name: 'Riverside Community Center',
    category: 'community',
    address: '654 River Rd',
    phone: '(555) 456-7890',
    location: { lat: 40.7160, lng: -74.0090 },
    hours: 'Mon-Fri 9am-8pm, Sat-Sun 10am-6pm',
    distance: '1.5 mi',
    isOpen: true
  },
  {
    id: '5',
    name: 'Urgent Care Plus',
    category: 'hospital',
    address: '987 Quick Care Lane',
    phone: '(555) 567-8901',
    location: { lat: 40.7135, lng: -74.0065 },
    hours: 'Daily 7am-11pm',
    distance: '0.5 mi',
    isOpen: true
  },
  {
    id: '6',
    name: 'Family Pharmacy',
    category: 'pharmacy',
    address: '147 Medicine Dr',
    phone: '(555) 678-9012',
    location: { lat: 40.7145, lng: -74.0075 },
    hours: 'Mon-Fri 9am-7pm, Sat 10am-5pm',
    distance: '0.6 mi',
    isOpen: false
  }
];

// Mock traffic routes
export const mockTrafficRoutes: TrafficRoute[] = [
  {
    id: '1',
    from: 'Current Location',
    to: 'Downtown',
    duration: '28 min',
    distance: '5.2 mi',
    trafficLevel: 'heavy',
    alternativeRoutes: [
      { name: 'Via River Road', duration: '22 min', savings: '6 min faster' },
      { name: 'Via Highway 101', duration: '25 min', savings: '3 min faster' }
    ]
  }
];
