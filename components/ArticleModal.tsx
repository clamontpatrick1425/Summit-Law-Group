
import React from 'react';
import { X, Clock, BookOpen, AlertCircle, CheckCircle2, Landmark, Scale } from 'lucide-react';
import { BlogPost } from '../types';

interface ArticleModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

const ArticleModal: React.FC<ArticleModalProps> = ({ post, isOpen, onClose }) => {
  if (!isOpen || !post) return null;

  const renderContent = () => {
    switch (post.id) {
      case '1': // Car Accident
        return (
          <div className="space-y-8">
            <section>
              <h4 className="flex items-center gap-2 text-xl font-serif font-bold text-primary dark:text-white mb-4">
                <AlertCircle className="text-accent" /> Immediate Steps
              </h4>
              <ul className="space-y-3 text-gray-600 dark:text-gray-400">
                <li className="flex gap-2"><strong>1. Safety First:</strong> Move to a safe area and check for injuries. Call 911 immediately.</li>
                <li className="flex gap-2"><strong>2. Document Everything:</strong> Take photos of all vehicles, license plates, and the surrounding scene.</li>
                <li className="flex gap-2"><strong>3. Exchange Info:</strong> Get names, insurance details, and witness contact information.</li>
                <li className="flex gap-2"><strong>4. Seek Medical Care:</strong> Even if you feel fine, adrenaline can mask serious injuries like whiplash or internal bleeding.</li>
              </ul>
            </section>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-800 border-l-4 border-accent">
                <h5 className="font-bold text-primary dark:text-white mb-2 uppercase tracking-widest text-xs">Missouri (At-Fault)</h5>
                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                  Missouri follows a "pure comparative fault" rule. You can recover damages even if you were 99% at fault, though your recovery is reduced by your percentage of fault. There is a 5-year statute of limitations for personal injury claims.
                </p>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800 border-l-4 border-accent">
                <h5 className="font-bold text-primary dark:text-white mb-2 uppercase tracking-widest text-xs">Kansas (No-Fault)</h5>
                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                  Kansas is a "no-fault" state. Your own PIP (Personal Injury Protection) insurance covers medical bills regardless of fault. To sue the other driver, injuries must meet specific "thresholds" (e.g., $2,000 in medical bills or permanent injury).
                </p>
              </div>
            </div>
          </div>
        );
      case '2': // Child Custody
        return (
          <div className="space-y-8">
             <section>
              <h4 className="flex items-center gap-2 text-xl font-serif font-bold text-primary dark:text-white mb-4">
                <Scale className="text-accent" /> Legal vs. Physical Custody
              </h4>
              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                Both Missouri and Kansas distinguish between <strong>Legal Custody</strong> (decision-making power over health, education, and religion) and <strong>Physical Custody</strong> (where the child resides).
              </p>
            </section>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 dark:bg-slate-800 border-t-4 border-accent">
                <h5 className="font-bold text-primary dark:text-white mb-2 uppercase tracking-widest text-xs">Missouri Presumptions</h5>
                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                  Missouri law now includes a presumption that equal (50/50) parenting time is in the best interest of the child. Courts require a specific "Parenting Plan" detailing holidays, transfers, and dispute resolution.
                </p>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-800 border-t-4 border-accent">
                <h5 className="font-bold text-primary dark:text-white mb-2 uppercase tracking-widest text-xs">Kansas Best Interests</h5>
                <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                  Kansas judges focus heavily on the "Best Interests of the Child" factors. Joint legal custody is the preferred outcome unless there is evidence of domestic violence or extreme conflict between parents.
                </p>
              </div>
            </div>
          </div>
        );
      case '3': // Corporate Compliance
        return (
          <div className="space-y-8">
            <section>
              <h4 className="flex items-center gap-2 text-xl font-serif font-bold text-primary dark:text-white mb-4">
                <CheckCircle2 className="text-accent" /> Annual Requirements
              </h4>
              <div className="space-y-4">
                <div className="flex gap-4 p-4 border border-gray-100 dark:border-slate-800 rounded">
                  <Landmark className="shrink-0 text-accent" />
                  <div>
                    <h5 className="font-bold text-sm dark:text-white">Secretary of State Filings</h5>
                    <p className="text-xs text-gray-500">
                      <strong>Missouri:</strong> Annual or Biennial reports must be filed. Failure to file results in administrative dissolution.
                      <br/><strong>Kansas:</strong> Annual reports are due on the 15th day of the 4th month following the tax year end.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 border border-gray-100 dark:border-slate-800 rounded">
                  <BookOpen className="shrink-0 text-accent" />
                  <div>
                    <h5 className="font-bold text-sm dark:text-white">Internal Record Keeping</h5>
                    <p className="text-xs text-gray-500">
                      Maintain updated Operating Agreements (LLCs) or Bylaws (Corporations). Document all major decisions via "Meeting Minutes" to preserve the corporate veil and protect personal assets.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary/95 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-sm shadow-2xl flex flex-col animate-fade-in-up">
        
        {/* Progress header for aesthetic */}
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800">
          <div className="h-full bg-accent w-full"></div>
        </div>

        <div className="p-8 border-b border-gray-100 dark:border-slate-800 flex justify-between items-start">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 text-xs font-bold text-accent uppercase tracking-[0.2em] mb-3">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 5 Min Read</span>
              <span>•</span>
              <span>Updated {post.date}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary dark:text-white leading-tight">
              {post.title}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-primary dark:hover:text-white transition-colors">
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="p-8 md:p-12 overflow-y-auto flex-grow prose prose-slate dark:prose-invert max-w-none">
          <p className="text-lg text-gray-500 dark:text-gray-400 font-light italic mb-10 border-l-4 border-accent/30 pl-6">
            {post.summary}
          </p>
          
          {renderContent()}

          <div className="mt-12 pt-8 border-t border-gray-100 dark:border-slate-800">
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h5 className="font-bold text-primary dark:text-white mb-1">Need specific advice for your situation?</h5>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Consultations are free and confidential.</p>
              </div>
              <button 
                onClick={onClose}
                className="bg-primary dark:bg-accent text-white dark:text-primary px-8 py-3 font-bold uppercase tracking-widest text-[10px] hover:opacity-90 transition-all"
              >
                Schedule Evaluation
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-gray-100 dark:border-slate-800 text-center">
          <p className="text-[9px] text-gray-400 uppercase tracking-widest">
            Disclaimer: This article is for informational purposes and does not constitute legal advice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArticleModal;
