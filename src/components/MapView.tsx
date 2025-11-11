import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  TrendingUp, 
  Bus, 
  Train,
  AlertCircle,
  ChevronRight,
  Search
} from 'lucide-react';
import { TrafficRoute } from '../data/mockData';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';

interface MapViewProps {
  onBack: () => void;
}

export function MapView({ onBack }: MapViewProps) {
  const [origin, setOrigin] = useState('Current Location');
  const [destination, setDestination] = useState('');
  const [showRoutes, setShowRoutes] = useState(false);

  // Mock traffic data
  const currentRoute: TrafficRoute = {
    id: '1',
    from: origin,
    to: destination || 'Downtown',
    duration: '28 min',
    distance: '5.2 mi',
    trafficLevel: 'heavy',
    alternativeRoutes: [
      { name: 'Via River Road', duration: '22 min', savings: '6 min faster' },
      { name: 'Via Highway 101', duration: '25 min', savings: '3 min faster' }
    ]
  };

  const trafficHotspots = [
    { location: 'Main St & 5th Ave', level: 'severe', delay: '15 min' },
    { location: 'Highway 101 North', level: 'heavy', delay: '8 min' },
    { location: 'Downtown Bridge', level: 'moderate', delay: '4 min' }
  ];

  const publicTransitOptions = [
    { line: 'Bus 42', departure: '5 min', duration: '35 min', stops: 12 },
    { line: 'Metro Blue', departure: '8 min', duration: '25 min', stops: 7 },
    { line: 'Bus 15', departure: '12 min', duration: '40 min', stops: 18 }
  ];

  const getTrafficColor = (level: string) => {
    switch (level) {
      case 'severe': return 'bg-red-500';
      case 'heavy': return 'bg-orange-500';
      case 'moderate': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  const handlePlanRoute = () => {
    if (destination) {
      setShowRoutes(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="p-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ChevronRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1>Commuter Assistant</h1>
          </div>
          
          {/* Route Input */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <MapPin className="w-5 h-5 text-green-600" />
              <Input
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="Starting point"
                className="border-0 bg-transparent p-0"
              />
            </div>
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
              <MapPin className="w-5 h-5 text-red-600" />
              <Input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where to?"
                className="border-0 bg-transparent p-0"
              />
              <Button size="sm" onClick={handlePlanRoute}>
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Map Placeholder */}
        <Card className="h-64 bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 400 300">
              <path d="M 0,150 Q 100,100 200,150 T 400,150" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M 0,100 Q 150,50 300,100 T 400,50" stroke="currentColor" strokeWidth="2" fill="none" />
              <circle cx="100" cy="120" r="4" fill="currentColor" />
              <circle cx="250" cy="140" r="4" fill="currentColor" />
              <circle cx="320" cy="90" r="4" fill="currentColor" />
            </svg>
          </div>
          <div className="text-center z-10">
            <Navigation className="w-12 h-12 text-blue-600 mx-auto mb-2" />
            <p className="text-gray-600">Interactive map view</p>
            <p className="text-sm text-gray-500">Live traffic & transit overlay</p>
          </div>
        </Card>

        {/* Live Traffic Conditions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2>Live Traffic Hotspots</h2>
            <Badge variant="outline" className="gap-1">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              Live
            </Badge>
          </div>
          {trafficHotspots.map((spot, idx) => (
            <Card key={idx} className="p-4">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${getTrafficColor(spot.level)}`}></div>
                <div className="flex-1">
                  <p className="text-gray-900">{spot.location}</p>
                  <p className="text-sm text-gray-600">+{spot.delay} delay</p>
                </div>
                <AlertCircle className="w-5 h-5 text-orange-500" />
              </div>
            </Card>
          ))}
        </div>

        {/* Routes */}
        {showRoutes && (
          <Tabs defaultValue="drive" className="space-y-3">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="drive">Drive</TabsTrigger>
              <TabsTrigger value="transit">Public Transit</TabsTrigger>
            </TabsList>

            <TabsContent value="drive" className="space-y-3">
              <div className="space-y-2">
                <h3>Recommended Route</h3>
                <Card className="p-4 border-blue-200 bg-blue-50">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-gray-900">Main Route</p>
                      <div className="flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1 text-sm">
                          <Clock className="w-4 h-4" />
                          {currentRoute.duration}
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Navigation className="w-4 h-4" />
                          {currentRoute.distance}
                        </div>
                      </div>
                    </div>
                    <Badge variant="destructive">Heavy Traffic</Badge>
                  </div>
                  <Button className="w-full">Start Navigation</Button>
                </Card>

                <h3 className="pt-2">Alternative Routes</h3>
                {currentRoute.alternativeRoutes?.map((route, idx) => (
                  <Card key={idx} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="text-gray-900">{route.name}</p>
                        <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                          <span>{route.duration}</span>
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            {route.savings}
                          </Badge>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="transit" className="space-y-3">
              <div className="space-y-2">
                <h3>Available Options</h3>
                {publicTransitOptions.map((option, idx) => (
                  <Card key={idx} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${
                        option.line.includes('Bus') ? 'bg-blue-100' : 'bg-purple-100'
                      }`}>
                        {option.line.includes('Bus') ? (
                          <Bus className="w-5 h-5 text-blue-600" />
                        ) : (
                          <Train className="w-5 h-5 text-purple-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-gray-900">{option.line}</p>
                          <Badge variant="outline" className="text-xs">
                            {option.stops} stops
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                          <span>Departs in {option.departure}</span>
                          <span>•</span>
                          <span>{option.duration} trip</span>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}

        {/* AQI Widget */}
        <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Air Quality Index</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-2xl">156</span>
                <Badge variant="destructive">Unhealthy</Badge>
              </div>
              <p className="text-sm text-gray-600 mt-1">Limit outdoor activities</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
      </div>
    </div>
  );
}
