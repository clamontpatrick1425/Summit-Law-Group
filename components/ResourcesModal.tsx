
import React, { useState } from 'react';
import { X, ExternalLink, Scale, BookOpen, Download, Building, Landmark, ShieldCheck } from 'lucide-react';

interface ResourcesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResourcesModal: React.FC<ResourcesModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'MO' | 'KS'>('MO');

  if (!isOpen) return null;

  const resources = {
    MO: {
      title: "Missouri Legal Resources",
      links: [
        { name: "Missouri Case.net", desc: "Track your case progress in real-time.", icon: <Scale className="w-5 h-5" />, url: "https://www.courts.mo.gov/casenet/" },
        { name: "The Missouri Bar", desc: "Official portal for the MO legal community.", icon: <Building className="w-5 h-5" />, url: "https://mobar.org/" },
        { name: "Legal Aid of Western MO", desc: "Low-income civil legal assistance.", icon: <ShieldCheck className="w-5 h-5" />, url: "https://lawmo.org/" },
        { name: "MO Department of Labor", desc: "Employment law & injury resources.", icon: <Landmark className="w-5 h-5" />, url: "https://labor.mo.gov/" }
      ]
    },
    KS: {
      title: "Kansas Legal Resources",
      links: [
        { name: "Kansas Bar Association", desc: "Access public legal education resources.", icon: <Building className="w-5 h-5" />, url: "https://www.ksbar.org/" },
        { name: "KS Judicial Branch", desc: "Electronic court filings and case lookups.", icon: <Scale className="w-5 h-5" />, url: "https://www.kscourts.org/" },
        { name: "Kansas Legal Services", desc: "Pro-bono legal support for KS residents.", icon: <ShieldCheck className="w-5 h-5" />, url: "https://www.kansaslegalservices.org/" },
        { name: "Johnson County Court", desc: "Specific resources for JoCo residents.", icon: <Landmark className="w-5 h-5" />, url: "https://courts.jocogov.org/" }
      ]
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-primary/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white dark:bg-slate-900 rounded-sm shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden animate-fade-in-up flex flex-col">
        
        {/* Header */}
        <div className="p-8 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
          <div>
            <h2 className="text-accent font-bold tracking-[0.2em] uppercase text-[10px] mb-1">State Jurisdictions</h2>
            <h3 className="text-3xl font-serif font-bold text-primary dark:text-white">Legal Resource Center</h3>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
            <X className="w-8 h-8" />
          </button>
        </div>

        {/* State Tabs */}
        <div className="flex bg-gray-100 dark:bg-slate-800">
            <button 
                onClick={() => setActiveTab('MO')}
                className={`flex-1 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all border-b-2 ${activeTab === 'MO' ? 'border-accent text-primary dark:text-white bg-white dark:bg-slate-900' : 'border-transparent text-gray-500 hover:text-primary dark:hover:text-white'}`}
            >
                Missouri (MO)
            </button>
            <button 
                onClick={() => setActiveTab('KS')}
                className={`flex-1 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all border-b-2 ${activeTab === 'KS' ? 'border-accent text-primary dark:text-white bg-white dark:bg-slate-900' : 'border-transparent text-gray-500 hover:text-primary dark:hover:text-white'}`}
            >
                Kansas (KS)
            </button>
        </div>

        <div className="p-8 overflow-y-auto flex-grow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {resources[activeTab].links.map((link, idx) => (
                <a 
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start p-6 border border-gray-100 dark:border-slate-800 rounded-sm hover:border-accent group transition-all bg-slate-50 dark:bg-slate-800/50"
                >
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-sm mr-4 text-accent shadow-sm group-hover:bg-accent group-hover:text-white transition-colors">
                        {link.icon}
                    </div>
                    <div className="flex-grow">
                        <div className="flex items-center justify-between mb-1">
                            <h4 className="font-bold text-primary dark:text-white">{link.name}</h4>
                            <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-accent opacity-0 group-hover:opacity-100 transition-all" />
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{link.desc}</p>
                    </div>
                </a>
            ))}
          </div>

          <div className="border-t border-gray-100 dark:border-slate-800 pt-8">
            <div className="flex items-center gap-3 mb-6">
                <BookOpen className="text-accent w-6 h-6" />
                <h4 className="text-xl font-serif font-bold text-primary dark:text-white">Essential Guides</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-5 border border-dashed border-gray-300 dark:border-slate-700 rounded-sm hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <Download className="w-5 h-5 text-accent mb-3" />
                    <h5 className="font-bold text-sm mb-1 dark:text-gray-200">Injury Checklist</h5>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4">PDF Document</p>
                    <button className="text-[10px] font-bold text-primary dark:text-accent hover:underline uppercase">Download File</button>
                </div>
                <div className="p-5 border border-dashed border-gray-300 dark:border-slate-700 rounded-sm hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <Download className="w-5 h-5 text-accent mb-3" />
                    <h5 className="font-bold text-sm mb-1 dark:text-gray-200">Litigation Timeline</h5>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4">PDF Document</p>
                    <button className="text-[10px] font-bold text-primary dark:text-accent hover:underline uppercase">Download File</button>
                </div>
                <div className="p-5 border border-dashed border-gray-300 dark:border-slate-700 rounded-sm hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <Download className="w-5 h-5 text-accent mb-3" />
                    <h5 className="font-bold text-sm mb-1 dark:text-gray-200">Statute Reference</h5>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4">PDF Document</p>
                    <button className="text-[10px] font-bold text-primary dark:text-accent hover:underline uppercase">Download File</button>
                </div>
            </div>
          </div>
        </div>
        
        {/* Footer info bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 text-center">
          <p className="text-[9px] text-gray-400 uppercase tracking-widest">
            Summit Law Group Proprietary Resource Hub • Provided as Public Service
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResourcesModal;
