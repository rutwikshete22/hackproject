# CitizenConnect - User Flow Documentation

## Overview
CitizenConnect is a Progressive Web App (PWA) designed to help citizens interact with their city services through a mobile-first interface. This document outlines the key user flows and features.

---

## User Flow 1: Onboarding & Profile Setup

### Steps:
1. **Welcome Screen**
   - User is greeted with app name and purpose
   - User enters basic information (name, age)

2. **Health & Safety**
   - User selects any medical flags (asthma, heart condition, mobility assistance, allergies, or none)
   - This helps personalize air quality and emergency alerts

3. **Commute Patterns**
   - User selects commute frequency (daily, weekly, occasional)
   - User selects preferred transportation modes (public transit, drive, walk, bike, rideshare)
   - Enables personalized traffic alerts and route suggestions

4. **Notifications & Services**
   - User enables/disables push notifications
   - User subscribes to specific service alerts:
     - Water service (outages and maintenance)
     - Power service (grid status and updates)
     - Internet service (network status)

5. **Completion**
   - Profile is saved to localStorage
   - User is redirected to Home feed

### Data Stored:
- User profile in localStorage
- Notification preferences
- Service subscriptions

---

## User Flow 2: Viewing & Acting on Alerts

### Steps:
1. **Home Feed**
   - User sees personalized alerts sorted by recency
   - Alerts are color-coded by severity:
     - Critical (red) - Immediate action needed
     - High (orange) - Important, attention required
     - Medium (yellow) - Notable information
     - Low (blue) - General updates
   
2. **Alert Details**
   - Each alert shows:
     - Type icon (AQI, Traffic, Utility, Emergency)
     - Title and message
     - Location (if applicable)
     - Timestamp
     - Action buttons

3. **Taking Action**
   - User can click action buttons:
     - "View Route" - Opens map view with traffic details
     - "Get Alternative" - Shows alternative routes
     - "View Details" - Expands alert information
     - "Request Refund" - Initiates service credit request (placeholder)
   
4. **Managing Alerts**
   - User can mark alerts as read
   - Unread alerts show blue dot indicator
   - Read alerts appear with reduced opacity

### Integration Points:
- **Mock API**: Alerts loaded from `/data/mockData.ts`
- **Real API Placeholder**: Replace with backend endpoint `/api/alerts`
- **Push Notifications**: Integrate with FCM or browser push API

---

## User Flow 3: Reporting an Issue

### Steps:
1. **Access Report Form**
   - User clicks "Report Issue" from home or bottom navigation
   
2. **Select Category**
   - User chooses from predefined categories:
     - Road Damage
     - Street Lighting
     - Waste Management
     - Water Leak
     - Graffiti
     - Broken Sidewalk
     - Traffic Signal
     - Park Maintenance
     - Other

3. **Describe Issue**
   - User enters detailed description (up to 500 characters)
   - Character counter provides feedback

4. **Add Location**
   - User manually enters address OR
   - User clicks location button to use geolocation
   - Location is geotagged with coordinates

5. **Upload Photos** (Optional)
   - User can add up to 3 photos
   - Photos help city workers verify and prioritize issues
   - Mock implementation uses Unsplash placeholder

6. **Submit Report**
   - Form validation ensures required fields are complete
   - Progress bar shows completion percentage
   - On submit:
     - Unique ticket ID is generated
     - Report is saved to state
     - Confirmation alert is added to home feed

7. **View Confirmation**
   - Success screen shows:
     - Ticket ID
     - Expected timeline with milestones:
       - Submitted (today)
       - Under Review (within 24hrs)
       - In Progress (2-5 days)
       - Resolved (5-10 days)
   
8. **Return to Home**
   - User clicks "Back to Home" button
   - Can track report status in future (feature placeholder)

### Integration Points:
- **Mock API**: Reports saved to component state
- **Real API**: POST to `/api/reports` with multipart/form-data for photos
- **Geolocation**: Uses browser navigator.geolocation API
- **Photo Upload**: Replace mock with actual file upload to cloud storage
- **Background Sync**: Service worker syncs offline reports when connection restored

---

## User Flow 4: Receiving & Tracking Updates

### Steps:
1. **Notification Received**
   - User receives push notification (when enabled)
   - Notification shows in system tray
   - Badge count appears on app icon

2. **Accessing Notifications Center**
   - User clicks bell icon in header (shows unread count)
   - Navigates to Notifications Center

3. **Viewing Notifications**
   - Tabs allow filtering:
     - All notifications
     - Unread only
     - Read only
   - Each notification shows full details

4. **Managing Notifications**
   - **Mark as Read**: Individual or batch
   - **Snooze**: Postpone notification for 1 hour
   - Toast confirmation for actions

5. **Notification Settings**
   - User clicks settings icon
   - Can toggle:
     - Push notifications on/off
     - Individual category notifications:
       - Air Quality Alerts
       - Traffic Updates
       - Utility Alerts
       - Emergency Alerts

6. **Return to Home**
   - User clicks back button
   - Updated notification count reflects changes

