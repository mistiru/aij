import type { ReactNode } from 'react';

import FuriganasSwitch from './FuriganasSwitch';
import GoBackToIndex from './GoBackToIndex';
import ScrollTopLink from './ScrollTopLink';
import TableOfContent from './TableOfContent';

type Props = {
  furiganas?: boolean;
  children?: ReactNode;
};

export default function TocAndLinks({ furiganas = false, children }: Props) {
  return (
    <div
      className="aij-toc"
      style={{ marginTop: '-0.5rem' }}
    >
      <div className="toc-col sticky-top pt-xl-2">
        <p className="text-xl-start mb-2 text-center">
          <GoBackToIndex />
        </p>

        <p className="toc-title">
          <strong>Table des matières</strong>
        </p>
        <p className="mb-0">
          <ScrollTopLink />
        </p>
        <TableOfContent />

        <hr />

        {furiganas && (
          <>
            <FuriganasSwitch />

            <p className="small text-muted">Passez votre souris sur les Kanjis pour afficher les Furiganas.</p>

            <hr />
          </>
        )}

        <p>{children}</p>
      </div>
    </div>
  );
}
