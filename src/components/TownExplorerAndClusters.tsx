import React, { useState } from 'react';
import { TownData, TownCluster } from '../types';
import { HDB_TOWNS, HDB_CLUSTERS, HISTORICAL_PRICE_INDEX } from '../data/hdbData';
import { MapPin, Search, Filter, TrendingUp, Compass, Star, ChevronRight, Building2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface TownExplorerAndClustersProps {
  onSelectTown: (townName: string) => void;
  setActiveTab: (tab: string) => void;
}

export const TownExplorerAndClusters: React.FC<TownExplorerAndClustersProps> = ({
  onSelectTown,
  setActiveTab
}) => {
  const [selectedClusterId, setSelectedClusterId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTowns = HDB_TOWNS.filter(town => {
    const matchesCluster = selectedClusterId === 'all' || town.clusterId === selectedClusterId;
    const matchesSearch = town.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          town.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCluster && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="bg-[#1A365D] rounded-lg p-5 sm:p-6 text-white border border-slate-700 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="px-2.5 py-0.5 bg-[#2B6CB0] text-white rounded text-[10px] font-bold uppercase tracking-wider">
              Singapore 26 HDB Towns Dataset
            </span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
              Town Clustering & Resale Analytics
            </h2>
            <p className="text-slate-200 text-xs leading-relaxed">
              Explore Singapore’s 26 HDB towns grouped into 4 strategic clusters based on pricing, remaining lease, connectivity, and suitability for Single Citizen 35+ buyers.
            </p>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto shrink-0">
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search town or region..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-[#2A4365] border border-slate-600 rounded text-white text-xs placeholder-slate-300 focus:outline-none focus:border-[#ECC94B] font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cluster Category Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setSelectedClusterId('all')}
          className={`px-3 py-1.5 rounded text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
            selectedClusterId === 'all'
              ? 'bg-[#1A365D] text-white border-[#1A365D]'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
          }`}
        >
          All 26 HDB Towns ({HDB_TOWNS.length})
        </button>
        {HDB_CLUSTERS.map(cluster => (
          <button
            key={cluster.id}
            onClick={() => setSelectedClusterId(cluster.id)}
            className={`px-3 py-1.5 rounded text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
              selectedClusterId === cluster.id
                ? 'bg-[#1A365D] text-white border-[#1A365D]'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
            }`}
          >
            {cluster.title.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Selected Cluster Spotlight Banner (if cluster selected) */}
      {selectedClusterId !== 'all' && (
        <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm space-y-2">
          {(() => {
            const cluster = HDB_CLUSTERS.find(c => c.id === selectedClusterId);
            if (!cluster) return null;
            return (
              <>
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${cluster.badgeColor}`}>
                    {cluster.badge}
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">{cluster.towns.length} Towns Included</span>
                </div>
                <h3 className="text-base font-bold text-gray-800">{cluster.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{cluster.description}</p>
                <div className="pt-1 text-xs text-[#1A365D] font-bold">
                  <strong>Recommended Strategy:</strong> {cluster.recommendedFor}
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* Towns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTowns.map(town => (
          <div
            key={town.id}
            className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm hover:border-[#3182CE] transition-all space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gray-100 text-gray-700 border border-gray-200 font-mono">
                  {town.region} • {town.estateCategory}
                </span>
                <span className="text-[10px] font-bold text-[#2F855A] bg-emerald-50 px-2 py-0.5 rounded font-mono">
                  2024: {town.classification2024}
                </span>
              </div>

              <div>
                <h4 className="text-base font-bold text-gray-800 flex items-center justify-between">
                  <span>{town.name}</span>
                  {town.popularForSingles && (
                    <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> Singles Hotspot
                    </span>
                  )}
                </h4>
                <p className="text-xs text-gray-600 line-clamp-2 mt-1">{town.description}</p>
              </div>

              {/* Median Prices Grid */}
              <div className="bg-gray-50 p-2.5 rounded border border-gray-200 grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                  <p className="text-[10px] text-gray-400 font-sans uppercase font-bold">2-Room Resale</p>
                  <p className="font-bold text-gray-800">S${town.medianPrices['2-room'].toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-sans uppercase font-bold">3-Room Resale</p>
                  <p className="font-bold text-gray-800">S${town.medianPrices['3-room'].toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-sans uppercase font-bold">4-Room Resale</p>
                  <p className="font-bold text-gray-800">S${town.medianPrices['4-room'].toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-sans uppercase font-bold">Price / psf</p>
                  <p className="font-bold text-[#3182CE]">S${town.pricePerSqft}/psf</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-gray-500 font-mono">
                <span>Avg Lease: <strong className="text-gray-800">{town.avgRemainingLease} Yrs</strong></span>
                <span>MRT: <strong className="text-gray-800">{town.mrtLines.join(', ')}</strong></span>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100">
              <button
                onClick={() => {
                  onSelectTown(town.name);
                  setActiveTab('calculator');
                }}
                className="w-full py-2 bg-[#1A365D] hover:bg-[#2A4365] text-white text-xs font-bold rounded transition flex items-center justify-center gap-1 cursor-pointer"
              >
                Select {town.name} in Calculator <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Historical Price Trend Chart */}
      <div className="bg-white rounded-lg p-5 border border-gray-200 shadow-sm space-y-3">
        <h3 className="text-xs font-bold uppercase text-gray-700 tracking-wider flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-[#3182CE]" />
          HDB Resale Price Index Growth Trend (2018 - 2026)
        </h3>

        <div className="h-60 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={HISTORICAL_PRICE_INDEX} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="year" stroke="#a0aec0" fontSize={10} tickLine={false} />
              <YAxis stroke="#a0aec0" fontSize={10} domain={[90, 160]} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#1A365D', borderColor: '#2A4365', color: '#fff', borderRadius: '6px', fontSize: '11px' }} />
              <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '8px' }} />
              <Line type="monotone" dataKey="index2Room" name="2-Room Resale Index" stroke="#3182CE" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="index3Room" name="3-Room Resale Index" stroke="#38A169" strokeWidth={2.5} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="index4Room" name="4-Room Resale Index" stroke="#DD6B20" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
