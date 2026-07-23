import React from 'react';
import './_lab-sheet.css';

const analytes = [
  { id: '01', code: 'DHA-01', name: 'DHA', desc: 'The primary structural lipid of the brain.', color: '#00AEEF', group: 'OMEGA-3' },
  { id: '02', code: 'EPA-02', name: 'EPA', desc: 'Crucial for modulating cellular inflammation.', color: '#00AEEF', group: 'OMEGA-3' },
  { id: '03', code: 'O3I-03', name: 'Omega 3 Index', desc: 'Total combined EPA and DHA in RBC membranes.', color: '#00AEEF', group: 'OMEGA-3' },
  { id: '04', code: 'AAE-04', name: 'AA/EPA', desc: 'The balance of pro/anti-inflammatory fatty acids.', color: '#FDBA16', group: 'RATIO' },
  { id: '05', code: 'O63-05', name: 'Omega 6/Omega 3', desc: 'Overall essential fatty acid inflammatory status.', color: '#FDBA16', group: 'RATIO' },
  { id: '06', code: 'OLA-06', name: 'Oleic Acid', desc: 'The key monounsaturated fat in your cell membranes.', color: '#FDBA16', group: 'MONO' },
  { id: '07', code: 'BOI-07', name: 'Brain Omega Index', desc: 'All markers synthesized into one clear 0-100 score.', color: '#E61E26', group: 'HERO', isHero: true },
];

export function LabSheet() {
  return (
    <section className="lab-sheet-container bg-[#F8FAFC] py-24 min-h-[100dvh] flex items-center justify-center">
      <div className="max-w-6xl w-full mx-auto px-6">
        
        {/* Header Text */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <p className="lab-sheet-mono text-[#E61E26] font-bold tracking-[0.2em] text-sm uppercase mb-6">The Panel</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1D2939] mb-6 tracking-tight">
            Essential brain biomarkers.
          </h2>
          <p className="text-lg md:text-xl text-[#475569] leading-relaxed">
            A standard lipid panel ignores the specific fatty acids that make up your brain's cellular structure. We measure what actually matters for long-term cognitive health.
          </p>
        </div>

        {/* Lab Requisition Sheet */}
        <div className="bg-white border border-[#1D2939] shadow-[12px_12px_0_0_#1D2939] relative overflow-hidden group">
          
          {/* Top Navy Band */}
          <div className="bg-[#1D2939] text-white px-6 py-5 sm:px-10 sm:py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b-4 border-[#E61E26] gap-4">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-2xl sm:text-3xl text-[#E61E26] tracking-tighter">Brain</span>
              <span className="font-light text-2xl sm:text-3xl text-white tracking-wide">Omega Test&trade;</span>
            </div>
            <div className="text-left sm:text-right flex sm:flex-col gap-4 sm:gap-1 opacity-80">
              <div className="lab-sheet-mono text-xs sm:text-sm text-slate-300">REQ-ID: BOT-99482</div>
              <div className="lab-sheet-mono text-xs sm:text-sm text-slate-300">DATE: {new Date().toISOString().split('T')[0]}</div>
            </div>
          </div>

          <div className="p-6 sm:p-10 md:p-16 relative">
            
            {/* CLIA Stamp */}
            <div className="absolute top-10 right-10 pointer-events-none opacity-20 transform rotate-12 transition-transform duration-500 group-hover:rotate-[15deg] group-hover:scale-105 hidden sm:block">
              <div className="border-4 border-[#E61E26] rounded-full w-36 h-36 flex items-center justify-center p-2">
                <div className="border-2 border-[#E61E26] rounded-full w-full h-full flex flex-col items-center justify-center text-center">
                  <span className="text-[#E61E26] font-black text-xl uppercase leading-none mb-1">CLIA</span>
                  <span className="text-[#E61E26] font-bold text-xs uppercase leading-none">Certified</span>
                  <span className="text-[#E61E26] font-bold text-[10px] uppercase leading-none mt-1">Laboratory</span>
                </div>
              </div>
            </div>

            {/* Table Header */}
            <div className="flex text-xs sm:text-sm font-bold text-[#1D2939] border-b-2 border-[#1D2939] pb-4 mb-8 lab-sheet-mono tracking-wider">
              <div className="w-12 sm:w-16">NO.</div>
              <div className="w-24 hidden md:block">CODE</div>
              <div className="flex-grow">ANALYTE / DESCRIPTION</div>
              <div className="w-24 text-right hidden sm:block">STATUS</div>
            </div>

            {/* Table Rows */}
            <div className="space-y-6 sm:space-y-8">
              {analytes.map((item) => (
                <div key={item.id} className={`flex items-start relative ${item.isHero ? 'mt-12 pt-10 border-t border-dashed border-[#CBD5E1]' : ''}`}>
                  <div className="w-12 sm:w-16 lab-sheet-mono text-sm sm:text-base font-bold text-[#64748B] pt-1">{item.id}</div>
                  <div className="w-24 hidden md:block lab-sheet-mono text-xs sm:text-sm text-[#94A3B8] pt-1.5">{item.code}</div>
                  
                  <div className="flex-grow">
                    <div className="flex items-baseline mb-2 w-full">
                      <h4 
                        className={`text-xl sm:text-2xl font-bold whitespace-nowrap ${item.isHero ? 'text-[#E61E26]' : 'text-[#1D2939]'}`}
                      >
                        {item.name}
                      </h4>
                      <div className="dot-leader hidden sm:block"></div>
                      <div className="lab-sheet-mono text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded bg-slate-100 hidden sm:block uppercase tracking-wider" style={{ color: item.color }}>
                        {item.group}
                      </div>
                    </div>
                    <p className="text-[#475569] text-base sm:text-lg leading-relaxed max-w-2xl font-medium">
                      {item.desc}
                    </p>
                  </div>
                  
                  <div className="w-24 text-right hidden sm:flex justify-end pt-2">
                     <div className="w-5 h-5 border-2 border-current shadow-sm" style={{ color: item.color, backgroundColor: `${item.color}20` }}></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Notes */}
            <div className="mt-16 pt-8 border-t-2 border-[#1D2939] flex flex-col md:flex-row justify-between items-center text-xs sm:text-sm text-[#64748B] lab-sheet-mono gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#E61E26] rounded-full"></div>
                FOR CLINICAL USE ONLY &mdash; NOT FOR DIAGNOSTIC PURPOSES
              </div>
              <div className="font-bold">PAGE 1 OF 1</div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
