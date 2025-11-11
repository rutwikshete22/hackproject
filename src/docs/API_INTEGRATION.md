# API Integration Guide

This document outlines the API endpoints needed to transform CitizenConnect from a frontend prototype with mock data to a fully functional application with backend integration.

## Base URL

```
Production: https://api.citizenconnect.city/v1
Development: http://localhost:3000/api/v1
```

---

## Authentication

### POST /auth/register
Register a new user account.

**Request:**
```json
{
  "name": "Alex Johnson",
  "email": "alex@example.com",
  "password": "securePassword123",
  "age": 32,
  "medicalFlags": ["Asthma"],
  "commutePatterns": {
    "frequency": "daily",
    "preferredMode": ["Public Transit", "Walk"],
    "commonRoutes": ["Home to Downtown"]
  }
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_abc123",
    "name": "Alex Johnson",
    "email": "alex@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### POST /auth/login
Authenticate existing user.

**Request:**
```json
{
  "email": "alex@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "user_abc123",
    "name": "Alex Johnson",
    "email": "alex@example.com",
    "profile": { /* full profile */ }
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## User Profile

### GET /user/profile
Get current user's profile.

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "id": "user_abc123",
  "name": "Alex Johnson",
  "age": 32,
  "medicalFlags": ["Asthma"],
  "commutePatterns": {
    "frequency": "daily",
    "preferredMode": ["Public Transit", "Walk"],
    "commonRoutes": ["Home to Downtown"]
  },
  "notificationsEnabled": true,
  "serviceSubscriptions": ["water", "power", "internet"],
  "zone": "Zone 2B"
}
```

### PATCH /user/profile
Update user profile.

**Request:**
```json
{
  "medicalFlags": ["Asthma", "Allergies"],
  "notificationsEnabled": false
}
```

### PUT /user/preferences
Update notification preferences.

**Request:**
```json
{
  "notificationsEnabled": true,
  "categories": {
    "aqi": true,
    "traffic": true,
    "utility": true,
    "emergency": true
  },
  "serviceSubscriptions": ["water", "power"]
}
```

---

## Alerts

### GET /alerts
Get personalized alerts for current user.

**Query Parameters:**
- `limit` (optional): Number of alerts to return (default: 20)
- `offset` (optional): Pagination offset
- `unread` (optional): Filter unread alerts only (true/false)
- `type` (optional): Filter by type (aqi, traffic, utility, emergency)

**Response:**
```json
{
  "alerts": [
    {
      "id": "alert_xyz789",
      "type": "aqi",
      "title": "Poor Air Quality Alert",
      "message": "AQI is 156 (Unhealthy). Limit outdoor activities...",
      "severity": "high",
      "timestamp": "2024-11-11T10:30:00Z",
      "location": "Downtown",
      "read": false,
      "actionButtons": [
        {
          "label": "View Details",
          "action": "view-aqi",
          "url": "/map?layer=aqi"
        }
      ]
    }
  ],
  "pagination": {
    "total": 45,
    "limit": 20,
    "offset": 0
  }
}
```

### PATCH /alerts/:id/read
Mark alert as read.

**Response:**
```json
{
  "success": true,
  "alert": {
    "id": "alert_xyz789",
    "read": true
  }
}
```

### POST /alerts/read-all
Mark all alerts as read.

**Response:**
```json
{
  "success": true,
  "updated": 12
}
```

---

## Issue Reports

### POST /reports
Submit a new issue report.

**Content-Type:** `multipart/form-data`

**Form Fields:**
- `category` (string): Issue category
- `description` (string): Detailed description
- `latitude` (number): Location latitude
- `longitude` (number): Location longitude
- `address` (string): Human-readable address
- `photos[]` (files): Up to 3 image files

**Response:**
```json
{
  "success": true,
  "report": {
    "id": "report_123",
    "ticketId": "TKT-2024-1156",
    "category": "Road Damage",
    "description": "Large pothole causing traffic hazard",
    "location": {
      "lat": 40.7128,
      "lng": -74.0060,
      "address": "123 Main St"
    },
    "photos": [
      "https://cdn.citizenconnect.city/reports/photo1.jpg"
    ],
    "status": "submitted",
    "timeline": [
      {
        "status": "Submitted",
        "timestamp": "2024-11-11T14:00:00Z",
        "note": "Report received"
      }
    ],
    "createdAt": "2024-11-11T14:00:00Z"
  }
}
```

### GET /reports
Get user's submitted reports.

**Query Parameters:**
- `status` (optional): Filter by status
- `limit` (optional): Number per page
- `offset` (optional): Pagination

**Response:**
```json
{
  "reports": [
    {
      "id": "report_123",
      "ticketId": "TKT-2024-1156",
      "category": "Road Damage",
      "status": "in-progress",
      "createdAt": "2024-11-11T14:00:00Z",
      "updatedAt": "2024-11-11T16:30:00Z"
    }
  ]
}
```

### GET /reports/:id
Get detailed report status.

**Response:**
```json
{
  "report": {
    "id": "report_123",
    "ticketId": "TKT-2024-1156",
    "category": "Road Damage",
    "description": "Large pothole...",
    "status": "in-progress",
    "timeline": [
      {
        "status": "Submitted",
        "timestamp": "2024-11-11T14:00:00Z",
        "note": "Report received"
      },
      {
        "status": "Verified",
        "timestamp": "2024-11-11T15:00:00Z",
        "note": "Issue verified by inspection team"
      },
      {
        "status": "Assigned",
        "timestamp": "2024-11-11T16:30:00Z",
        "note": "Assigned to maintenance crew #7"
      }
    ],
    "estimatedResolution": "2024-11-15T12:00:00Z"
  }
}
```

---

## Service Status

### GET /services/status
Get utility service status by zone.

**Query Parameters:**
- `zone` (optional): User's zone (auto-detected from profile if not provided)

**Response:**
```json
{
  "zone": "Zone 2B",
  "services": [
    {
      "id": "svc_water_2b",
      "service": "water",
      "zone": "Zone 2B",
      "status": "operational",
      "message": "All systems operational",
      "affectedAreas": [],
      "lastUpdated": "2024-11-11T17:00:00Z"
    },
    {
      "id": "svc_power_3a",
      "service": "power",
      "zone": "Zone 3A",
      "status": "degraded",
      "message": "Scheduled maintenance in progress",
      "eta": "2024-11-12T16:00:00Z",
      "affectedAreas": ["Downtown", "Market District"],
      "lastUpdated": "2024-11-11T17:00:00Z"
    }
  ]
}
```

### GET /services/updates
Get recent service updates.

**Response:**
```json
{
  "updates": [
    {
      "id": "upd_123",
      "service": "water",
      "zone": "Zone 2B",
      "type": "restoration",
      "message": "Water service restored in Zone 2B",
      "timestamp": "2024-11-11T12:00:00Z"
    }
  ]
}
```

---

## Routes & Traffic

### POST /routes/plan
Get route recommendations with traffic data.

**Request:**
```json
{
  "origin": {
    "lat": 40.7128,
    "lng": -74.0060
  },
  "destination": {
    "lat": 40.7589,
    "lng": -73.9851
  },
  "mode": "drive",
  "departureTime": "2024-11-11T08:00:00Z"
}
```

**Response:**
```json
{
  "mainRoute": {
    "id": "route_main",
    "duration": "28 min",
    "distance": "5.2 mi",
    "trafficLevel": "heavy",
    "polyline": "encoded_polyline_string",
    "steps": [
      {
        "instruction": "Head north on Main St",
        "distance": "0.5 mi",
        "duration": "2 min"
      }
    ]
  },
  "alternativeRoutes": [
    {
      "id": "route_alt1",
      "name": "Via River Road",
      "duration": "22 min",
      "distance": "5.8 mi",
      "savings": "6 min faster",
      "trafficLevel": "moderate"
    }
  ]
}
```

### GET /traffic/hotspots
Get current traffic hotspots.

**Response:**
```json
{
  "hotspots": [
    {
      "id": "hotspot_1",
      "location": "Main St & 5th Ave",
      "coordinates": {
        "lat": 40.7150,
        "lng": -74.0070
      },
      "level": "severe",
      "delay": "15 min",
      "cause": "Accident",
      "lastUpdated": "2024-11-11T17:00:00Z"
    }
  ]
}
```

### GET /transit/options
Get public transit options.

**Query Parameters:**
- `origin_lat`, `origin_lng`
- `dest_lat`, `dest_lng`
- `departure_time` (optional)

**Response:**
```json
{
  "options": [
    {
      "id": "transit_1",
      "line": "Bus 42",
      "type": "bus",
      "departure": "5 min",
      "arrivalTime": "2024-11-11T08:40:00Z",
      "duration": "35 min",
      "stops": 12,
      "fare": "$2.75"
    }
  ]
}
```

---

## Local Services

### GET /services/local
Get nearby services.

**Query Parameters:**
- `category` (optional): hospital, pharmacy, shelter, community
- `lat`, `lng` (optional): Search location (defaults to user location)
- `radius` (optional): Search radius in miles (default: 5)
- `limit` (optional): Results per page

**Response:**
```json
{
  "services": [
    {
      "id": "svc_hosp_1",
      "name": "City General Hospital",
      "category": "hospital",
      "address": "456 Healthcare Ave",
      "phone": "(555) 123-4567",
      "location": {
        "lat": 40.7150,
        "lng": -74.0080
      },
      "hours": "24/7",
      "distance": "0.8 mi",
      "isOpen": true,
      "rating": 4.5,
      "emergency": true
    }
  ]
}
```

---

## Air Quality

### GET /aqi/current
Get current air quality index.

**Query Parameters:**
- `lat`, `lng` (optional): Location (defaults to user location)

**Response:**
```json
{
  "aqi": 156,
  "level": "Unhealthy",
  "primaryPollutant": "PM2.5",
  "healthRecommendations": [
    "Limit outdoor activities if you have respiratory conditions",
    "Consider wearing a mask outdoors"
  ],
  "forecast": [
    {
      "date": "2024-11-12",
      "aqi": 120,
      "level": "Unhealthy for Sensitive Groups"
    }
  ],
  "timestamp": "2024-11-11T17:00:00Z"
}
```

---

## Push Notifications

### POST /push/subscribe
Subscribe device to push notifications.

**Request:**
```json
{
  "subscription": {
    "endpoint": "https://fcm.googleapis.com/fcm/send/...",
    "keys": {
      "p256dh": "BG5u...",
      "auth": "tBHI..."
    }
  },
  "deviceType": "mobile",
  "categories": ["aqi", "traffic", "utility", "emergency"]
}
```

**Response:**
```json
{
  "success": true,
  "subscriptionId": "sub_abc123"
}
```

### DELETE /push/unsubscribe
Unsubscribe from push notifications.

**Request:**
```json
{
  "subscriptionId": "sub_abc123"
}
```

---

## WebSocket (Real-time Updates)

### Connection
```javascript
const ws = new WebSocket('wss://api.citizenconnect.city/ws');

