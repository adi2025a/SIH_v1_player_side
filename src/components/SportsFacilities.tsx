import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { X, Search, MapPin, Phone, Users, Calendar, Clock, Building } from 'lucide-react';

interface SportsFacilitiesProps {
  onClose: () => void;
}

interface SportsFacility {
  id: string;
  name: string;
  location: string;
  type: string;
  status: 'Operational' | 'Under Renovation' | 'Maintenance';
  capacity: string;
  utilization: number;
  contact: string;
  booking: 'Available' | 'Not Available' | 'Limited';
  sports: string[];
  maintenance: string;
  statusColor: string;
  bookingColor: string;
}

export const SportsFacilities: React.FC<SportsFacilitiesProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All Facilities');

  const facilities: SportsFacility[] = [
    {
      id: 'FAC-001',
      name: 'Jawaharlal Nehru Stadium',
      location: 'New Delhi',
      type: 'Multi-Sport Complex',
      status: 'Operational',
      capacity: '60,000',
      utilization: 85,
      contact: '+91-11-2334-5678',
      booking: 'Available',
      sports: ['Athletics', 'Football', 'Cricket'],
      maintenance: 'Monthly - 3rd Sunday',
      statusColor: 'bg-green-500',
      bookingColor: 'bg-green-500'
    },
    {
      id: 'FAC-002',
      name: 'Shree Shiv Chhatrapati Sports Complex',
      location: 'Pune, Maharashtra',
      type: 'Swimming & Athletics',
      status: 'Under Renovation',
      capacity: '5,000',
      utilization: 0,
      contact: '+91-20-1234-5678',
      booking: 'Not Available',
      sports: ['Swimming', 'Athletics', 'Diving'],
      maintenance: 'Renovation until Dec 2025',
      statusColor: 'bg-orange-500',
      bookingColor: 'bg-red-500'
    },
    {
      id: 'FAC-003',
      name: 'M. Chinnaswamy Stadium',
      location: 'Bangalore, Karnataka',
      type: 'Cricket Stadium',
      status: 'Operational',
      capacity: '40,000',
      utilization: 92,
      contact: '+91-80-4567-8901',
      booking: 'Limited',
      sports: ['Cricket', 'Football'],
      maintenance: 'Weekly - Sunday nights',
      statusColor: 'bg-green-500',
      bookingColor: 'bg-yellow-500'
    },
    {
      id: 'FAC-004',
      name: 'Kalinga Stadium',
      location: 'Bhubaneswar, Odisha',
      type: 'Multi-Sport Complex',
      status: 'Operational',
      capacity: '15,000',
      utilization: 78,
      contact: '+91-674-123-4567',
      booking: 'Available',
      sports: ['Hockey', 'Athletics', 'Football'],
      maintenance: 'Bi-weekly maintenance',
      statusColor: 'bg-green-500',
      bookingColor: 'bg-green-500'
    },
    {
      id: 'FAC-005',
      name: 'Sardar Patel Stadium',
      location: 'Ahmedabad, Gujarat',
      type: 'Cricket Stadium',
      status: 'Operational',
      capacity: '132,000',
      utilization: 88,
      contact: '+91-79-2345-6789',
      booking: 'Limited',
      sports: ['Cricket'],
      maintenance: 'Monthly maintenance',
      statusColor: 'bg-green-500',
      bookingColor: 'bg-yellow-500'
    },
    {
      id: 'FAC-006',
      name: 'Indira Gandhi Stadium',
      location: 'New Delhi',
      type: 'Multi-Sport Indoor Complex',
      status: 'Maintenance',
      capacity: '25,000',
      utilization: 0,
      contact: '+91-11-3456-7890',
      booking: 'Not Available',
      sports: ['Badminton', 'Table Tennis', 'Wrestling'],
      maintenance: 'Under maintenance till 15 Sept',
      statusColor: 'bg-red-500',
      bookingColor: 'bg-red-500'
    }
  ];

  const filterOptions = ['All Facilities', 'Operational', 'Under Renovation', 'Maintenance'];

  const filteredFacilities = facilities.filter(facility => {
    const matchesSearch = facility.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         facility.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         facility.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All Facilities' || facility.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Operational':
        return <div className="w-2 h-2 bg-green-500 rounded-full"></div>;
      case 'Under Renovation':
        return <div className="w-2 h-2 bg-orange-500 rounded-full"></div>;
      case 'Maintenance':
        return <div className="w-2 h-2 bg-red-500 rounded-full"></div>;
      default:
        return <div className="w-2 h-2 bg-gray-500 rounded-full"></div>;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-7xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <div className="flex items-center space-x-3">
            <Building className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Sports Facilities</h2>
              <p className="text-sm text-gray-600">Find and book government sports facilities</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="p-6 bg-gray-50 border-b">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search facilities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedFilter} onValueChange={setSelectedFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {filterOptions.map((option) => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Facilities Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredFacilities.map((facility) => (
              <Card key={facility.id} className="border-2 hover:shadow-lg transition-all duration-200 group">
                <CardContent className="p-6">
                  {/* Facility Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getStatusIcon(facility.status)}
                        <Badge className={`${facility.statusColor} text-white text-xs`}>
                          {facility.status}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg text-gray-900 mb-1">{facility.name}</h3>
                      <div className="flex items-center text-sm text-gray-600 mb-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        {facility.location}
                      </div>
                    </div>
                  </div>

                  {/* Facility Type */}
                  <div className="mb-4">
                    <span className="text-sm text-gray-600">Type:</span>
                    <span className="ml-2 font-medium text-gray-800">{facility.type}</span>
                  </div>

                  {/* Capacity and Utilization */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="flex items-center text-sm text-gray-600 mb-1">
                        <Users className="h-4 w-4 mr-1" />
                        Capacity:
                      </div>
                      <div className="font-semibold text-gray-900">{facility.capacity}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600 mb-1">Utilization:</div>
                      <div className="font-semibold text-gray-900">{facility.utilization}%</div>
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="mb-4">
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <Phone className="h-4 w-4 mr-1" />
                      Contact:
                    </div>
                    <div className="font-medium text-blue-600">{facility.contact}</div>
                  </div>

                  {/* Booking Status */}
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-1">Booking:</div>
                    <Badge className={`${facility.bookingColor} text-white`}>
                      {facility.booking}
                    </Badge>
                  </div>

                  {/* Sports Available */}
                  <div className="mb-4">
                    <div className="text-sm text-gray-600 mb-2">Sports:</div>
                    <div className="flex flex-wrap gap-1">
                      {facility.sports.map((sport, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {sport}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Maintenance */}
                  <div className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <Clock className="h-4 w-4 mr-1" />
                      Maintenance:
                    </div>
                    <div className="text-sm text-gray-800">{facility.maintenance}</div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-4">
                    <Button 
                      className="w-full" 
                      disabled={facility.booking === 'Not Available'}
                      variant={facility.booking === 'Available' ? 'default' : 'outline'}
                    >
                      {facility.booking === 'Available' ? 'Book Facility' :
                       facility.booking === 'Limited' ? 'Check Availability' : 'Not Available'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredFacilities.length === 0 && (
            <div className="text-center py-12">
              <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No facilities found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              For booking assistance: <span className="font-medium">facilities@sportsministry.gov.in</span>
            </p>
            <Button onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};