
import React from 'react';
import { X } from 'lucide-react';

export type LegalType = 'disclaimer' | 'privacy' | 'terms';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: LegalType | null;
}

const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, type }) => {
  if (!isOpen || !type) return null;

  const getContent = () => {
    switch (type) {
      case 'disclaimer':
        return {
          title: 'Legal Disclaimer',
          content: (
             <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
                <p><strong>1. No Attorney-Client Relationship:</strong> The materials on the Summit Law Group website are for informational purposes only and are not legal advice. Use of this website does not create an attorney-client relationship between you and Summit Law Group. You should not act upon the information on this website without seeking advice from a lawyer licensed in your own state or country. Please note that you should not send any confidential information pertaining to potential legal services to Summit Law Group or any of its attorneys until you have received written agreement from the firm to perform the legal services you requested.</p>
                
                <p><strong>2. Not Legal Advice:</strong> The information contained on this website is provided for educational and informational purposes only. The contents of this website are not intended to, and do not, constitute legal advice or a solicitation for legal services. The information on this website may not reflect the most current legal developments, verdicts, or settlements. This information should not be used as a substitute for the advice of competent legal counsel.</p>
                
                <p><strong>3. Past Results:</strong> Case results depend upon a variety of factors unique to each case. Case results do not guarantee or predict a similar result in any future case undertaken by the lawyer. Any testimonials or endorsements found on this site do not constitute a guarantee, warranty, or prediction regarding the outcome of your legal matter.</p>
                
                <p><strong>4. Third-Party Links:</strong> This website may contain links to third-party websites. These links are provided only as a convenience to the recipient. Summit Law Group does not recommend or endorse the contents of the third-party sites.</p>
                
                <p><strong>5. Statute of Limitations:</strong> The law limits the time within which you can file a lawsuit. If you believe you have a claim, you should contact an attorney immediately to discuss your rights and the applicable statute of limitations.</p>
                
                <p><strong>6. Attorney Advertising:</strong> This website may constitute attorney advertising in some jurisdictions. The hiring of a lawyer is an important decision that should not be based solely upon advertisements.</p>
             </div>
          )
        };
      case 'privacy':
        return {
            title: 'Privacy Policy',
            content: (
                <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
                    <p><strong>Introduction:</strong> Summit Law Group respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.</p>

                    <p><strong>Information We Collect:</strong> We collect several types of information from and about users of our website, including information:
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>By which you may be personally identified, such as name, postal address, e-mail address, or telephone number ("personal information");</li>
                        <li>That is about you but individually does not identify you; and/or</li>
                        <li>About your internet connection, the equipment you use to access our website, and usage details.</li>
                    </ul>
                    </p>

                    <p><strong>How We Use Your Information:</strong> We use information that we collect about you or that you provide to us, including any personal information:
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>To present our website and its contents to you.</li>
                        <li>To provide you with information, products, or services that you request from us.</li>
                        <li>To fulfill any other purpose for which you provide it.</li>
                        <li>To notify you about changes to our website or any products or services we offer or provide though it.</li>
                    </ul>
                    </p>

                    <p><strong>SMS and Text Message Policy:</strong> By providing your phone number to Summit Law Group, you agree and acknowledge that Summit Law Group may send text messages to your wireless phone number for any purpose. Message and data rates may apply. You will have the ability to opt-out of receiving text messages at any time by replying "STOP". We will not share your mobile information with third parties/affiliates for marketing/promotional purposes.</p>

                    <p><strong>Disclosure of Your Information:</strong> We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.</p>
                    
                    <p><strong>Data Security:</strong> We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. Unfortunately, the transmission of information via the internet is not completely secure. Although we do our best to protect your personal information, we cannot guarantee the security of your personal information transmitted to our website.</p>
                </div>
            )
        };
      case 'terms':
        return {
            title: 'Terms and Conditions',
            content: (
                <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
                    <p><strong>1. Acceptance of Terms:</strong> By accessing or using this website, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>

                    <p><strong>2. Use License:</strong> Permission is granted to temporarily download one copy of the materials (information or software) on Summit Law Group's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license, you may not:
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>Modify or copy the materials;</li>
                        <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                        <li>Attempt to decompile or reverse engineer any software contained on Summit Law Group's website;</li>
                        <li>Remove any copyright or other proprietary notations from the materials; or</li>
                        <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
                    </ul>
                    </p>

                    <p><strong>3. Disclaimer:</strong> The materials on Summit Law Group's website are provided on an 'as is' basis. Summit Law Group makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

                    <p><strong>4. Limitations:</strong> In no event shall Summit Law Group or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Summit Law Group's website, even if Summit Law Group or a Summit Law Group authorized representative has been notified orally or in writing of the possibility of such damage.</p>

                    <p><strong>5. Governing Law:</strong> These terms and conditions are governed by and construed in accordance with the laws of the State of New York and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
                    
                    <p><strong>6. Modifications:</strong> Summit Law Group may revise these terms of service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these terms of service.</p>
                </div>
            )
        };
      default:
        return { title: '', content: null };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto animate-fade-in-up">
         <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center z-10">
            <h2 className="text-2xl font-serif font-bold text-primary">{title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100">
                <X className="w-6 h-6" />
            </button>
         </div>
         <div className="p-8 md:p-10">
            {content}
            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                <button onClick={onClose} className="px-8 py-3 bg-primary text-white rounded-sm hover:bg-slate-800 font-bold uppercase tracking-wide text-sm transition-colors shadow-md">
                    Close
                </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default LegalModal;
