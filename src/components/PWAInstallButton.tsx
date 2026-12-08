import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share2, PlusSquare, X } from 'lucide-react';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        onClick={install}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30 text-xs font-semibold tracking-wide shadow-[0_0_12px_rgba(0,240,255,0.25)] transition-all active:scale-95 cursor-pointer"
        title="Install Web App for Offline Use"
      >
        <Download className="w-3.5 h-3.5" />
        <span>INSTALL APP</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-zinc-800/80 text-zinc-300 border border-zinc-700 hover:border-cyan-500/40 text-xs font-medium transition cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span>Install iOS</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="w-full max-w-sm rounded-lg bg-zinc-900 border border-cyan-500/40 p-5 shadow-2xl text-zinc-100">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <h3 className="text-sm font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-2">
                  <Download className="w-4 h-4" /> Install on iPhone / iPad
                </h3>
                <button
                  onClick={() => setShowIOSGuide(false)}
                  className="text-zinc-400 hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-xs text-zinc-300">
                <div className="flex items-start gap-2.5 bg-zinc-950/60 p-2.5 rounded border border-zinc-800">
                  <Share2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <span>
                    1. Tap the <strong>Share</strong> button at the bottom of Safari.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 bg-zinc-950/60 p-2.5 rounded border border-zinc-800">
                  <PlusSquare className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                  <span>
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400 italic">
                  Once installed, The Long War operates completely offline with instant launch.
                </p>
              </div>

              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
