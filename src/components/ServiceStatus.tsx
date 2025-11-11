import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { 
  ChevronRight, 
  Droplet, 
  Zap, 
  Wifi,
  CheckCircle,
  AlertCircle,
  Clock,
  Bell,
  BellOff
} from 'lucide-react';
import { ServiceStatus as ServiceStatusType } from '../data/mockData';

interface ServiceStatusProps {
  services: ServiceStatusType[];
  subscriptions: string[];
  onBack: () => void;
  onToggleSubscription: (serviceId: string) => void;
}

export function ServiceStatus({ 
  services, 
  subscriptions, 
  onBack, 
  onToggleSubscription 
}: ServiceStatusProps) {
  const getServiceIcon = (service: string) => {
    switch (service) {
      case 'water':
        return <Droplet className="w-6 h-6 text-blue-600" />;
      case 'power':
        return <Zap className="w-6 h-6 text-yellow-600" />;
      case 'internet':
        return <Wifi className="w-6 h-6 text-purple-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'degraded':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'outage':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'operational':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'degraded':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case 'outage':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getServiceName = (service: string) => {
    switch (service) {
      case 'water':
        return 'Water Service';
      case 'power':
        return 'Power Service';
      case 'internet':
        return 'Internet Service';
      default:
        return service;
    }
  };

  const formatLastUpdated = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="p-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ChevronRight className="w-5 h-5 rotate-180" />
            </Button>
            <div className="flex-1">
              <h1>Service Status</h1>
              <p className="text-sm text-gray-600">Monitor utility services in your area</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Overview */}
        <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Current Zone</p>
              <p className="text-gray-900">Zone 2B - Downtown</p>
            </div>
            <Badge variant="outline" className="gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Live Status
            </Badge>
          </div>
        </Card>

        {/* Services */}
        <div className="space-y-3">
          <h2>Your Services</h2>
          {services.map((service) => {
            const isSubscribed = subscriptions.includes(service.service);
            
            return (
              <Card key={service.id} className="p-5 space-y-4">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${
                    service.service === 'water' ? 'bg-blue-100' :
                    service.service === 'power' ? 'bg-yellow-100' :
                    'bg-purple-100'
                  }`}>
                    {getServiceIcon(service.service)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-gray-900">{getServiceName(service.service)}</h3>
                        <p className="text-sm text-gray-600">{service.zone}</p>
                      </div>
                      <Badge className={getStatusColor(service.status)}>
                        {service.status === 'operational' ? 'Operational' :
                         service.status === 'degraded' ? 'Degraded' :
                         'Outage'}
                      </Badge>
                    </div>
                    
                    <div className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
                      {getStatusIcon(service.status)}
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{service.message}</p>
                        {service.eta && (
                          <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                            <Clock className="w-4 h-4" />
                            Expected resolution: {service.eta}
                          </div>
                        )}
                      </div>
                    </div>

                    {service.affectedAreas.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600 mb-2">Affected Areas:</p>
                        <div className="flex flex-wrap gap-2">
                          {service.affectedAreas.map((area, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {area}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t mt-3">
                      <div className="flex items-center gap-2">
                        {isSubscribed ? (
                          <Bell className="w-4 h-4 text-blue-600" />
                        ) : (
                          <BellOff className="w-4 h-4 text-gray-400" />
                        )}
                        <Label htmlFor={`subscribe-${service.id}`} className="cursor-pointer">
                          {isSubscribed ? 'Subscribed to alerts' : 'Subscribe to alerts'}
                        </Label>
                      </div>
                      <Switch
                        id={`subscribe-${service.id}`}
                        checked={isSubscribed}
                        onCheckedChange={() => onToggleSubscription(service.service)}
                      />
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                      Last updated: {formatLastUpdated(service.lastUpdated)}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Recent Updates */}
        <div className="space-y-3">
          <h2>Recent Updates</h2>
          <Card className="p-4">
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="w-1 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-900">Water service restored in Zone 2B</p>
                    <span className="text-xs text-gray-500 whitespace-nowrap">2h ago</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Emergency repairs completed ahead of schedule
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-900">Scheduled power maintenance in Zone 3A</p>
                    <span className="text-xs text-gray-500 whitespace-nowrap">1d ago</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Tomorrow 2:00 PM - 4:00 PM
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm text-gray-900">Internet infrastructure upgraded</p>
                    <span className="text-xs text-gray-500 whitespace-nowrap">3d ago</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Improved speeds in all zones
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
