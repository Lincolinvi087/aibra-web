import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import CoverageForm from './components/CoverageForm';
import CoverageResults from './components/CoverageResults';
import CoverageMap from './components/CoverageMap';

interface CoverageData {
  query: {
    region: string;
    district: string;
    street: string;
  };
  results: any[];
  hasExactMatch: boolean;
  nearbyLocations: any[];
  prediction: any;
  summary: {
    totalLocationsFound: number;
    coveredLocations: number;
    availableProviders: string[];
  };
}

function App() {
  const [coverageData, setCoverageData] = useState<CoverageData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (region: string, district: string, street: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `http://localhost:3001/api/coverage/check?region=${encodeURIComponent(region)}&district=${encodeURIComponent(district)}&street=${encodeURIComponent(street)}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch coverage data');
      }
      
      const data = await response.json();
      setCoverageData(data);
    } catch (err) {
      setError('Unable to check coverage. Please try again later.');
      console.error('Coverage check error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <CoverageForm onSearch={handleSearch} isLoading={isLoading} />
        
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        )}
        
        {coverageData && <CoverageResults data={coverageData} />}
        
        {coverageData && coverageData.results.length > 0 && (
          <div className="mt-8">
            <CoverageMap 
              locations={coverageData.results}
              center={coverageData.results[0]?.coordinates}
              zoom={12}
            />
          </div>
        )}
        
        {!coverageData && !isLoading && !error && (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-xl p-12 max-w-2xl mx-auto">
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Coverage Checker</h2>
              <p className="text-gray-600 text-lg mb-8">
                Enter your location details above to check fiber internet availability in your area. 
                Our AI-powered system will provide coverage information and predict future expansion plans.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg">
                  <div className="font-semibold text-green-800 mb-2">✅ Real-time Data</div>
                  <div className="text-green-700">Get up-to-date coverage information</div>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg">
                  <div className="font-semibold text-blue-800 mb-2">🗺️ Interactive Maps</div>
                  <div className="text-blue-700">Visualize coverage areas on detailed maps</div>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-4 rounded-lg">
                  <div className="font-semibold text-purple-800 mb-2">🤖 AI Predictions</div>
                  <div className="text-purple-700">Future coverage expansion forecasts</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;