import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  ChevronRight,
  Search,
  Phone,
  MapPin,
  Clock,
  Navigation,
  Hospital,
  Pill,
  Home,
  Users,
  Filter,
  AlertCircle,
} from "lucide-react";
import { LocalService } from "../data/mockData";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "./ui/tabs";

interface LocalServicesProps {
  services: LocalService[];
  onBack: () => void;
}

export function LocalServices({
  services,
  onBack,
}: LocalServicesProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<string>("all");

  const getCategoryIcon = (
    category: LocalService["category"],
  ) => {
    switch (category) {
      case "hospital":
        return <Hospital className="w-5 h-5" />;
      case "pharmacy":
        return <Pill className="w-5 h-5" />;
      case "shelter":
        return <Home className="w-5 h-5" />;
      case "community":
        return <Users className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (
    category: LocalService["category"],
  ) => {
    switch (category) {
      case "hospital":
        return "bg-red-100 text-red-700";
      case "pharmacy":
        return "bg-green-100 text-green-700";
      case "shelter":
        return "bg-blue-100 text-blue-700";
      case "community":
        return "bg-purple-100 text-purple-700";
    }
  };

  const getCategoryLabel = (
    category: LocalService["category"],
  ) => {
    switch (category) {
      case "hospital":
        return "Hospital";
      case "pharmacy":
        return "Pharmacy";
      case "shelter":
        return "Shelter";
      case "community":
        return "Community Center";
    }
  };

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      service.address
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: "all", label: "All Services", icon: Filter },
    { id: "hospital", label: "Hospitals", icon: Hospital },
    { id: "pharmacy", label: "Pharmacies", icon: Pill },
    { id: "shelter", label: "Shelters", icon: Home },
    { id: "community", label: "Community", icon: Users },
  ];

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`;
  };

  const handleDirections = (location: {
    lat: number;
    lng: number;
  }) => {
    // Mock directions - in real app would open maps app
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`,
      "_blank",
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="p-4 max-w-4xl mx-auto space-y-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
            </Button>
            <div className="flex-1">
              <h1>Local Services</h1>
              <p className="text-sm text-gray-600">
                Find nearby essential services
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search services or locations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {/* Category Tabs */}
        <div className="overflow-x-auto -mx-4 px-4">
          <div className="flex gap-2 min-w-max pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = selectedCategory === category.id;
              return (
                <Button
                  key={category.id}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  onClick={() =>
                    setSelectedCategory(category.id)
                  }
                  className="gap-2 whitespace-nowrap"
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                  {category.id !== "all" && (
                    <Badge variant="secondary" className="ml-1">
                      {
                        services.filter(
                          (s) => s.category === category.id,
                        ).length
                      }
                    </Badge>
                  )}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 bg-gradient-to-br from-red-50 to-pink-50">
            <Hospital className="w-8 h-8 text-red-600 mb-2" />
            <p className="text-2xl">
              {
                services.filter(
                  (s) => s.category === "hospital",
                ).length
              }
            </p>
            <p className="text-sm text-gray-600">
              Medical Centers
            </p>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50">
            <Pill className="w-8 h-8 text-green-600 mb-2" />
            <p className="text-2xl">
              {
                services.filter(
                  (s) => s.category === "pharmacy",
                ).length
              }
            </p>
            <p className="text-sm text-gray-600">Pharmacies</p>
          </Card>
        </div>

        {/* Services List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2>
              {selectedCategory === "all"
                ? "All Services"
                : getCategoryLabel(
                    selectedCategory as LocalService["category"],
                  )}
            </h2>
            <Badge variant="secondary">
              {filteredServices.length} found
            </Badge>
          </div>

          {filteredServices.length === 0 ? (
            <Card className="p-8 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">No services found</p>
              <p className="text-sm text-gray-500 mt-1">
                Try adjusting your search or filters
              </p>
            </Card>
          ) : (
            filteredServices.map((service) => (
              <Card
                key={service.id}
                className="p-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-3 rounded-full ${getCategoryColor(service.category)}`}
                    >
                      {getCategoryIcon(service.category)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-gray-900">
                          {service.name}
                        </h3>
                        {service.isOpen !== undefined && (
                          <Badge
                            variant={
                              service.isOpen
                                ? "default"
                                : "secondary"
                            }
                            className="whitespace-nowrap"
                          >
                            {service.isOpen
                              ? "Open Now"
                              : "Closed"}
                          </Badge>
                        )}
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs"
                      >
                        {getCategoryLabel(service.category)}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2 text-gray-600">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p>{service.address}</p>
                        {service.distance && (
                          <p className="text-xs text-blue-600 mt-0.5">
                            {service.distance} away
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <p>{service.phone}</p>
                    </div>
                    <div className="flex items-start gap-2 text-gray-600">
                      <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <p>{service.hours}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={() => handleCall(service.phone)}
                    >
                      <Phone className="w-4 h-4" />
                      Call
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 gap-2"
                      onClick={() =>
                        handleDirections(service.location)
                      }
                    >
                      <Navigation className="w-4 h-4" />
                      Directions
                    </Button>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Emergency Notice */}
        <Card className="p-4 bg-red-50 border-red-200">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-900">
                In case of emergency
              </p>
              <p className="text-sm text-gray-600">
                Call 911 immediately for urgent medical
                assistance
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}