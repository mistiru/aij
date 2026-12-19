'use client';

import { useEffect, useRef } from 'react';

export default function BootstrapClient() {
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    // Bootstrap ships no types, and goes away when the site moves to Tailwind.
    // oxlint-disable-next-line typescript/no-require-imports
    require('bootstrap/dist/js/bootstrap.bundle.min.js');
    done.current = true;
  }, []);

  return null;
}
