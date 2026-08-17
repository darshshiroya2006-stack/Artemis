import React, { useState } from 'react';
import { X, Ruler } from 'lucide-react';

export const SizeChartModal = ({ isOpen, onClose }) => {
  const [unit, setUnit] = useState('inches');

  if (!isOpen) return null;

  const measurementsInches = [
    { size: 'S', chest: '38 - 40', length: '28.5', shoulder: '17.5', sleeve: '24.5' },
    { size: 'M', chest: '40 - 42', length: '29.5', shoulder: '18.2', sleeve: '25.0' },
    { size: 'L', chest: '42 - 44', length: '30.5', shoulder: '19.0', sleeve: '25.5' },
    { size: 'XL', chest: '44 - 46', length: '31.5', shoulder: '19.8', sleeve: '26.0' },
    { size: 'XXL', chest: '46 - 48', length: '32.5', shoulder: '20.5', sleeve: '26.5' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      <div className="relative bg-[#F9F8F6] w-full max-w-lg max-h-[90vh] overflow-y-auto border border-[#E5E3DF] shadow-2xl p-4 sm:p-6 space-y-4 sm:space-y-6 z-50 animate-fade-in rounded-xs">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E3DF] pb-3 sm:pb-4">
          <div className="flex items-center gap-2">
            <Ruler className="w-4 h-4 sm:w-5 sm:h-5 text-[#1C1C1C]" />
            <h3 className="font-serif-luxury text-base sm:text-lg font-bold tracking-[0.12em] sm:tracking-[0.15em] text-[#1C1C1C] uppercase">
              SIZE MEASUREMENT GUIDE
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-neutral-500 hover:text-black cursor-pointer" aria-label="Close modal">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unit Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-neutral-600 font-light text-[11px] sm:text-xs">Garment dimensions (Relaxed Fit)</span>
          <div className="inline-flex bg-[#EFECE6] p-1 rounded-full border border-[#D5D1C7]">
            <button
              onClick={() => setUnit('inches')}
              className={`px-3 py-1 rounded-full font-semibold text-xs transition-all cursor-pointer ${unit === 'inches' ? 'bg-[#1C1C1C] text-white shadow-xs' : 'text-neutral-700'}`}
            >
              Inches
            </button>
            <button
              onClick={() => setUnit('cm')}
              className={`px-3 py-1 rounded-full font-semibold text-xs transition-all cursor-pointer ${unit === 'cm' ? 'bg-[#1C1C1C] text-white shadow-xs' : 'text-neutral-700'}`}
            >
              CM
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-[#E2DFD7] rounded-xs">
          <table className="w-full text-xs text-left text-[#1C1C1C] min-w-[280px]">
            <thead className="bg-[#F5F4F0] text-[10px] sm:text-[11px] font-bold tracking-wider uppercase border-b border-[#E2DFD7]">
              <tr>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4">Size</th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4">Chest</th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4">Length</th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4">Shoulder</th>
                <th className="py-2.5 px-3 sm:py-3 sm:px-4">Sleeve</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E3DF] font-light">
              {measurementsInches.map((row) => (
                <tr key={row.size} className="hover:bg-[#F5F4F0] transition-colors">
                  <td className="py-2.5 px-3 sm:py-3 sm:px-4 font-bold">{row.size}</td>
                  <td className="py-2.5 px-3 sm:py-3 sm:px-4">{unit === 'inches' ? `${row.chest}"` : `${(parseFloat(row.chest)*2.54).toFixed(0)} cm`}</td>
                  <td className="py-2.5 px-3 sm:py-3 sm:px-4">{unit === 'inches' ? `${row.length}"` : `${(parseFloat(row.length)*2.54).toFixed(1)} cm`}</td>
                  <td className="py-2.5 px-3 sm:py-3 sm:px-4">{unit === 'inches' ? `${row.shoulder}"` : `${(parseFloat(row.shoulder)*2.54).toFixed(1)} cm`}</td>
                  <td className="py-2.5 px-3 sm:py-3 sm:px-4">{unit === 'inches' ? `${row.sleeve}"` : `${(parseFloat(row.sleeve)*2.54).toFixed(1)} cm`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* How to measure tips */}
        <div className="bg-[#EFECE6] p-3 sm:p-4 border border-[#E2DFD7] text-[11px] sm:text-xs text-neutral-700 space-y-1 rounded-xs">
          <p className="font-semibold text-[#1C1C1C]">Measuring Tip:</p>
          <p className="font-light leading-relaxed">
            Measure around the fullest part of your chest, keeping the tape horizontal. If you prefer a relaxed drape or drop shoulder silhouette, we recommend sizing up.
          </p>
        </div>

      </div>
    </div>
  );
};
