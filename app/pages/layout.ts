import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: "%s | Atelier d'Initiation au Japonais",
    default: "Atelier d'Initiation au Japonais",
  },
};

export default function PagesLayout({ children }: LayoutProps<'/pages'>) {
  return children;
}