### Integration Points:
- **Push Notifications**: Service worker handles push events
- **FCM Integration**: Replace placeholder with Firebase Cloud Messaging
- **Browser Push**: Use Web Push API with VAPID keys
- **Backend**: POST notification preferences to `/api/user/preferences`

---

## Additional Features

### Map & Commuter Assistant
- **Live Traffic View**: Visual heatmap showing traffic conditions
- **Route Planning**: Origin/destination input with route calculation
- **Alternative Routes**: Displays time savings for each option
- **Public Transit**: Shows bus/metro options with departure times
- **AQI Display**: Real-time air quality index widget

### Service Status Dashboard
- **Utility Monitoring**: Water, power, internet status by zone
- **Subscription Management**: Toggle alerts for each service
- **Outage Information**: ETA for restoration, affected areas
- **Recent Updates**: Timeline of service changes
- **Live Status Indicator**: Pulsing badge for real-time data

### Local Services Directory
- **Category Filtering**: Hospitals, pharmacies, shelters, community centers
- **Search**: Find services by name or address
- **Distance**: Shows proximity to user's location
- **Hours & Status**: Open/closed indicator
- **Quick Actions**:
  - Click-to-call: Initiates phone call
  - Directions: Opens in maps app
- **Emergency Notice**: Prominent 911 reminder

---

## Offline Support

### Cached Content:
- Home page and main UI components
- User profile and preferences
- Previously loaded alerts and notifications
- Service status data (stale-while-revalidate)

### Offline Capabilities:
- View cached alerts and services
- Draft issue reports (synced when online)
- Access notification history
- View local services directory

### Online Detection:
- Visual indicator when offline
- Toast notification on connection loss/restoration
- Automatic data sync when connection restored

---

## Accessibility Features

### Implemented:
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Touch-friendly tap targets (minimum 44x44px)
- Screen reader friendly

### Future Enhancements:
- High contrast mode
- Text size adjustment
- Reduced motion option
- Voice commands
- Multi-language support

---

## Performance Optimizations

### PWA Features:
- Service worker caching
- Offline-first architecture
- Install prompt for home screen
- Splash screen
- App shortcuts

### Bundle Size:
- Code splitting by route
- Lazy loading of components
- Tree shaking of unused code
- Minification and compression

### Mobile Optimizations:
- Mobile-first responsive design
- Touch gestures
- Fast initial load
- Smooth animations (60fps)
- Reduced data usage

---

## Integration Checklist

### Backend APIs to Implement:
- [ ] `POST /api/auth/register` - User registration
- [ ] `POST /api/auth/login` - User authentication
- [ ] `GET /api/alerts` - Fetch personalized alerts
- [ ] `POST /api/reports` - Submit issue report with photos
- [ ] `GET /api/reports/:id` - Get report status
- [ ] `GET /api/services/status` - Get utility service status
- [ ] `POST /api/user/preferences` - Update notification preferences
- [ ] `GET /api/local-services` - Fetch nearby services
- [ ] `GET /api/routes` - Get route recommendations
- [ ] `POST /api/push/subscribe` - Subscribe to push notifications

### Third-Party Services:
- [ ] Firebase Cloud Messaging (FCM) for push notifications
- [ ] Google Maps API for mapping and directions
- [ ] Geolocation API for user location
- [ ] Cloud storage for photo uploads (AWS S3, Cloudinary, etc.)
- [ ] Real-time traffic data API
- [ ] Air quality index (AQI) API

### Security Considerations:
- [ ] Implement authentication (JWT or session-based)
- [ ] Validate and sanitize all user inputs
- [ ] Secure photo upload with file type and size validation
- [ ] Rate limiting on API endpoints
- [ ] HTTPS only in production
- [ ] Content Security Policy (CSP) headers
- [ ] No PII in localStorage (use secure backend storage)

---

## Testing Recommendations

### Unit Tests:
- Component rendering
- User interactions (clicks, form submissions)
- State management
- Data validation

### Integration Tests:
- User flows end-to-end
- API integration with mock server
- Offline functionality
- Push notification handling

### PWA Tests:
- Service worker registration
- Cache functionality
- Install prompt
- Offline mode
- Background sync

### Accessibility Tests:
- Screen reader compatibility
- Keyboard navigation
- Color contrast
- Touch target sizes

---

## Deployment Notes

### Environment Variables:
```
VITE_API_BASE_URL=https://api.citizenconnect.city
VITE_GOOGLE_MAPS_API_KEY=your_maps_key
VITE_FCM_VAPID_PUBLIC_KEY=your_vapid_key
VITE_AQI_API_KEY=your_aqi_key
```

### Build Command:
```bash
npm run build
```

### PWA Manifest:
- Update icons in `/public` directory
- Update `manifest.json` with production URLs
- Generate icons in required sizes (192x192, 512x512)

### Service Worker:
- Update cache version on each deployment
- Test offline functionality before release
- Monitor service worker updates in production

---

## Support & Feedback

For issues or feature requests:
- Report via in-app feedback (placeholder)
- Email: support@citizenconnect.city (placeholder)
- Community forum: forum.citizenconnect.city (placeholder)
