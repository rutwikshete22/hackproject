import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { 
  ChevronRight, 
  Bell,
  BellOff,
  Wind,
  Car,
  Zap,
  AlertTriangle,
  Clock,
  Check,
  Settings
} from 'lucide-react';
import { Alert } from '../data/mockData';

interface NotificationsCenterProps {
  alerts: Alert[];
  onBack: () => void;
  onMarkAsRead: (alertId: string) => void;
  onMarkAllAsRead: () => void;
  onSnooze: (alertId: string, duration: number) => void;
}

export function NotificationsCenter({ 
  alerts, 
  onBack, 
  onMarkAsRead,
  onMarkAllAsRead,
  onSnooze
}: NotificationsCenterProps) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [categorySettings, setCategorySettings] = useState({
    aqi: true,
    traffic: true,
    utility: true,
    emergency: true
  });

  const unreadAlerts = alerts.filter(a => !a.read);
  const readAlerts = alerts.filter(a => a.read);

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
        return 'bg-red-100 border-red-200';
      case 'high':
        return 'bg-orange-100 border-orange-200';
      case 'medium':
        return 'bg-yellow-100 border-yellow-200';
      case 'low':
        return 'bg-blue-100 border-blue-200';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const toggleCategorySetting = (category: keyof typeof categorySettings) => {
    setCategorySettings({
      ...categorySettings,
      [category]: !categorySettings[category]
    });
  };

  const AlertCard = ({ alert }: { alert: Alert }) => (
    <Card className={`p-4 border-l-4 ${getSeverityColor(alert.severity)}`}>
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
            <div className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap">
              <Clock className="w-3 h-3" />
              {formatTime(alert.timestamp)}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {!alert.read && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onMarkAsRead(alert.id)}
              >
                <Check className="w-4 h-4 mr-1" />
                Mark as Read
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onSnooze(alert.id, 60)}
            >
              <Clock className="w-4 h-4 mr-1" />
              Snooze 1h
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );

  if (showSettings) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="p-4 max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={() => setShowSettings(false)}>
                <ChevronRight className="w-5 h-5 rotate-180" />
              </Button>
              <h1>Notification Settings</h1>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4 space-y-4">
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Push Notifications</Label>
                <p className="text-sm text-gray-600">
                  Receive alerts and updates in real-time
                </p>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>

            <div className="border-t pt-6 space-y-4">
              <h3>Notification Categories</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Wind className="w-5 h-5 text-orange-600" />
                    <div>
                      <Label>Air Quality Alerts</Label>
                      <p className="text-sm text-gray-600">AQI updates and warnings</p>
                    </div>
                  </div>
                  <Switch
                    checked={categorySettings.aqi}
                    onCheckedChange={() => toggleCategorySetting('aqi')}
                    disabled={!notificationsEnabled}
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Car className="w-5 h-5 text-blue-600" />
                    <div>
                      <Label>Traffic Updates</Label>
                      <p className="text-sm text-gray-600">Route changes and delays</p>
                    </div>
                  </div>
                  <Switch
                    checked={categorySettings.traffic}
                    onCheckedChange={() => toggleCategorySetting('traffic')}
                    disabled={!notificationsEnabled}
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-yellow-600" />
                    <div>
                      <Label>Utility Alerts</Label>
                      <p className="text-sm text-gray-600">Service outages and maintenance</p>
                    </div>
                  </div>
                  <Switch
                    checked={categorySettings.utility}
                    onCheckedChange={() => toggleCategorySetting('utility')}
                    disabled={!notificationsEnabled}
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <div>
                      <Label>Emergency Alerts</Label>
                      <p className="text-sm text-gray-600">Critical safety information</p>
                    </div>
                  </div>
                  <Switch
                    checked={categorySettings.emergency}
                    onCheckedChange={() => toggleCategorySetting('emergency')}
                    disabled={!notificationsEnabled}
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="p-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ChevronRight className="w-5 h-5 rotate-180" />
            </Button>
            <div className="flex-1">
              <h1>Notifications</h1>
              {unreadAlerts.length > 0 && (
                <p className="text-sm text-gray-600">
                  {unreadAlerts.length} unread notification{unreadAlerts.length !== 1 ? 's' : ''}
                </p>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSettings(true)}
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Action Bar */}
        {alerts.length > 0 && (
          <div className="flex items-center justify-between">
            {unreadAlerts.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={onMarkAllAsRead}
              >
                <Check className="w-4 h-4 mr-2" />
                Mark All as Read
              </Button>
            )}
            <div className="flex-1"></div>
            <Badge variant="secondary">
              {alerts.length} total
            </Badge>
          </div>
        )}

        {/* Notifications List */}
        {alerts.length === 0 ? (
          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <BellOff className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-gray-900 mb-1">No notifications</h3>
            <p className="text-sm text-gray-600">
              You're all caught up! We'll notify you when something needs your attention.
            </p>
          </Card>
        ) : (
          <Tabs defaultValue="all" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">
                All ({alerts.length})
              </TabsTrigger>
              <TabsTrigger value="unread">
                Unread ({unreadAlerts.length})
              </TabsTrigger>
              <TabsTrigger value="read">
                Read ({readAlerts.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3">
              {alerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </TabsContent>

            <TabsContent value="unread" className="space-y-3">
              {unreadAlerts.length === 0 ? (
                <Card className="p-8 text-center">
                  <Check className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <p className="text-gray-600">No unread notifications</p>
                </Card>
              ) : (
                unreadAlerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))
              )}
            </TabsContent>

            <TabsContent value="read" className="space-y-3">
              {readAlerts.length === 0 ? (
                <Card className="p-8 text-center">
                  <Bell className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No read notifications</p>
                </Card>
              ) : (
                readAlerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
