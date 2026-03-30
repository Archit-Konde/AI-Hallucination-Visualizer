/**
 * File: InfoTooltip.jsx
 * Purpose: Small informational tooltip triggered by a (?) icon. Used next to
 *          form labels to provide contextual explanations without cluttering
 *          the interface.
 */

import { useState, useRef, useEffect } from "react";

export default function InfoTooltip({ text }) {
  const [isVisible, setIsVisible] = useState(false);
  const tooltipRef = useRef(null);

  useEffect(() => {
    if (!isVisible) return;

    function handleClickOutside(e) {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target)) {
        setIsVisible(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isVisible]);

  return (
    <span className="relative inline-block" ref={tooltipRef}>
      <button
        type="button"
        onClick={() => setIsVisible((prev) => !prev)}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="inline-flex items-center justify-center w-4 h-4 rounded-full
                   bg-gray-200 text-gray-500 text-[10px] font-bold leading-none
                   hover:bg-blue-100 hover:text-blue-600 transition cursor-help"
        aria-label="More information"
      >
        ?
      </button>

      {isVisible && (
        <div
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-20
                     w-56 rounded-md border border-gray-200 bg-white px-3 py-2
                     shadow-lg text-xs text-gray-600 leading-relaxed"
        >
          {text}
        </div>
      )}
    </span>
  );
}
