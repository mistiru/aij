import type { ReactNode } from 'react';

export default function Intro({ children }: { children: ReactNode }) {
  return <div className="aij-intro text-center">{children}</div>;
}
