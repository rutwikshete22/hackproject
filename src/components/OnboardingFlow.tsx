import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Card } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Progress } from './ui/progress';
import { UserProfile } from '../data/mockData';

interface OnboardingFlowProps {
  onComplete: (profile: Partial<UserProfile>) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    medicalFlags: [],
    commutePatterns: {
      frequency: 'daily',
      preferredMode: [],
      commonRoutes: []
    },
    notificationsEnabled: false,
    serviceSubscriptions: []
  });

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const toggleMedicalFlag = (flag: string) => {
    const current = profile.medicalFlags || [];
    setProfile({
      ...profile,
      medicalFlags: current.includes(flag)
        ? current.filter(f => f !== flag)
        : [...current, flag]
    });
  };

  const toggleTransportMode = (mode: string) => {
    const current = profile.commutePatterns?.preferredMode || [];
    setProfile({
      ...profile,
      commutePatterns: {
        ...profile.commutePatterns!,
        preferredMode: current.includes(mode)
          ? current.filter(m => m !== mode)
          : [...current, mode]
      }
    });
  };

  const toggleSubscription = (service: string) => {
    const current = profile.serviceSubscriptions || [];
    setProfile({
      ...profile,
      serviceSubscriptions: current.includes(service)
        ? current.filter(s => s !== service)
        : [...current, service]
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-4 flex items-center justify-center">
      <Card className="w-full max-w-md p-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2>Welcome to CitizenConnect</h2>
            <span className="text-sm text-gray-500">Step {step} of {totalSteps}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div className="text-center space-y-2 py-4">
              <div className="text-4xl mb-2">🏙️</div>
              <h3>Stay Connected to Your City</h3>
              <p className="text-gray-600">
                Get real-time alerts, report issues, and access local services—all in one place.
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={profile.name || ''}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter your age"
                  value={profile.age || ''}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3>Health & Safety</h3>
              <p className="text-gray-600 text-sm">
                Help us personalize alerts for your health needs (optional)
              </p>
            </div>
            <div className="space-y-3">
              {['Asthma', 'Heart Condition', 'Mobility Assistance', 'Allergies', 'None'].map((flag) => (
                <div key={flag} className="flex items-center space-x-2">
                  <Checkbox
                    id={flag}
                    checked={profile.medicalFlags?.includes(flag)}
                    onCheckedChange={() => toggleMedicalFlag(flag)}
                  />
                  <Label htmlFor={flag} className="cursor-pointer">
                    {flag}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3>Commute Patterns</h3>
              <p className="text-gray-600 text-sm">
                Get personalized traffic alerts and route suggestions
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>How often do you commute?</Label>
                <RadioGroup
                  value={profile.commutePatterns?.frequency}
                  onValueChange={(value) => setProfile({
                    ...profile,
                    commutePatterns: {
                      ...profile.commutePatterns!,
                      frequency: value as 'daily' | 'weekly' | 'occasional'
                    }
                  })}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="daily" id="daily" />
                    <Label htmlFor="daily" className="cursor-pointer">Daily</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="weekly" id="weekly" />
                    <Label htmlFor="weekly" className="cursor-pointer">A few times a week</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="occasional" id="occasional" />
                    <Label htmlFor="occasional" className="cursor-pointer">Occasionally</Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="space-y-2">
                <Label>Preferred transportation</Label>
                <div className="space-y-2">
                  {['Public Transit', 'Drive', 'Walk', 'Bike', 'Rideshare'].map((mode) => (
                    <div key={mode} className="flex items-center space-x-2">
                      <Checkbox
                        id={mode}
                        checked={profile.commutePatterns?.preferredMode?.includes(mode)}
                        onCheckedChange={() => toggleTransportMode(mode)}
                      />
                      <Label htmlFor={mode} className="cursor-pointer">{mode}</Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3>Notifications & Services</h3>
              <p className="text-gray-600 text-sm">
                Choose what updates you want to receive
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <Label>Enable Push Notifications</Label>
                  <p className="text-sm text-gray-600">Get real-time alerts and updates</p>
                </div>
                <Checkbox
                  checked={profile.notificationsEnabled}
                  onCheckedChange={(checked) => setProfile({ 
                    ...profile, 
                    notificationsEnabled: checked as boolean 
                  })}
                />
              </div>
              <div className="space-y-2">
                <Label>Subscribe to service alerts</Label>
                <div className="space-y-2">
                  {[
                    { id: 'water', label: '💧 Water Service', desc: 'Outages and maintenance' },
                    { id: 'power', label: '⚡ Power Service', desc: 'Grid status and updates' },
                    { id: 'internet', label: '📡 Internet Service', desc: 'Network status' }
                  ].map((service) => (
                    <div key={service.id} className="flex items-start space-x-2 p-2 border rounded">
                      <Checkbox
                        id={service.id}
                        checked={profile.serviceSubscriptions?.includes(service.id)}
                        onCheckedChange={() => toggleSubscription(service.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <Label htmlFor={service.id} className="cursor-pointer">
                          {service.label}
                        </Label>
                        <p className="text-xs text-gray-600">{service.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-4">
          {step > 1 && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              Back
            </Button>
          )}
          <Button onClick={handleNext} className="flex-1">
            {step === totalSteps ? 'Get Started' : 'Continue'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
