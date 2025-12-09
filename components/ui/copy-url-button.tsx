'use client'

import { useState, useEffect } from "react";

interface CopyUrlButtonProps {
  url: string;
  displayUrl?: string;
}

export function CopyUrlButton({ url, displayUrl }: CopyUrlButtonProps) {
  const [copied, setCopied] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [progress, setProgress] = useState(0);
  const duration = 3000;

  useEffect(() => {
    if (copied) {
      const showTimer = setTimeout(() => {
        setShowConfirmation(true);
      }, 300);

      setProgress(0);
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const newProgress = Math.min((elapsed / duration) * 100, 100);
        setProgress(newProgress);

        if (elapsed >= duration) {
          clearInterval(interval);
          setShowConfirmation(false);
          setTimeout(() => {
            setCopied(false);
            setProgress(0);
          }, 300);
        }
      }, 16);

      return () => {
        clearInterval(interval);
        clearTimeout(showTimer);
      };
    }
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = url;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    setCopied(true);
  };

  return (
    <div className="relative overflow-hidden flex items-center justify-between bg-white rounded-2xl px-6 py-4 shadow-sm min-h-[60px]">
      {/* Progress background */}
      <div 
        className="absolute left-0 top-0 bottom-0 bg-green-50"
        style={{ 
          width: `${progress}%`,
          opacity: copied ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Original content - URL and button */}
      <div 
        className="absolute inset-0 flex items-center justify-between px-6"
        style={{
          opacity: copied ? 0 : 1,
          filter: copied ? 'blur(8px)' : 'blur(0px)',
          transform: copied ? 'scale(0.95)' : 'scale(1)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          pointerEvents: copied ? 'none' : 'auto',
          zIndex: copied ? 0 : 20,
        }}
      >
        <span className="text-[#2D3436] font-semibold truncate flex-1 select-all">
          {displayUrl || url}
        </span>
        <button
          onClick={handleCopy}
          className="ml-4 bg-[#2D3436] hover:bg-[#1e2426] text-white font-medium px-6 py-2 rounded-xl transition-all active:scale-95 whitespace-nowrap"
        >
          Copy
        </button>
      </div>

      {/* Confirmation content */}
      <div 
        className="relative flex items-center gap-3 justify-center w-full"
        style={{
          opacity: showConfirmation ? 1 : 0,
          filter: showConfirmation ? 'blur(0px)' : 'blur(8px)',
          transform: showConfirmation ? 'scale(1)' : 'scale(1.05)',
          transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          pointerEvents: 'none',
          zIndex: 10,
        }}
      >
        <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={3} 
              d="M5 13l4 4L19 7"
              style={{
                strokeDasharray: 24,
                strokeDashoffset: showConfirmation ? 0 : 24,
                transition: 'stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
              }}
            />
          </svg>
        </div>
        <span className="text-lg font-semibold text-green-700">
          Link Copied!
        </span>
      </div>
    </div>
  );
}
