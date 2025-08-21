import React, { useState } from 'react';
import { Search, MapPin, Wifi } from 'lucide-react';

interface CoverageFormProps {
  onSearch: (region: string, district: string, street: string) => void;
  isLoading: boolean;
}

const CoverageForm: React.FC<CoverageFormProps> = ({ onSearch, isLoading }) => {
  const [region, setRegion] = useState('');
  const [district, setDistrict] = useState('');
  const [street, setStreet] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (region.trim() && district.trim() && street.trim()) {
      onSearch(region.trim(), district.trim(), street.trim());
    }
  };

  const commonRegions = [
    'Metro Manila', 'Central Visayas', 'Davao', 'Calabarzon', 'Central Luzon'
  ];

  const commonDistricts: { [key: string]: string[] } = {
    'Metro Manila': ['Makati', 'BGC', 'Ortigas', 'Quezon City', 'Pasig', 'Mandaluyong'],
    'Central Visayas': ['Cebu City', 'Mandaue', 'Lapu-Lapu'],
    'Davao': ['Davao City', 'Tagum', 'Digos'],
    'Calabarzon': ['Laguna', 'Cavite', 'Batangas'],
    'Central Luzon': ['Pampanga', 'Bulacan', 'Tarlac']
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
      <div className="flex items-center mb-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-3 rounded-full mr-4">
          <Wifi className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Check Fiber Coverage</h2>
          <p className="text-gray-600">Enter your location details to check availability</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Region */}
          <div className="space-y-2">
            <label htmlFor="region" className="block text-sm font-medium text-gray-700">
              Region
            </label>
            <div className="relative">
              <input
                type="text"
                id="region"
                list="regions"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 pl-10"
                placeholder="e.g., Metro Manila"
                required
              />
              <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <datalist id="regions">
                {commonRegions.map(r => (
                  <option key={r} value={r} />
                ))}
              </datalist>
            </div>
          </div>

          {/* District */}
          <div className="space-y-2">
            <label htmlFor="district" className="block text-sm font-medium text-gray-700">
              District/City
            </label>
            <div className="relative">
              <input
                type="text"
                id="district"
                list="districts"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 pl-10"
                placeholder="e.g., Makati"
                required
              />
              <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <datalist id="districts">
                {commonDistricts[region]?.map(d => (
                  <option key={d} value={d} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Street */}
          <div className="space-y-2">
            <label htmlFor="street" className="block text-sm font-medium text-gray-700">
              Street/Area
            </label>
            <div className="relative">
              <input
                type="text"
                id="street"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 pl-10"
                placeholder="e.g., Ayala Avenue"
                required
              />
              <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !region.trim() || !district.trim() || !street.trim()}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 transform hover:scale-[1.02] disabled:hover:scale-100 shadow-lg hover:shadow-xl"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Checking Coverage...</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              <span>Check Coverage</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default CoverageForm;