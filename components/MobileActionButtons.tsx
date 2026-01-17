
import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';

interface MobileActionButtonsProps {
  onCall: () => void;
  onChat: () => void;
}

const MobileActionButtons: React.FC<MobileActionButtonsProps> = ({ onCall, onChat }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-[45] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-2 gap-1 p-2">
        <button 
          onClick={onCall}
          className="flex items-center justify-center gap-2 bg-primary text-white font-bold py-3 rounded-sm shadow-sm active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </button>
        <button 
          onClick={onChat}
          className="flex items-center justify-center gap-2 bg-accent text-primary font-bold py-3 rounded-sm shadow-sm active:scale-95 transition-transform"
        >
          <MessageSquare className="w-4 h-4" />
          Message
        </button>
      </div>
    </div>
  );
};

export default MobileActionButtons;
