import { Alert } from '../data/mockData';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Bell, Wind, Car, Zap, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface HomePageProps {
  alerts: Alert[];
  userName: string;
  onNavigate: (page: string, data?: any) => void;
  onMarkAsRead: (alertId: string) => void;
}

export function HomePage({ alerts, userName, onNavigate, onMarkAsRead }: HomePageProps) {
  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'aqi':
        return <Wind className="w-5 h-5" />;
      case 'traffic':
        return <Car className="w-5 h-5" />;
      case 'utility':
        return <Zap className="w-5 h-5" />;
      case 'emergency':
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'high':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="p-4 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-gray-900">Hello, {userName}</h1>
              <p className="text-sm text-gray-600">Here's what's happening in your city</p>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="relative"
              onClick={() => onNavigate('notifications')}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Card 
            className="p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('map')}
          >
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-full">
                <Car className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Plan Route</p>
              </div>
            </div>
          </Card>
          <Card 
            className="p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('report')}
          >
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-full">
                <AlertTriangle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Report Issue</p>
              </div>
            </div>
          </Card>
          <Card 
            className="p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('services')}
          >
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-3 rounded-full">
                <Zap className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Service Status</p>
              </div>
            </div>
          </Card>
          <Card 
            className="p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('local')}
          >
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-3 rounded-full">
                <CheckCircle className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Local Services</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Active Alerts Feed */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900">Active Alerts</h2>
            {alerts.length > 0 && (
              <Badge variant="secondary">{alerts.length} total</Badge>
            )}
          </div>

          {alerts.length === 0 ? (
            <Card className="p-8 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <p className="text-gray-600">No active alerts right now</p>
              <p className="text-sm text-gray-500 mt-1">You'll be notified when something needs your attention</p>
            </Card>
          ) : (
            alerts.map((alert) => (
              <Card 
                key={alert.id}
                className={`p-4 border-l-4 ${getSeverityColor(alert.severity)} transition-all ${
                  !alert.read ? 'bg-white' : 'bg-gray-50 opacity-75'
                }`}
              >
                <div className="flex gap-3">
                  <div className={`p-2 rounded-full h-fit ${
                    alert.severity === 'critical' ? 'bg-red-200' :
                    alert.severity === 'high' ? 'bg-orange-200' :
                    alert.severity === 'medium' ? 'bg-yellow-200' :
                    'bg-blue-200'
                  }`}>
                    {getAlertIcon(alert.type)}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-gray-900">{alert.title}</h3>
                          {!alert.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{alert.message}</p>
                        {alert.location && (
                          <p className="text-xs text-gray-500 mt-1">📍 {alert.location}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        {formatTime(alert.timestamp)}
                      </div>
                    </div>
                    {alert.actionButtons && alert.actionButtons.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {alert.actionButtons.map((btn, idx) => (
                          <Button
                            key={idx}
                            size="sm"
                            variant={idx === 0 ? 'default' : 'outline'}
                            onClick={() => {
                              if (!alert.read) onMarkAsRead(alert.id);
                              if (btn.action === 'view-route' || btn.action === 'alt-route') {
                                onNavigate('map');
                              } else if (btn.action === 'view-aqi') {
                                onNavigate('map');
                              }
                            }}
                          >
                            {btn.label}
                          </Button>
                        ))}
                        {!alert.read && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => onMarkAsRead(alert.id)}
                          >
                            Mark as Read
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
