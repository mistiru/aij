import { faUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Link from 'next/link';

export default function ExternalLink({ href, noIcon = false, children }) {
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
