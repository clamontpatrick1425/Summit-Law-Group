
import React, { useState } from 'react';
import { X, CheckCircle, Loader2, ArrowRight, ArrowLeft, ClipboardList, ShieldAlert, FileText, UserCircle } from 'lucide-react';
import { PracticeArea } from '../types';

interface DetailedCaseReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedArea: PracticeArea | null;
}

const DetailedCaseReviewModal: React.FC<DetailedCaseReviewModalProps> = ({ isOpen, onClose, selectedArea }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    incidentDate: '',
    description: '',
    impactPhysical: false,
    impactFinancial: false,
    impactProfessional: false,
    hasDocuments: false,
    desiredOutcome: ''
  });

  if (!isOpen) return null;

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate complex processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const progress = (step / 4) * 100;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-primary/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white dark:bg-slate-900 rounded-sm shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-fade-in-up flex flex-col">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
          <div>
            <h2 className="text-accent font-bold tracking-[0.2em] uppercase text-[10px] mb-1">Confidential Intake</h2>
            <h3 className="text-2xl font-serif font-bold text-primary dark:text-white">
              {selectedArea ? `${selectedArea.title} Review` : 'Detailed Case Review'}
            </h3>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Bar */}
        {!isSuccess && (
          <div className="w-full h-1 bg-gray-100 dark:bg-slate-800">
            <div 
              className="h-full bg-accent transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}

        <div className="p-8 overflow-y-auto flex-grow">
          {isSuccess ? (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h4 className="text-2xl font-serif font-bold text-primary dark:text-white mb-4">Review Successfully Submitted</h4>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                Thank you for providing these details. Our senior litigation team is reviewing your information now. You will receive a preliminary assessment within 4 business hours.
              </p>
              <button 
                onClick={onClose}
                className="bg-primary dark:bg-accent dark:text-primary text-white font-bold py-3 px-12 rounded-sm hover:opacity-90 transition-all uppercase tracking-widest text-xs"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={step === 4 ? handleSubmit : (e) => e.preventDefault()}>
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-2">
                    <ClipboardList className="text-accent w-5 h-5" />
                    <h4 className="text-lg font-bold text-primary dark:text-gray-200">The Context</h4>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 italic">
                    Please provide a thorough account of the circumstances surrounding your matter.
                  </p>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Detailed Narrative</label>
                    <textarea 
                      required
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={6}
                      className="w-full border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 p-4 text-sm rounded-sm focus:ring-2 focus:ring-accent outline-none text-gray-800 dark:text-white"
                      placeholder="Include dates, names, and key events..."
                    ></textarea>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8 animate-fade-in">
                  <div className="flex items-center gap-3 mb-2">
                    <ShieldAlert className="text-accent w-5 h-5" />
                    <h4 className="text-lg font-bold text-primary dark:text-gray-200">Impact Assessment</h4>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <label className="flex items-center p-4 border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 cursor-pointer group hover:border-accent transition-colors">
                      <input 
                        type="checkbox" 
                        name="impactPhysical" 
                        checked={formData.impactPhysical} 
                        onChange={handleChange}
                        className="w-5 h-5 text-accent border-gray-300 rounded focus:ring-accent"
                      />
                      <span className="ml-4 text-sm font-medium text-gray-700 dark:text-gray-300">Involves physical injury or medical complications</span>
                    </label>
                    <label className="flex items-center p-4 border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 cursor-pointer group hover:border-accent transition-colors">
                      <input 
                        type="checkbox" 
                        name="impactFinancial" 
                        checked={formData.impactFinancial} 
                        onChange={handleChange}
                        className="w-5 h-5 text-accent border-gray-300 rounded focus:ring-accent"
                      />
                      <span className="ml-4 text-sm font-medium text-gray-700 dark:text-gray-300">Significant financial loss or property damage</span>
                    </label>
                    <label className="flex items-center p-4 border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 cursor-pointer group hover:border-accent transition-colors">
                      <input 
                        type="checkbox" 
                        name="impactProfessional" 
                        checked={formData.impactProfessional} 
                        onChange={handleChange}
                        className="w-5 h-5 text-accent border-gray-300 rounded focus:ring-accent"
                      />
                      <span className="ml-4 text-sm font-medium text-gray-700 dark:text-gray-300">Professional reputational damage or employment loss</span>
                    </label>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className="text-accent w-5 h-5" />
                    <h4 className="text-lg font-bold text-primary dark:text-gray-200">Desired Outcome</h4>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">What is your primary goal?</label>
                    <textarea 
                      name="desiredOutcome"
                      value={formData.desiredOutcome}
                      onChange={handleChange}
                      rows={4}
                      className="w-full border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 p-4 text-sm rounded-sm focus:ring-2 focus:ring-accent outline-none text-gray-800 dark:text-white"
                      placeholder="E.g., Settlement, trial verdict, specific performance..."
                    ></textarea>
                  </div>
                  <div className="p-4 bg-accent/5 border border-accent/10 rounded-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-accent" />
                      <span className="text-xs font-bold uppercase text-primary dark:text-accent">Evidence Check</span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed">
                      If you have police reports, contracts, medical records, or photos, please mention them in your narrative. Our team will request them during our initial call.
                    </p>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center gap-3 mb-2">
                    <UserCircle className="text-accent w-5 h-5" />
                    <h4 className="text-lg font-bold text-primary dark:text-gray-200">Your Contact Details</h4>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Full Name</label>
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 p-3 text-sm rounded-sm focus:ring-2 focus:ring-accent outline-none text-gray-800 dark:text-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
                        <input 
                          required
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 p-3 text-sm rounded-sm focus:ring-2 focus:ring-accent outline-none text-gray-800 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Phone Number</label>
                        <input 
                          required
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800 p-3 text-sm rounded-sm focus:ring-2 focus:ring-accent outline-none text-gray-800 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 p-4 border border-gray-100 dark:border-slate-800 rounded-sm">
                    <p className="text-[10px] text-gray-400 leading-relaxed text-center italic">
                      By submitting this detailed review, you understand that an attorney-client relationship is not yet established. All information is strictly confidential.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="mt-12 flex justify-between items-center">
                {step > 1 ? (
                  <button 
                    type="button" 
                    onClick={handleBack}
                    className="flex items-center text-sm font-bold text-gray-500 hover:text-primary dark:hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Previous Step
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <button 
                    type="button" 
                    onClick={handleNext}
                    className="bg-primary dark:bg-accent dark:text-primary text-white font-bold py-3 px-8 rounded-sm hover:opacity-90 transition-all uppercase tracking-widest text-xs flex items-center"
                  >
                    Next Step <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-primary dark:bg-accent dark:text-primary text-white font-bold py-3 px-8 rounded-sm hover:opacity-90 transition-all uppercase tracking-widest text-xs flex items-center disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting Review...
                      </>
                    ) : (
                      <>Submit For Legal Review <ArrowRight className="w-4 h-4 ml-2" /></>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
        
        {/* Footer info bar */}
        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 text-center">
          <p className="text-[9px] text-gray-400 uppercase tracking-widest">
            Summit Law Group Proprietary Intake System • Verified Secure
          </p>
        </div>
      </div>
    </div>
  );
};

export default DetailedCaseReviewModal;
