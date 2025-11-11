# CitizenConnect - City Services PWA

A mobile-first Progressive Web App for citizens to access city services, receive personalized alerts, report issues, and find local services.

## 🎯 Features

### Core Functionality
- **Personalized Alerts** - AQI, traffic, utility outages, and emergency notifications
- **Commuter Assistant** - Live traffic maps, alternate routes, public transit options
- **Issue Reporting** - Photo upload, geotagging, ticket tracking with timeline
- **Service Status** - Real-time utility monitoring (water, power, internet)
- **Local Services** - Directory of hospitals, pharmacies, shelters, community centers
- **Notifications Center** - Read/unread management, snooze, category settings

### PWA Features
- ✅ Installable to home screen
- ✅ Offline support with service worker caching
- ✅ Push notification ready
- ✅ Fast loading with code splitting
- ✅ Responsive mobile-first design
- ✅ App shortcuts for quick access
- ✅ Background sync for offline reports

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ (recommended)
- Modern browser with PWA support

### Installation

1. **Clone or download the project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)
   - On mobile: Use ngrok or similar to test with HTTPS

### Testing PWA Features

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Preview production build**
   ```bash
   npm run preview
   ```

3. **Test installation**
   - Open in Chrome/Edge
   - Look for install prompt in address bar
   - Or: Settings → Install app

## 📱 User Flows

### 1. Onboarding (First-Time Setup)
1. Enter name and age
2. Select medical flags (asthma, heart condition, etc.)
3. Configure commute patterns
4. Enable notifications and subscribe to services
5. Profile saved to localStorage

### 2. Daily Usage
1. **View Home Feed** - See personalized alerts
2. **Plan Route** - Check traffic and get alternate routes
3. **Report Issue** - Submit with photos and location
4. **Check Services** - Monitor utility status
5. **Find Help** - Locate nearby services

### 3. Notifications
1. Receive push notifications (when enabled)
2. View in Notifications Center
3. Mark as read or snooze
4. Manage preferences by category

See [USER_FLOWS.md](./docs/USER_FLOWS.md) for detailed documentation.

## 🏗️ Project Structure

```
/
├── App.tsx                          # Main app component with routing
├── components/
│   ├── OnboardingFlow.tsx          # 4-step profile setup
│   ├── HomePage.tsx                # Alert feed with quick actions
│   ├── MapView.tsx                 # Traffic map & commuter assistant
│   ├── ReportIssue.tsx             # Issue reporting form
│   ├── ServiceStatus.tsx           # Utility service monitoring
│   ├── NotificationsCenter.tsx     # Notification management
│   ├── LocalServices.tsx           # Service directory
│   └── ui/                         # Shadcn UI components
├── data/
│   └── mockData.ts                 # Mock API data
├── utils/
│   └── registerSW.ts               # Service worker utilities
├── public/
│   ├── manifest.json               # PWA manifest
│   └── sw.js                       # Service worker
├── docs/
│   └── USER_FLOWS.md              # Detailed user flow documentation
└── styles/
    └── globals.css                 # Global styles & Tailwind config
```

## 🔌 Integration Points

### Mock Data → Real APIs

The app currently uses mock data from `/data/mockData.ts`. To connect to real backend:

1. **Authentication**
   ```typescript
   // Replace in App.tsx
   const response = await fetch('/api/auth/login', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ email, password })
   });
   ```

2. **Alerts**
   ```typescript
   // Replace mockAlerts with:
   const alerts = await fetch('/api/alerts').then(r => r.json());
   ```

3. **Reports**
   ```typescript
   // Replace handleReportSubmit with:
   const formData = new FormData();
   formData.append('category', report.category);
   formData.append('description', report.description);
   formData.append('location', JSON.stringify(report.location));
   photos.forEach(photo => formData.append('photos', photo));
   
   await fetch('/api/reports', {
     method: 'POST',
     body: formData
   });
   ```

4. **Push Notifications**
   ```typescript
   // In utils/registerSW.ts
   // Add your VAPID public key
   const subscription = await registration.pushManager.subscribe({
     userVisibleOnly: true,
     applicationServerKey: 'YOUR_VAPID_PUBLIC_KEY'
   });
   
   // Send to backend
   await fetch('/api/push/subscribe', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify(subscription)
   });
   ```

### Environment Variables

Create `.env` file:
```env
VITE_API_BASE_URL=https://api.citizenconnect.city
VITE_GOOGLE_MAPS_API_KEY=your_maps_key_here
VITE_FCM_VAPID_PUBLIC_KEY=your_vapid_key_here
VITE_AQI_API_KEY=your_aqi_api_key_here
```

## 🎨 Customization

### Branding
- Update app name in `/public/manifest.json`
- Replace icons in `/public/` directory (192x192, 512x512)
- Modify color scheme in `/styles/globals.css`

### Features
- Add/remove categories in mock data
- Customize alert types
- Modify service types
- Add new pages to navigation

## 🧪 Testing

### Manual Testing
1. **Onboarding Flow** - Complete all 4 steps
2. **Alerts** - Mark as read, click actions
3. **Report Issue** - Fill form, upload photos, submit
4. **Offline Mode** - Disable network, verify cached content
5. **Notifications** - Test snooze, mark all as read
6. **Service Status** - Toggle subscriptions
7. **Local Services** - Search, filter, call/directions

### PWA Checklist
- [ ] Installable on mobile and desktop
- [ ] Works offline (cached pages load)
- [ ] Service worker registered successfully
- [ ] Manifest valid (check Chrome DevTools)
- [ ] Icons display correctly
- [ ] App shortcuts work
- [ ] Fast loading (< 3s on 3G)

## 📦 Deployment

### Build
```bash
npm run build
```

### Deploy to Hosting
The app can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag `dist` folder or connect Git repo
- **Firebase Hosting**: `firebase deploy`
- **GitHub Pages**: Use `gh-pages` branch

### PWA Requirements for Production
1. **HTTPS Required** - PWAs only work on HTTPS
2. **Update Manifest** - Change `start_url` to production URL
3. **Icons** - Generate all required icon sizes
4. **Service Worker** - Update cache version on each deploy
5. **Analytics** - Add tracking to monitor usage

## 🔧 Troubleshooting

### Service Worker Not Registering
- Ensure HTTPS (or localhost)
- Check browser console for errors
- Clear browser cache and hard reload

### Install Prompt Not Showing
- Must be HTTPS
- User must visit site at least once
- Chrome may delay prompt
- Test with Chrome DevTools → Application → Manifest

### Offline Mode Not Working
- Service worker must be registered
- Check Application → Service Workers in DevTools
- Verify cache storage has files
- Test with DevTools → Network → Offline

### Notifications Not Working
- Check browser permission status
- Ensure user granted notification permission
- Test with `Notification.requestPermission()`
- Push requires VAPID keys (not included in mock)

## 🤝 Contributing

This is a prototype/template. To extend:

1. Fork repository
2. Create feature branch
3. Add new components in `/components`
4. Update mock data or integrate APIs
5. Test PWA features
6. Submit pull request

## 📄 License

This project is provided as-is for educational and prototyping purposes.

## 🔗 Resources

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web Push Notifications](https://web.dev/push-notifications-overview/)
- [Shadcn UI](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Note**: This is a frontend prototype with mock data. For production use, implement proper backend authentication, database storage, and security measures. Do not collect PII or sensitive data without proper security infrastructure.
