
import React, { useState } from 'react';
import { User } from 'lucide-react';

interface AttorneyPortraitProps {
  staticUrl?: string;
  name: string;
  className?: string;
}

const AttorneyPortrait: React.FC<AttorneyPortraitProps> = ({ staticUrl, name, className }) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Base container style
  const containerClasses = `relative flex items-center justify-center overflow-hidden bg-slate-100 dark:bg-slate-800 transition-all duration-500 ${className || 'w-full h-full'}`;

  // If no URL is provided or an error occurred during loading, show the fallback
  if (!staticUrl || hasError) {
    return (
      <div className={containerClasses}>
        <div className="flex flex-col items-center gap-2 opacity-20">
          <User size={64} />
          <span className="text-[10px] font-bold uppercase tracking-widest">{name}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      {/* Loading Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-800">
           <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      
      <img 
        src={staticUrl} 
        alt={name}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-in-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        } group-hover:scale-110`}
        loading="lazy"
      />
    </div>
  );
};

export default AttorneyPortrait;