ws.onopen = () => {
  // Authenticate
  ws.send(JSON.stringify({
    type: 'auth',
    token: 'user_token_here'
  }));
};

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  
  // Handle different message types
  switch(data.type) {
    case 'alert':
      // New alert received
      console.log('New alert:', data.payload);
      break;
    case 'service_update':
      // Service status changed
      console.log('Service update:', data.payload);
      break;
    case 'report_update':
      // User's report status changed
      console.log('Report update:', data.payload);
      break;
  }
};
```

### Message Types

**New Alert:**
```json
{
  "type": "alert",
  "payload": {
    "id": "alert_new123",
    "type": "emergency",
    "title": "Weather Warning",
    "message": "Severe thunderstorm approaching your area",
    "severity": "critical",
    "timestamp": "2024-11-11T18:00:00Z"
  }
}
```

**Service Update:**
```json
{
  "type": "service_update",
  "payload": {
    "service": "power",
    "zone": "Zone 2B",
    "status": "outage",
    "message": "Unexpected power outage affecting Downtown",
    "eta": "2024-11-11T20:00:00Z"
  }
}
```

**Report Update:**
```json
{
  "type": "report_update",
  "payload": {
    "reportId": "report_123",
    "ticketId": "TKT-2024-1156",
    "status": "resolved",
    "note": "Pothole has been repaired"
  }
}
```

---

## Error Responses

All endpoints return standardized error responses:

```json
{
  "success": false,
  "error": {
    "code": "INVALID_INPUT",
    "message": "Category is required",
    "field": "category"
  }
}
```

### Common Error Codes
- `UNAUTHORIZED` - Invalid or missing auth token
- `FORBIDDEN` - User doesn't have permission
- `NOT_FOUND` - Resource not found
- `INVALID_INPUT` - Validation error
- `RATE_LIMIT_EXCEEDED` - Too many requests
- `SERVER_ERROR` - Internal server error

---

## Rate Limiting

- 100 requests per minute per user for most endpoints
- 10 requests per minute for report submission
- 1000 requests per minute for service status (cached)

Headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1699721400
```

---

## Security Notes

1. **Authentication**: Use JWT tokens with 24-hour expiration
2. **HTTPS Only**: All API calls must use HTTPS in production
3. **CORS**: Configure allowed origins
4. **File Upload**: Validate file types and sizes (max 5MB per photo)
5. **Input Validation**: Sanitize all user inputs
6. **Rate Limiting**: Implement to prevent abuse
7. **PII Protection**: Never log or expose sensitive user data

---

## Testing Endpoints

Use the mock data from `/data/mockData.ts` to simulate API responses during development. Replace with real API calls when backend is ready.

Example integration in component:
```typescript
// Before (mock data)
import { mockAlerts } from '../data/mockData';
const [alerts, setAlerts] = useState(mockAlerts);

// After (real API)
const [alerts, setAlerts] = useState([]);
useEffect(() => {
  fetch('/api/alerts', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
  .then(r => r.json())
  .then(data => setAlerts(data.alerts));
}, []);
```
