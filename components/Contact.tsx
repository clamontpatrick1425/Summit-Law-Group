
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle, Loader2 } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import LegalModal, { LegalType } from './LegalModal';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [legalModalType, setLegalModalType] = useState<LegalType | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 2000);
  };

  return (
    <footer id="contact" className="bg-primary text-white pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          {/* Contact Info */}
          <div>
            <RevealOnScroll>
                <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">Contact Us</h2>
                <h3 className="text-4xl font-serif font-bold mb-8">Let Us Fight For You</h3>
                <p className="text-gray-300 mb-12 max-w-md">
                    Don't face the legal system alone. Contact Summit Law Group today for a confidential consultation.
                </p>
            </RevealOnScroll>

            <div className="space-y-6">
                <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-accent mt-1 mr-4 flex-shrink-0" />
                    <div>
                        <h4 className="font-bold text-lg">Office Location</h4>
                        <p className="text-gray-400">1546 SW Manor Lake Drive<br/>Lee's Summit, MO 64082</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <Phone className="w-6 h-6 text-accent mt-1 mr-4 flex-shrink-0" />
                    <div>
                        <h4 className="font-bold text-lg">Phone</h4>
                        <p className="text-gray-400">(555) 123-4567</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <Mail className="w-6 h-6 text-accent mt-1 mr-4 flex-shrink-0" />
                    <div>
                        <h4 className="font-bold text-lg">Email</h4>
                        <p className="text-gray-400">contact@summitlawgroup.com</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <Clock className="w-6 h-6 text-accent mt-1 mr-4 flex-shrink-0" />
                    <div>
                        <h4 className="font-bold text-lg">Hours</h4>
                        <p className="text-gray-400">Mon-Fri: 8am - 6pm<br/>Sat-Sun: By Appointment</p>
                    </div>
                </div>
            </div>

            {/* Map Embed */}
            <div className="mt-12 w-full h-64 rounded-sm overflow-hidden border border-slate-700 grayscale hover:grayscale-0 transition-all duration-500">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3106.3142858204617!2d-94.40836102342987!3d38.86879467138687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87c0e6981881729b%3A0x8e58f96e45b4c4f9!2s1546%20SW%20Manor%20Lake%20Dr%2C%20Lee&#39;s%20Summit%2C%20MO%2064082!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white text-gray-800 p-8 rounded-sm shadow-2xl h-fit min-h-[600px] flex items-center justify-center">
            {formStatus === 'success' ? (
              <div className="text-center animate-fade-in-up">
                <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">Request Received</h3>
                <p className="text-gray-600 mb-8">
                  Thank you for contacting Summit Law Group. A member of our intake team will review your details and contact you within 24 hours.
                </p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="text-accent font-bold hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <div className="w-full">
                <h3 className="text-2xl font-serif font-bold text-primary mb-6">Request a Consultation</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                          <input required type="text" disabled={formStatus === 'submitting'} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-gray-50 disabled:opacity-50" placeholder="John" />
                      </div>
                      <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                          <input required type="text" disabled={formStatus === 'submitting'} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-gray-50 disabled:opacity-50" placeholder="Doe" />
                      </div>
                  </div>
                  
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input required type="email" disabled={formStatus === 'submitting'} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-gray-50 disabled:opacity-50" placeholder="john@example.com" />
                  </div>

                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input required type="tel" disabled={formStatus === 'submitting'} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-gray-50 disabled:opacity-50" placeholder="(555) 123-4567" />
                  </div>

                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Practice Area</label>
                      <select disabled={formStatus === 'submitting'} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-gray-50 disabled:opacity-50">
                          <option>Personal Injury</option>
                          <option>Family Law</option>
                          <option>Criminal Defense</option>
                          <option>Corporate Law</option>
                          <option>Other</option>
                      </select>
                  </div>
                  <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <textarea required rows={4} disabled={formStatus === 'submitting'} className="w-full border-gray-300 border p-3 rounded-sm focus:ring-2 focus:ring-accent focus:border-transparent outline-none bg-gray-50 disabled:opacity-50" placeholder="Briefly describe your situation..."></textarea>
                  </div>
                  
                  {/* Visual Captcha Placeholder */}
                  <div className="bg-gray-50 border border-gray-300 p-3 rounded-sm flex items-center w-fit shadow-inner">
                    <div className="flex items-center">
                          <input type="checkbox" id="captcha" required disabled={formStatus === 'submitting'} className="h-6 w-6 text-accent border-gray-400 rounded focus:ring-accent cursor-pointer disabled:opacity-50" />
                          <label htmlFor="captcha" className="ml-3 text-sm text-gray-700 font-medium cursor-pointer select-none">I'm not a robot</label>
                    </div>
                    <div className="ml-8 flex flex-col items-center justify-center opacity-60">
                        <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="w-8 h-8" />
                        <span className="text-[8px] text-gray-500">reCAPTCHA</span>
                    </div>
                  </div>

                  <div className="flex items-start pt-2">
                      <input required id="consent" type="checkbox" disabled={formStatus === 'submitting'} className="mt-1 h-4 w-4 text-accent border-gray-300 rounded focus:ring-accent disabled:opacity-50" />
                      <label htmlFor="consent" className="ml-2 block text-xs text-gray-500">
                          I understand that submitting this form does not create an attorney-client relationship.
                      </label>
                  </div>

                  <button 
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-primary text-white font-bold py-4 hover:bg-slate-800 transition-colors uppercase tracking-wide shadow-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Processing Request...
                      </>
                    ) : (
                      "Request Consultation"
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8 text-center text-gray-500 text-sm">
            <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-6 text-sm font-bold uppercase tracking-wider">
                <button onClick={() => setLegalModalType('disclaimer')} className="hover:text-accent transition-colors duration-200">Disclaimer</button>
                <span className="text-slate-700 hidden md:inline">|</span>
                <button onClick={() => setLegalModalType('privacy')} className="hover:text-accent transition-colors duration-200">Privacy Policy</button>
                <span className="text-slate-700 hidden md:inline">|</span>
                <button onClick={() => setLegalModalType('terms')} className="hover:text-accent transition-colors duration-200">Terms & Conditions</button>
            </div>
            
            <p className="mb-2">&copy; {new Date().getFullYear()} Summit Law Group. All rights reserved.</p>
            <p className="text-xs max-w-4xl mx-auto opacity-60">
                ATTORNEY ADVERTISING. Summit Law Group is licensed and authorized to practice law in Missouri and Kansas. 
                The information on this website is for general information purposes only. 
                Nothing on this site should be taken as legal advice for any individual case or situation. 
                This information is not intended to create, and receipt or viewing does not constitute, an attorney-client relationship.
            </p>
        </div>
      </div>

      <LegalModal 
        type={legalModalType} 
        isOpen={!!legalModalType} 
        onClose={() => setLegalModalType(null)} 
      />
    </footer>
  );
};

export default Contact;
