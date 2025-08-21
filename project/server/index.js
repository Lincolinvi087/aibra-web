const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock coverage data (simulating PostgreSQL with PostGIS)
const coverageData = [
  // Metro Manila
  { id: 1, region: 'Metro Manila', district: 'Makati', street: 'Ayala Avenue', hasfiber: true, speed: '1000 Mbps', provider: 'PLDT Fiber', coordinates: [14.5547, 121.0244], installDate: '2023-01-15' },
  { id: 2, region: 'Metro Manila', district: 'Makati', street: 'Paseo de Roxas', hasfiber: true, speed: '500 Mbps', provider: 'Globe Fiber', coordinates: [14.5588, 121.0193], installDate: '2023-03-10' },
  { id: 3, region: 'Metro Manila', district: 'BGC', street: '5th Avenue', hasfiber: true, speed: '1000 Mbps', provider: 'Converge', coordinates: [14.5515, 121.0481], installDate: '2022-11-20' },
  { id: 4, region: 'Metro Manila', district: 'Ortigas', street: 'EDSA', hasfiber: false, speed: null, provider: null, coordinates: [14.5846, 121.0617], predictedDate: '2024-06-15' },
  { id: 5, region: 'Metro Manila', district: 'Quezon City', street: 'Commonwealth Avenue', hasfiber: true, speed: '300 Mbps', provider: 'PLDT Fiber', coordinates: [14.6760, 121.0437], installDate: '2023-05-22' },
  
  // Cebu
  { id: 6, region: 'Central Visayas', district: 'Cebu City', street: 'Colon Street', hasfiber: true, speed: '500 Mbps', provider: 'Globe Fiber', coordinates: [10.2935, 123.9013], installDate: '2023-02-14' },
  { id: 7, region: 'Central Visayas', district: 'Cebu City', street: 'IT Park', hasfiber: true, speed: '1000 Mbps', provider: 'PLDT Fiber', coordinates: [10.3181, 123.9058], installDate: '2022-12-05' },
  { id: 8, region: 'Central Visayas', district: 'Mandaue', street: 'A.C. Cortes Avenue', hasfiber: false, speed: null, provider: null, coordinates: [10.3237, 123.9227], predictedDate: '2024-08-10' },
  
  // Davao
  { id: 9, region: 'Davao', district: 'Davao City', street: 'Roxas Avenue', hasfiber: true, speed: '300 Mbps', provider: 'Converge', coordinates: [7.0731, 125.6128], installDate: '2023-04-18' },
  { id: 10, region: 'Davao', district: 'Davao City', street: 'J.P. Laurel Avenue', hasfiber: false, speed: null, provider: null, coordinates: [7.0644, 125.6079], predictedDate: '2024-09-25' },
  
  // More diverse data
  { id: 11, region: 'Metro Manila', district: 'Pasig', street: 'Kapitolyo', hasfiber: true, speed: '500 Mbps', provider: 'Globe Fiber', coordinates: [14.5655, 121.0644], installDate: '2023-01-30' },
  { id: 12, region: 'Metro Manila', district: 'Mandaluyong', street: 'Shaw Boulevard', hasfiber: false, speed: null, provider: null, coordinates: [14.5794, 121.0359], predictedDate: '2024-07-12' },
  { id: 13, region: 'Calabarzon', district: 'Laguna', street: 'National Highway', hasFilter: false, speed: null, provider: null, coordinates: [14.2691, 121.1599], predictedDate: '2024-12-01' },
  { id: 14, region: 'Central Luzon', district: 'Pampanga', street: 'MacArthur Highway', hasFilter: true, speed: '300 Mbps', provider: 'PLDT Fiber', coordinates: [15.0588, 120.6897], installDate: '2023-06-08' }
];

