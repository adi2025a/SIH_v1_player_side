import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { X, Search, IndianRupee, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

interface BudgetInfoProps {
  onClose: () => void;
}

interface StateBudget {
  state: string;
  totalBudget: string;
  equipment: string;
  infrastructure: string;
  coaching: string;
  events: string;
  utilization: number;
  status: 'ON TRACK' | 'EXCELLENT' | 'NEEDS IMPROVEMENT';
  statusColor: string;
}

export const BudgetInfo: React.FC<BudgetInfoProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All States');

  const stateBudgets: StateBudget[] = [
    {
      state: 'Maharashtra',
      totalBudget: '₹50 crores',
      equipment: '₹15 crores',
      infrastructure: '₹20 crores',
      coaching: '₹10 crores',
      events: '₹5 crores',
      utilization: 78,
      status: 'ON TRACK',
      statusColor: 'bg-blue-500'
    },
    {
      state: 'Karnataka',
      totalBudget: '₹40 crores',
      equipment: '₹12 crores',
      infrastructure: '₹18 crores',
      coaching: '₹8 crores',
      events: '₹2 crores',
      utilization: 82,
      status: 'EXCELLENT',
      statusColor: 'bg-green-500'
    },
    {
      state: 'Tamil Nadu',
      totalBudget: '₹35 crores',
      equipment: '₹10 crores',
      infrastructure: '₹15 crores',
      coaching: '₹7 crores',
      events: '₹3 crores',
      utilization: 65,
      status: 'NEEDS IMPROVEMENT',
      statusColor: 'bg-red-500'
    },
    {
      state: 'Uttar Pradesh',
      totalBudget: '₹60 crores',
      equipment: '₹18 crores',
      infrastructure: '₹25 crores',
      coaching: '₹12 crores',
      events: '₹5 crores',
      utilization: 71,
      status: 'ON TRACK',
      statusColor: 'bg-blue-500'
    },
    {
      state: 'West Bengal',
      totalBudget: '₹30 crores',
      equipment: '₹9 crores',
      infrastructure: '₹12 crores',
      coaching: '₹6 crores',
      events: '₹3 crores',
      utilization: 89,
      status: 'EXCELLENT',
      statusColor: 'bg-green-500'
    },
    {
      state: 'Gujarat',
      totalBudget: '₹45 crores',
      equipment: '₹14 crores',
      infrastructure: '₹19 crores',
      coaching: '₹9 crores',
      events: '₹3 crores',
      utilization: 76,
      status: 'ON TRACK',
      statusColor: 'bg-blue-500'
    }
  ];

  const allStates = ['All States', ...stateBudgets.map(s => s.state)];

  const filteredBudgets = stateBudgets.filter(budget => {
    const matchesSearch = budget.state.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesState = selectedState === 'All States' || budget.state === selectedState;
    return matchesSearch && matchesState;
  });

  const totalNationalBudget = stateBudgets.reduce((sum, state) => {
    return sum + parseInt(state.totalBudget.replace(/[₹\s,crores]/g, ''));
  }, 0);

  const averageUtilization = Math.round(
    stateBudgets.reduce((sum, state) => sum + state.utilization, 0) / stateBudgets.length
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b bg-gray-50">
          <div className="flex items-center space-x-3">
            <IndianRupee className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900">Sports Budget Information</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="p-6 bg-gray-50 border-b">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total National Budget</p>
                    <p className="text-2xl font-semibold text-green-600">₹{totalNationalBudget} crores</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Average Utilization</p>
                    <p className="text-2xl font-semibold text-blue-600">{averageUtilization}%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">States Tracked</p>
                    <p className="text-2xl font-semibold text-purple-600">{stateBudgets.length}</p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search states..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedState} onValueChange={setSelectedState}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {allStates.map((state) => (
                  <SelectItem key={state} value={state}>{state}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Budget Cards */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredBudgets.map((budget) => (
              <Card key={budget.state} className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  {/* State Header */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{budget.state}</h3>
                    <Badge className={`${budget.statusColor} text-white`}>
                      {budget.status}
                    </Badge>
                  </div>

                  {/* Total Budget */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Total Budget:</span>
                      <span className="font-semibold text-lg text-green-600">{budget.totalBudget}</span>
                    </div>
                  </div>

                  {/* Budget Breakdown */}
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Equipment:</span>
                      <span className="font-medium">{budget.equipment}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Infrastructure:</span>
                      <span className="font-medium">{budget.infrastructure}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Coaching:</span>
                      <span className="font-medium">{budget.coaching}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Events:</span>
                      <span className="font-medium">{budget.events}</span>
                    </div>
                  </div>

                  {/* Utilization */}
                  <div className="mt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Budget Utilization</span>
                      <span className="text-sm font-medium">{budget.utilization}%</span>
                    </div>
                    <Progress 
                      value={budget.utilization} 
                      className="h-2"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredBudgets.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Last updated: {new Date().toLocaleDateString('en-IN')} | Data source: Ministry of Youth Affairs and Sports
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