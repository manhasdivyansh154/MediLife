import { useEffect, useRef } from 'react';

/**
 * useTripleClick Hook
 * Listens for 3 rapid intentional clicks/taps or keyboard shortcut (Ctrl+Shift+E)
 * within an interval (e.g. 900ms) without interfering with form inputs or interactive elements.
 */
export function useTripleClick(onTrigger, { interval = 900, enabled = true } = {}) {
  const clickCountRef = useRef(0);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerDown = (event) => {
      // Don't trigger when typing inside inputs, selects, textareas or buttons
      const tag = event.target?.tagName?.toLowerCase();
      if (['input', 'textarea', 'select', 'button', 'a'].includes(tag) || event.target.closest('button, a, input, textarea')) {
        return;
      }

      clickCountRef.current += 1;

      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }

      if (clickCountRef.current >= 3) {
        clickCountRef.current = 0;
        onTrigger();
      } else {
        resetTimerRef.current = setTimeout(() => {
          clickCountRef.current = 0;
        }, interval);
      }
    };

    // Keyboard accessibility alternative: Ctrl + Alt + E or Alt + S
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.altKey && event.key.toLowerCase() === 'e') {
        event.preventDefault();
        onTrigger();
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, [onTrigger, interval, enabled]);
}
