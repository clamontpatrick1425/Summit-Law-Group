
import React, { useState } from 'react';
import { X, Mail, Phone, GraduationCap, Award, Linkedin, Twitter, Facebook } from 'lucide-react';
import { Attorney } from '../types';
import ConsultationModal from './ConsultationModal';
import AttorneyPortrait from './AttorneyPortrait';

interface AttorneyModalProps {
  attorney: Attorney | null;
  isOpen: boolean;
  onClose: () => void;
}

const AttorneyModal: React.FC<AttorneyModalProps> = ({ attorney, isOpen, onClose }) => {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  if (!isOpen || !attorney) return null;

  return (
    <>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
          onClick={onClose}
        ></div>

        {/* Modal Content */}
        <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-fade-in-up flex flex-col md:flex-row">
          <button 
              onClick={onClose}
              className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white p-2 rounded-full transition-colors z-[70]"
          >
              <X className="w-6 h-6" />
          </button>

          {/* Sidebar / Image */}
          <div className="md:w-2/5 bg-slate-900 text-white relative flex flex-col shrink-0">
              <div className="h-80 md:h-full relative overflow-hidden bg-slate-800">
                 <AttorneyPortrait 
                    name={attorney.name}
                    staticUrl={attorney.imageUrl}
                    className="w-full h-full opacity-90"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              </div>
              <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                  <p className="text-accent font-bold tracking-wider uppercase text-xs mb-2">{attorney.title}</p>
                  <h2 className="text-3xl font-serif font-bold leading-tight mb-4">{attorney.name}</h2>
                  <div className="space-y-3 text-sm text-gray-300">
                       <div className="flex items-center gap-2">
                           <Mail className="w-4 h-4 text-accent" />
                           <span className="truncate">email@summitlaw.com</span>
                       </div>
                       <div className="flex items-center gap-2">
                           <Phone className="w-4 h-4 text-accent" />
                           <span>(555) 123-4567 ext. {attorney.id}</span>
                       </div>
                       <div className="flex flex-col gap-3 pt-2">
                         {attorney.linkedin && (
                           <a 
                             href={attorney.linkedin} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="flex items-center gap-2 text-accent hover:text-white transition-colors"
                           >
                               <Linkedin className="w-4 h-4" />
                               <span>LinkedIn Profile</span>
                           </a>
                         )}
                         {attorney.twitter && (
                           <a 
                             href={attorney.twitter} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="flex items-center gap-2 text-accent hover:text-white transition-colors"
                           >
                               <Twitter className="w-4 h-4" />
                               <span>Twitter Feed</span>
                           </a>
                         )}
                         {attorney.facebook && (
                           <a 
                             href={attorney.facebook} 
                             target="_blank" 
                             rel="noopener noreferrer"
                             className="flex items-center gap-2 text-accent hover:text-white transition-colors"
                           >
                               <Facebook className="w-4 h-4" />
                               <span>Facebook Page</span>
                           </a>
                         )}
                       </div>
                  </div>
              </div>
          </div>

          {/* Main Content */}
          <div className="md:w-3/5 p-8 md:p-12 bg-white">
              <div className="mb-8">
                  <h3 className="text-lg font-bold text-primary mb-2 flex items-center gap-2">
                      <Award className="w-5 h-5 text-accent" />
                      Practice Focus
                  </h3>
                  <p className="text-gray-600 border-l-4 border-accent pl-4 py-1 bg-gray-50">
                      {attorney.focus}
                  </p>
              </div>

              <div className="mb-8">
                  <h3 className="text-lg font-bold text-primary mb-4">Biography</h3>
                  <p className="text-gray-600 leading-relaxed">
                      {attorney.bio}
                  </p>
                  <p className="text-gray-600 leading-relaxed mt-4">
                      Dedicated to achieving the best possible results for clients, {attorney.name.split(' ')[0]} combines deep legal knowledge with a strategic approach to litigation. With a reputation for thorough preparation and aggressive advocacy, the firm's clients rest easier knowing their case is in capable hands.
                  </p>
              </div>

              <div>
                  <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-accent" />
                      Education & Admissions
                  </h3>
                  <ul className="list-disc list-inside text-gray-600 text-sm space-y-2 marker:text-accent">
                      <li>Juris Doctor, Harvard Law School</li>
                      <li>B.A. Political Science, Yale University</li>
                      <li>Licensed in Missouri & Kansas</li>
                      <li>Missouri State Bar Association</li>
                      <li>Kansas Bar Association</li>
                      <li>U.S. District Court Admission</li>
                  </ul>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-100">
                  <button 
                      onClick={() => setIsConsultationOpen(true)}
                      className="w-full bg-primary text-white py-3 rounded-sm font-bold hover:bg-slate-800 transition-colors uppercase tracking-wide text-sm shadow-md"
                  >
                      Consult with {attorney.name.split(' ')[0]}
                  </button>
              </div>
          </div>
        </div>
      </div>

      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
        attorneyName={attorney.name}
      />
    </>
  );
};

export default AttorneyModal;
