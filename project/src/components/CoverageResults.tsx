import React from 'react';
import { CheckCircle, XCircle, Clock, Zap, Building, Calendar, TrendingUp } from 'lucide-react';

interface Location {
  id: number;
  region: string;
  district: string;
  street: string;
  hasFilter?: boolean;
  hasFilter?: boolean;
  speed?: string;
  provider?: string;
  coordinates: [number, number];
  installDate?: string;
  predictedDate?: string;
}

interface Prediction {
  likelihood: number;
  estimatedTimeframe: string;
  nearbyExpansions: Location[];
  factors: {
    currentCoverage: number;
    developmentLevel: number;
    overallScore: number;
  };
}

interface CoverageResultsProps {
  data: {
    query: {
      region: string;
      district: string;
      street: string;
    };
    results: Location[];
    hasExactMatch: boolean;
    nearbyLocations: Location[];
    prediction: Prediction;
    summary: {
      totalLocationsFound: number;
      coveredLocations: number;
      availableProviders: string[];
    };
  } | null;
}

const CoverageResults: React.FC<CoverageResultsProps> = ({ data }) => {
  if (!data) return null;

  const { query, results, hasExactMatch, prediction, summary } = data;
  const exactMatch = results.find(r => 
    r.street.toLowerCase().includes(query.street.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getLikelihoodColor = (score: number) => {
    if (score >= 0.7) return 'text-green-600 bg-green-50';
    if (score >= 0.5) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getLikelihoodText = (score: number) => {
    if (score >= 0.8) return 'Very High';
    if (score >= 0.6) return 'High';
    if (score >= 0.4) return 'Medium';
    return 'Low';
  };

  return (
    <div className="space-y-6">
      {/* Main Result Card */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className={`p-6 ${exactMatch?.hasFilter ? 'bg-gradient-to-r from-green-50 to-emerald-50' : 'bg-gradient-to-r from-red-50 to-orange-50'}`}>
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-4">
              <div className={`p-3 rounded-full ${exactMatch?.hasFilter ? 'bg-green-100' : 'bg-red-100'}`}>
                {exactMatch?.hasFilter ? (
                  <CheckCircle className="w-8 h-8 text-green-600" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-600" />
                )}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {exactMatch?.hasFilter ? '✅ Fiber Available!' : '❌ No Fiber Coverage'}
                </h3>
                <p className="text-gray-700 text-lg">
                  {query.street}, {query.district}, {query.region}
                </p>
                {exactMatch?.hasFilter && (
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center space-x-2">
                      <Zap className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold">Speed: {exactMatch.speed}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Building className="w-5 h-5 text-purple-600" />
                      <span className="font-semibold">Provider: {exactMatch.provider}</span>
                    </div>
                    {exactMatch.installDate && (
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-5 h-5 text-green-600" />
                        <span>Installed: {formatDate(exactMatch.installDate)}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Prediction Card */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <div className="flex items-center mb-6">
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 rounded-full mr-4">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">AI Coverage Prediction</h3>
            <p className="text-gray-600">Future expansion likelihood analysis</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className={`p-4 rounded-lg ${getLikelihoodColor(prediction.likelihood)}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Expansion Likelihood</span>
                <span className="font-bold text-lg">
                  {getLikelihoodText(prediction.likelihood)}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-current h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${prediction.likelihood * 100}%` }}
                ></div>
              </div>
              <p className="text-sm mt-2 opacity-80">
                {(prediction.likelihood * 100).toFixed(0)}% probability
              </p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-blue-900">Estimated Timeframe</span>
              </div>
              <p className="text-blue-800 font-semibold text-lg">
                {prediction.estimatedTimeframe}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Prediction Factors</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Current Coverage</span>
                <span className="font-medium">
                  {(prediction.factors.currentCoverage * 100).toFixed(0)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Development Level</span>
                <span className="font-medium">
                  {(prediction.factors.developmentLevel * 100).toFixed(0)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Overall Score</span>
                <span className="font-bold text-blue-600">
                  {(prediction.factors.overallScore * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {prediction.nearbyExpansions.length > 0 && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">Planned Nearby Expansions</h4>
            <div className="space-y-2">
              {prediction.nearbyExpansions.map(location => (
                <div key={location.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <span className="font-medium">{location.street}, {location.district}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Est. {location.predictedDate ? formatDate(location.predictedDate) : 'TBD'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Coverage Summary */}
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Area Coverage Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-3xl font-bold text-blue-600 mb-1">
              {summary.totalLocationsFound}
            </div>
            <div className="text-sm text-blue-800">Total Locations</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {summary.coveredLocations}
            </div>
            <div className="text-sm text-green-800">With Fiber</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {summary.availableProviders.length}
            </div>
            <div className="text-sm text-purple-800">Providers</div>
          </div>
        </div>

        {summary.availableProviders.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="font-medium text-gray-900 mb-3">Available Providers in Area</h4>
            <div className="flex flex-wrap gap-2">
              {summary.availableProviders.map(provider => (
                <span 
                  key={provider}
                  className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-800 rounded-full text-sm font-medium"
                >
                  {provider}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Nearby Locations */}
      {results.length > 1 && (
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Nearby Locations</h3>
          <div className="space-y-3">
            {results.slice(0, 5).map(location => (
              <div key={location.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${location.hasFilter ? 'bg-green-100' : 'bg-gray-100'}`}>
                    {location.hasFilter ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <div className="font-medium">{location.street}</div>
                    <div className="text-sm text-gray-600">{location.district}</div>
                  </div>
                </div>
                <div className="text-right">
                  {location.hasFilter ? (
                    <div>
                      <div className="text-sm font-medium text-green-600">{location.speed}</div>
                      <div className="text-xs text-gray-500">{location.provider}</div>
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">Not available</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoverageResults;