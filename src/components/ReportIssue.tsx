import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  ChevronRight, 
  Camera, 
  MapPin, 
  Upload,
  CheckCircle,
  X
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Progress } from './ui/progress';

interface ReportIssueProps {
  onBack: () => void;
  onSubmit: (report: any) => void;
}

export function ReportIssue({ onBack, onSubmit }: ReportIssueProps) {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [ticketId] = useState(`TKT-2024-${Math.floor(Math.random() * 10000)}`);

  const categories = [
    'Road Damage',
    'Street Lighting',
    'Waste Management',
    'Water Leak',
    'Graffiti',
    'Broken Sidewalk',
    'Traffic Signal',
    'Park Maintenance',
    'Other'
  ];

  const handlePhotoUpload = () => {
    // Mock photo upload - in real app would handle file input
    const mockPhoto = `https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop`;
    if (photos.length < 3) {
      setPhotos([...photos, mockPhoto]);
    }
  };

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const getCurrentLocation = () => {
    // Mock geolocation - in real app would use navigator.geolocation
    setLocation('123 Main St, Downtown (40.7128, -74.0060)');
  };

  const handleSubmit = () => {
    const report = {
      category,
      description,
      location,
      photos,
      ticketId,
      status: 'submitted',
      createdAt: new Date()
    };
    onSubmit(report);
    setStep('success');
  };

  const isValid = category && description && location;

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2>Report Submitted!</h2>
          <p className="text-gray-600">
            Your issue has been reported to the city department.
          </p>
          <Card className="p-4 bg-blue-50 border-blue-200">
            <p className="text-sm text-gray-600 mb-1">Ticket ID</p>
            <p className="text-xl text-blue-600">{ticketId}</p>
          </Card>
          <div className="space-y-2 text-left">
            <p className="text-sm">Expected Timeline:</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm text-gray-600">Submitted - Today</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <p className="text-sm text-gray-600">Under Review - Within 24hrs</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <p className="text-sm text-gray-600">In Progress - 2-5 days</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <p className="text-sm text-gray-600">Resolved - 5-10 days</p>
              </div>
            </div>
          </div>
          <Button onClick={onBack} className="w-full">
            Back to Home
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="p-4 max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ChevronRight className="w-5 h-5 rotate-180" />
            </Button>
            <h1>Report an Issue</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        <Card className="p-4 bg-blue-50 border-blue-200">
          <p className="text-sm text-gray-700">
            Help us keep the city in great shape! Report issues and we'll work to resolve them quickly.
          </p>
        </Card>

        <Card className="p-6 space-y-6">
          {/* Category Selection */}
          <div className="space-y-2">
            <Label htmlFor="category">Issue Category *</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe the issue in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
            <p className="text-xs text-gray-500">
              {description.length}/500 characters
            </p>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location *</Label>
            <div className="flex gap-2">
              <Input
                id="location"
                placeholder="Enter address or use current location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <Button
                type="button"
                variant="outline"
                onClick={getCurrentLocation}
              >
                <MapPin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Photo Upload */}
          <div className="space-y-2">
            <Label>Photos (Optional)</Label>
            <p className="text-sm text-gray-600">Add up to 3 photos</p>
            <div className="grid grid-cols-3 gap-3">
              {photos.map((photo, index) => (
                <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img src={photo} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-1 right-1 h-6 w-6"
                    onClick={() => removePhoto(index)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {photos.length < 3 && (
                <button
                  onClick={handlePhotoUpload}
                  className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 hover:border-gray-400 hover:bg-gray-50 transition-colors"
                >
                  <Camera className="w-6 h-6 text-gray-400" />
                  <span className="text-xs text-gray-600">Add Photo</span>
                </button>
              )}
            </div>
          </div>

          {/* Validation Progress */}
          {(category || description || location) && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Form Completion</span>
                <span className="text-gray-900">
                  {Math.round(([category, description, location].filter(Boolean).length / 3) * 100)}%
                </span>
              </div>
              <Progress 
                value={([category, description, location].filter(Boolean).length / 3) * 100} 
              />
            </div>
          )}

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={!isValid}
            className="w-full"
          >
            <Upload className="w-4 h-4 mr-2" />
            Submit Report
          </Button>
        </Card>
      </div>
    </div>
  );
}