// AI Prediction Algorithm (simulating Scikit-learn)
function predictCoverageExpansion(region, district) {
  const regionData = coverageData.filter(d => d.region.toLowerCase().includes(region.toLowerCase()));
  const coveredCount = regionData.filter(d => d.hasFilter).length;
  const totalCount = regionData.length;
  const coverageRatio = totalCount > 0 ? coveredCount / totalCount : 0;
  
  // Simulate prediction based on coverage density and regional development
  const developmentScore = {
    'metro manila': 0.9,
    'central visayas': 0.7,
    'davao': 0.6,
    'calabarzon': 0.5,
    'central luzon': 0.6
  };
  
  const regionScore = developmentScore[region.toLowerCase()] || 0.4;
  const predictionScore = (coverageRatio * 0.6) + (regionScore * 0.4);
  
  const nearbyUncovered = coverageData.filter(d => 
    d.region.toLowerCase().includes(region.toLowerCase()) && 
    !d.hasFilter &&
    d.predictedDate
  );
  
  return {
    likelihood: predictionScore,
    estimatedTimeframe: predictionScore > 0.7 ? '3-6 months' : predictionScore > 0.5 ? '6-12 months' : '12-18 months',
    nearbyExpansions: nearbyUncovered.slice(0, 3),
    factors: {
      currentCoverage: coverageRatio,
      developmentLevel: regionScore,
      overallScore: predictionScore
    }
  };
}

// API Routes
app.get('/api/coverage/check', (req, res) => {
  const { region, district, street } = req.query;
  
  if (!region || !district || !street) {
    return res.status(400).json({
      error: 'Missing required parameters: region, district, and street are required'
    });
  }
  
  // Find exact matches first
  let results = coverageData.filter(location => 
    location.region.toLowerCase().includes(region.toLowerCase()) &&
    location.district.toLowerCase().includes(district.toLowerCase()) &&
    location.street.toLowerCase().includes(street.toLowerCase())
  );
  
  // If no exact match, find nearby areas
  if (results.length === 0) {
    results = coverageData.filter(location => 
      location.region.toLowerCase().includes(region.toLowerCase()) &&
      location.district.toLowerCase().includes(district.toLowerCase())
    );
  }
  
  // Get prediction data
  const prediction = predictCoverageExpansion(region, district);
  
  const response = {
    query: { region, district, street },
    results: results,
    hasExactMatch: results.length > 0 && results.some(r => 
      r.street.toLowerCase().includes(street.toLowerCase())
    ),
    nearbyLocations: results.slice(0, 5),
    prediction: prediction,
    summary: {
      totalLocationsFound: results.length,
      coveredLocations: results.filter(r => r.hasFilter).length,
      availableProviders: [...new Set(results.filter(r => r.hasFilter).map(r => r.provider))]
    }
  };
  
  res.json(response);
});

app.get('/api/coverage/region/:region', (req, res) => {
  const { region } = req.params;
  const regionData = coverageData.filter(d => 
    d.region.toLowerCase().includes(region.toLowerCase())
  );
  
  res.json({
    region,
    locations: regionData,
    stats: {
      total: regionData.length,
      covered: regionData.filter(d => d.hasFilter).length,
      providers: [...new Set(regionData.filter(d => d.hasFilter).map(d => d.provider))]
    }
  });
});

app.get('/api/coverage/all', (req, res) => {
  res.json({
    locations: coverageData,
    stats: {
      total: coverageData.length,
      covered: coverageData.filter(d => d.hasFilter).length,
      regions: [...new Set(coverageData.map(d => d.region))],
      providers: [...new Set(coverageData.filter(d => d.hasFilter).map(d => d.provider))]
    }
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Coverage Checker API running on port ${PORT}`);
  console.log(`📍 Available endpoints:`);
  console.log(`   GET /api/coverage/check?region=<region>&district=<district>&street=<street>`);
  console.log(`   GET /api/coverage/region/<region>`);
  console.log(`   GET /api/coverage/all`);
  console.log(`   GET /api/health`);
});

module.exports = app;