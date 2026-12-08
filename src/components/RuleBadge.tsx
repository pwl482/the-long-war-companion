import React, { useState, useRef, useEffect, useMemo } from 'react';
import { RuleGlossaryService, extractAcquiredItem, GlossaryEntry } from '../services/ruleGlossary';
import { Info, ChevronLeft, ChevronRight } from 'lucide-react';

interface RuleBadgeProps {
  name: string;
  count?: number;
  variant?: 'rule' | 'wargear' | 'weapon' | 'keyword' | 'role' | 'upgrade';
  className?: string;
  displayCleanName?: boolean;
  triggerIconOnly?: boolean;
  label?: string;
  breakTwoWordRoles?: boolean;
}

export const RuleBadge: React.FC<RuleBadgeProps> = ({
  name,
  count,
  variant = 'rule',
  className = '',
  displayCleanName = true,
  triggerIconOnly = false,
  label,
  breakTwoWordRoles = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    placement: 'top' | 'bottom';
  } | null>(null);

  const initialEntry = useMemo(() => RuleGlossaryService.getEntry(name), [name]);
  const [activeEntry, setActiveEntry] = useState<GlossaryEntry>(initialEntry);
  const [history, setHistory] = useState<GlossaryEntry[]>([]);

  // Update activeEntry when name prop changes
  useEffect(() => {
    setActiveEntry(initialEntry);
    setHistory([]);
  }, [initialEntry]);

  const instanceId = useRef(Math.random().toString(36).substring(2, 9));
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);

  // Extract quantity if provided via prop OR embedded in the name/label (e.g., "4 Gauss Flux Arcs" or "10x Gauss Flayer")
  const embeddedCountMatch = !label && name ? name.match(/^(\d+)(?:x|\s+)\s*(.*)$/i) : null;
  const effectiveCount = count !== undefined ? count : (embeddedCountMatch ? parseInt(embeddedCountMatch[1], 10) : undefined);

  // Clean label without excessive internal parenthetical descriptions, strictly preserving rule counters (X)/(X+)
  const rawClean = embeddedCountMatch ? embeddedCountMatch[2] : name;
  let cleanLabel = label;
  if (cleanLabel && cleanLabel.includes('wt-') && initialEntry && initialEntry.title) {
    cleanLabel = cleanLabel.replace(/wt-[a-z0-9-]+/gi, initialEntry.title);
  }
  if (!cleanLabel) {
    if (name.startsWith('wt-') && initialEntry && initialEntry.title) {
      cleanLabel = initialEntry.title;
    } else if (variant === 'rule') {
      cleanLabel = rawClean.trim();
    } else if (displayCleanName) {
      cleanLabel = extractAcquiredItem(rawClean)
        .replace(/\((?:[^)]*FnP[^)]*|cannot target[^)]*|2 pieces[^)]*|Outflank arrives[^)]*)\)/gi, '')
        .trim();
    } else {
      cleanLabel = rawClean.replace(/\s*\([PS]\)$/i, '').trim();
    }
  }

  // Close when another badge opens anywhere in the app
  useEffect(() => {
    const handleCloseOthers = (e: any) => {
      if (e.detail !== instanceId.current) {
        setIsOpen(false);
      }
    };
    window.addEventListener('close-other-rule-badges', handleCloseOthers);
    return () => window.removeEventListener('close-other-rule-badges', handleCloseOthers);
  }, []);

  // Calculate speech bubble position anchored to trigger button
  const handleOpen = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isOpen) {
      setIsOpen(false);
      setHistory([]);
      return;
    }

    if (!triggerRef.current) return;

    // Reset entry to the original name on each fresh open
    setActiveEntry(RuleGlossaryService.getEntry(name));
    setHistory([]);

    // Notify all other badges to close instantly so only one bubble is visible
    window.dispatchEvent(new CustomEvent('close-other-rule-badges', { detail: instanceId.current }));

    const rect = triggerRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const bubbleWidth = Math.min(340, Math.max(260, vw - 24));

    const triggerCenterX = rect.left + rect.width / 2;
    let left = triggerCenterX - bubbleWidth / 2;
    if (left < 12) left = 12;
    if (left + bubbleWidth > vw - 12) left = vw - bubbleWidth - 12;

    // Position above if enough room, else below
    const spaceAbove = rect.top;
    const placeAbove = spaceAbove >= 180;

    setPosition({
      top: placeAbove ? undefined : rect.bottom + 8,
      bottom: placeAbove ? vh - rect.top + 8 : undefined,
      left,
      width: bubbleWidth,
      placement: placeAbove ? 'top' : 'bottom',
    });

    setIsOpen(true);
  };

  // Close on outside pointer interaction (without intercepting clicks to other elements)
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      // If the pointer event originated inside this bubble or this trigger, leave it open
      if (
        bubbleRef.current?.contains(event.target as Node) ||
        triggerRef.current?.contains(event.target as Node)
      ) {
        return;
      }
      setIsOpen(false);
      setHistory([]);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setHistory([]);
      }
    };

    // Attach listener so clicking outside dismisses immediately
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const getStyle = () => {
    switch (variant) {
      case 'wargear':
        return 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border-zinc-700/80 hover:border-cyan-400/60';
      case 'weapon':
        return 'bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-300 border-cyan-800/60 hover:border-cyan-400';
      case 'keyword':
        return 'bg-rose-950/40 hover:bg-rose-900/50 text-rose-300 border-rose-900/60 hover:border-rose-400';
      case 'role':
        return 'bg-zinc-900 hover:bg-zinc-800 text-cyan-400 border-zinc-700/80 hover:border-cyan-400 font-bold';
      case 'upgrade':
        return 'bg-zinc-900 hover:bg-zinc-800 text-amber-300 border-zinc-700/80 hover:border-amber-400';
      default:
        return 'bg-cyan-950/60 hover:bg-cyan-900/70 text-cyan-200 border-cyan-800/80 hover:border-cyan-400 shadow-[0_0_6px_rgba(0,240,255,0.15)]';
    }
  };

  // Split long two-word roles (e.g., "Fast Attack", "Heavy Support", "Dedicated Transport", "Lord of War") into two lines
  const roleLines = React.useMemo(() => {
    if (!breakTwoWordRoles && variant !== 'role') return null;
    const words = cleanLabel.trim().split(/\s+/);
    if (words.length === 2) {
      return [words[0], words[1]];
    }
    if (words.length === 3 && words[1].toLowerCase() === 'of') {
      return [`${words[0]} ${words[1]}`, words[2]];
    }
    if (breakTwoWordRoles && words.length > 2) {
      const mid = Math.ceil(words.length / 2);
      return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
    }
    return null;
  }, [breakTwoWordRoles, variant, cleanLabel]);

  // Extract extra rules attached to the active entry (from activeEntry.rules, detail, summary, or referenced rules)
  const extraRuleNames = useMemo(() => {
    const list: string[] = [];
    const seen = new Set<string>();

    const addRule = (r: string) => {
      const clean = r.trim();
      if (!clean) return;
      const key = clean.toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
      const currentKey = (activeEntry.title || '').toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
      if (key === currentKey) return;
      if (!seen.has(clean.toLowerCase())) {
        seen.add(clean.toLowerCase());
        list.push(clean);
      }
    };

    // 1. Explicit rules attached to entry (e.g. weapon special rules)
    if (activeEntry.rules && Array.isArray(activeEntry.rules)) {
      for (const r of activeEntry.rules) {
        addRule(r);
      }
    }

    // 2. Parsed from "Rules: ..." in detail
    if (activeEntry.detail) {
      const match = activeEntry.detail.match(/Rules:\s*([^;.\n]+)/i);
      if (match) {
        const parts = match[1].split(',').map((p) => p.trim()).filter(Boolean);
        for (const p of parts) {
          addRule(p);
        }
      }
    }

    // 3. Referenced rules in summary and detail
    if (activeEntry.summary) {
      const refSummary = RuleGlossaryService.findReferencedRules(activeEntry.summary, activeEntry.title);
      for (const r of refSummary) {
        addRule(r);
      }
    }
    if (activeEntry.detail) {
      const refDetail = RuleGlossaryService.findReferencedRules(activeEntry.detail, activeEntry.title);
      for (const r of refDetail) {
        addRule(r);
      }
    }

    return list;
  }, [activeEntry]);

  // Filter out redundant "Rules: ..." detail text when rules are shown as interactive buttons
  const displayDetail = useMemo(() => {
    if (!activeEntry.detail) return null;
    const text = activeEntry.detail.trim();
    if (extraRuleNames.length > 0) {
      if (/^Rules:\s*[^;.\n]+$/i.test(text)) {
        return null;
      }
      const stripped = text.replace(/^Rules:\s*[^;.\n]+[;.]\s*/i, '').trim();
      return stripped || null;
    }
    return text;
  }, [activeEntry.detail, extraRuleNames]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleOpen}
        className={
          triggerIconOnly
            ? `text-cyan-400 hover:text-cyan-200 p-0.5 rounded hover:bg-zinc-800/80 transition cursor-pointer active:scale-95 ${className}`
            : breakTwoWordRoles
            ? `inline-flex flex-col items-center justify-center text-center px-1.5 py-0.5 rounded text-[10px] font-mono border transition active:scale-95 cursor-pointer min-w-[50px] sm:min-w-[54px] max-w-[70px] leading-[1.05] shrink-0 font-bold ${getStyle()} ${className}`
            : `inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono border transition active:scale-95 cursor-pointer text-left ${getStyle()} ${className}`
        }
        title={`Inspect ${name}${effectiveCount !== undefined ? ` (${effectiveCount} in unit)` : ''}`}
      >
        {triggerIconOnly ? (
          <Info className="w-3.5 h-3.5" />
        ) : (
          <span className={roleLines ? "flex flex-col items-center justify-center text-center leading-[1.05] w-full" : "inline-flex items-center gap-1.5"}>
            {effectiveCount !== undefined && effectiveCount > 0 && (
              <span
                className={`px-1.5 py-0.2 rounded font-mono font-black text-[10px] leading-tight shadow-sm shrink-0 ${
                  variant === 'wargear' || variant === 'weapon'
                    ? 'bg-amber-400 text-black'
                    : variant === 'upgrade'
                    ? 'bg-emerald-400 text-black'
                    : 'bg-cyan-400 text-black'
                }`}
              >
                {effectiveCount}×
              </span>
            )}
            {roleLines ? (
              <span className="flex flex-col items-center justify-center text-center leading-[1.05] tracking-tight">
                <span className="text-[9px] uppercase font-bold">{roleLines[0]}</span>
                <span className="text-[9px] uppercase font-bold">{roleLines[1]}</span>
              </span>
            ) : (
              <span className={breakTwoWordRoles ? "text-center text-[10px] uppercase font-bold" : "truncate"}>
                {cleanLabel}
              </span>
            )}
          </span>
        )}
      </button>

      {isOpen && position && (
        <div
          ref={bubbleRef}
          style={{
            position: 'fixed',
            left: position.left,
            top: position.top,
            bottom: position.bottom,
            width: position.width,
            maxWidth: 'calc(100vw - 24px)',
            maxHeight: '75vh',
            zIndex: 50,
          }}
          onClick={(e) => e.stopPropagation()}
          className="rounded-xl bg-zinc-950/95 border-2 border-cyan-400/90 text-zinc-100 shadow-[0_12px_36px_rgba(0,0,0,0.9),0_0_20px_rgba(0,240,255,0.3)] backdrop-blur-md p-3 text-left animate-in fade-in zoom-in-95 duration-150 select-text overflow-y-auto break-words [overflow-wrap:anywhere]"
        >
          {/* Bubble Content */}
          <div className="space-y-2 min-w-0">
            {history.length > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const prev = history[history.length - 1];
                  setHistory((h) => h.slice(0, -1));
                  setActiveEntry(prev);
                }}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-cyan-400 hover:text-cyan-200 transition py-0.5 cursor-pointer pb-1 border-b border-zinc-800/80 w-full"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="truncate">Back to {history[history.length - 1].title}</span>
              </button>
            )}

            <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-1.5">
              <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-900 text-cyan-400 border border-zinc-700/80 tracking-wider shrink-0">
                {activeEntry.category}
              </span>
              <span className="text-[10px] text-zinc-400 font-mono italic shrink-0">
                tap outside to close
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
              {history.length === 0 && effectiveCount !== undefined && effectiveCount > 0 && (
                <span className="px-1.5 py-0.2 rounded bg-amber-400 text-black font-mono font-black text-[10px] tracking-tight shrink-0">
                  {effectiveCount}× in unit
                </span>
              )}
              <h4 className="font-extrabold text-sm text-cyan-200 tracking-tight leading-snug font-sans break-words min-w-0 [overflow-wrap:anywhere]">
                {activeEntry.title}
              </h4>
            </div>

            <p className="text-xs text-zinc-200 leading-relaxed font-sans font-normal break-words [overflow-wrap:anywhere]">
              {activeEntry.summary}
            </p>

            {displayDetail && (
              <p className="text-[11px] text-zinc-400 italic font-sans border-t border-zinc-800/80 pt-1 leading-snug break-words [overflow-wrap:anywhere]">
                {displayDetail}
              </p>
            )}

            {/* Clickable Sub-Rule Navigation Buttons */}
            {extraRuleNames.length > 0 && (
              <div className="mt-2.5 pt-2 border-t border-zinc-800 flex items-center gap-1.5 flex-wrap">
                {extraRuleNames.map((ruleName, idx) => {
                  const subEntry = RuleGlossaryService.getEntry(ruleName);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setHistory((prev) => [...prev, activeEntry]);
                        setActiveEntry(subEntry);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-mono font-bold bg-cyan-950/80 text-cyan-200 border border-cyan-700/80 hover:bg-cyan-900 hover:border-cyan-400 transition cursor-pointer text-left group active:scale-95 shadow-sm"
                      title={`Inspect ${subEntry.title}`}
                    >
                      <span>{ruleName}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
