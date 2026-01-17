
import React, { useState } from 'react';
import { X, CheckCircle, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  attorneyName?: string;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose, attorneyName }) => {
  const [step, setStep] = useState(1);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    practiceArea: 'Personal Injury',
    message: '',
    contactPreference: 'Phone',
    bestTime: 'Morning'
  });

  if (!isOpen) return null;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
      setFormStatus('idle');
      setStep(1);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        practiceArea: 'Personal Injury',
        message: '',
        contactPreference: 'Phone',
        bestTime: 'Morning'
      });
  };

  // Progress Bar Width
  const progressWidth = `${(step / 3) * 100}%`;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-fade-in-up flex flex-col">
        
        {/* Header with Progress */}
        <div className="relative bg-slate-50 border-b border-gray-100 p-6">
            <button 
                onClick={onClose}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors z-10"
            >
                <X className="w-6 h-6" />
            </button>
            <h2 className="text-accent font-bold tracking-widest uppercase mb-1 text-xs">Free Evaluation</h2>
            <h3 className="text-2xl font-serif font-bold text-primary">
                {attorneyName ? `Consult with ${attorneyName}` : 'Request a Consultation'}
            </h3>
            {formStatus !== 'success' && (
                <div className="mt-4 w-full h-1 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-accent transition-all duration-300" style={{ width: progressWidth }}></div>
                </div>
            )}
        </div>

        <div className="p-8 overflow-y-auto">
            {formStatus === 'success' ? (
              <div className="text-center py-8">
                <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">Request Received</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  Thank you, {formData.firstName}. We have received your request regarding <strong>{formData.practiceArea}</strong>. 
                  A member of our intake team will contact you via <strong>{formData.contactPreference}</strong> during the <strong>{formData.bestTime}</strong> to schedule your consultation.
                </p>
                <div className="flex justify-center gap-4">
                    <button onClick={onClose} className="text-gray-500 font-bold hover:text-primary transition-colors">Close</button>
                    <button onClick={resetForm} className="text-accent font-bold hover:underline">Submit another request</button>
                </div>
              </div>
            ) : (
              <form onSubmit={step === 3 ? handleSubmit : handleNext}>
                
                {/* Step 1: Practice Area & Context */}
                {step === 1 && (
                    <div className="space-y-6 animate-fade-in">
                        <h4 className="text-lg font-bold text-gray-800">How can we help you?</h4>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Practice Area</label>
                            <select name="practiceArea" value={formData.practiceArea} onChange={handleChange} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-white">
                                <option>Personal Injury</option>
                                <option>Family Law</option>
                                <option>Criminal Defense</option>
                                <option>Business & Corporate</option>
                                <option>Employment Law</option>
                                <option>Civil Litigation</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Briefly describe your situation</label>
                            <textarea name="message" required value={formData.message} onChange={handleChange} rows={4} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-white" placeholder="I need help with..."></textarea>
                        </div>
                    </div>
                )}

                {/* Step 2: Contact Details */}
                {step === 2 && (
                    <div className="space-y-6 animate-fade-in">
                        <h4 className="text-lg font-bold text-gray-800">Your Contact Information</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input name="firstName" required value={formData.firstName} onChange={handleChange} type="text" className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none" placeholder="John" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input name="lastName" required value={formData.lastName} onChange={handleChange} type="text" className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none" placeholder="Doe" />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                                <input name="email" required value={formData.email} onChange={handleChange} type="email" className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                <input name="phone" required value={formData.phone} onChange={handleChange} type="tel" className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none" placeholder="(555) 123-4567" />
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: Preferences & Review */}
                {step === 3 && (
                     <div className="space-y-6 animate-fade-in">
                        <h4 className="text-lg font-bold text-gray-800">Preferences & Confirmation</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Contact Method</label>
                                <select name="contactPreference" value={formData.contactPreference} onChange={handleChange} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-white">
                                    <option>Phone</option>
                                    <option>Email</option>
                                    <option>Text Message</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Best Time for Callback</label>
                                <select name="bestTime" value={formData.bestTime} onChange={handleChange} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-white">
                                    <option>Morning (8am - 12pm)</option>
                                    <option>Afternoon (12pm - 5pm)</option>
                                    <option>Evening (5pm - 8pm)</option>
                                </select>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 rounded text-sm text-gray-600">
                            <p><strong>Summary:</strong> {formData.firstName} {formData.lastName}</p>
                            <p><strong>Area:</strong> {formData.practiceArea}</p>
                            <p className="truncate"><strong>Details:</strong> {formData.message}</p>
                        </div>

                        <div className="flex items-start">
                            <input required id="consent-modal" type="checkbox" className="mt-1 h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent flex-shrink-0" />
                            <label htmlFor="consent-modal" className="ml-2 block text-xs text-gray-500">
                                I agree to be contacted by Summit Law Group via phone/text/email. I understand this does not create an attorney-client relationship.
                            </label>
                        </div>
                     </div>
                )}

                {/* Navigation Buttons */}
                <div className="mt-8 pt-4 border-t border-gray-100 flex justify-between">
                    {step > 1 ? (
                        <button type="button" onClick={handleBack} className="flex items-center text-gray-500 hover:text-primary font-bold transition-colors">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back
                        </button>
                    ) : (
                        <div></div> 
                    )}
                    
                    <button 
                        type="submit"
                        disabled={formStatus === 'submitting'}
                        className="bg-accent text-primary font-bold py-3 px-8 rounded-sm hover:bg-yellow-500 transition-colors uppercase tracking-wide shadow-md flex items-center"
                    >
                        {formStatus === 'submitting' ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...
                            </>
                        ) : (
                            step === 3 ? "Submit Request" : <>Next Step <ArrowRight className="w-4 h-4 ml-2" /></>
                        )}
                    </button>
                </div>
              </form>
            )}
        </div>
      </div>
    </div>
  );
};

export default ConsultationModal;
