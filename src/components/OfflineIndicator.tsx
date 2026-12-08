import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed bottom-16 right-4 z-50 flex items-center gap-2 rounded bg-amber-500/90 text-black px-3 py-1.5 text-xs font-bold tracking-wide shadow-[0_0_15px_rgba(245,158,11,0.5)] border border-amber-300">
      <WifiOff className="w-3.5 h-3.5" />
      <span>OFFLINE MODE (LOCAL COGITATOR ACTIVE)</span>
    </div>
  );
};
