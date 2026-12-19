import { faUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
  href: string;
  noIcon?: boolean;
  children: ReactNode;
};

export default function ExternalLink({ href, noIcon = false, children }: Props) {
  return (
    <Link
      target="_blank"
      href={href}
    >
      {children}
      {!noIcon && (
        <>
          {'\u202F'}
          <FontAwesomeIcon
            icon={faUpRightFromSquare}
            className="small"
          />
        </>
      )}
    </Link>
  );
}
