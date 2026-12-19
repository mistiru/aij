'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'show-furiganas';
const CHANGE_EVENT = 'show-furiganas-change';

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

const getSnapshot = () => localStorage.getItem(STORAGE_KEY) !== 'false';

const getServerSnapshot = () => false;

function setShowFuriganas(showFuriganas: boolean) {
  if (showFuriganas) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    localStorage.setItem(STORAGE_KEY, 'false');
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export default function FuriganasSwitch() {
  const ref = useRef<HTMLInputElement>(null);
  const showFuriganas = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.body.classList.toggle('show-furiganas', showFuriganas);
    ref.current?.blur();
  }, [showFuriganas]);

  return (
    <div className="form-check form-switch">
      <input
        ref={ref}
        id="furiganas-switch"
        className="form-check-input"
        type="checkbox"
        role="switch"
        aria-checked={showFuriganas}
        checked={showFuriganas}
        onChange={() => setShowFuriganas(!showFuriganas)}
      />
      <label
        className="form-check-label"
        htmlFor="furiganas-switch"
      >
        Furiganas
      </label>
    </div>
  );
}
