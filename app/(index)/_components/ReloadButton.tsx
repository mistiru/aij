'use client';

import { faRotate } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

export default function ReloadButton() {
  return (
    <button
      type="button"
      className="btn btn-link fs-5 text-muted border-0 p-0 align-middle"
      aria-label="Recharger"
      onClick={() => {
        location.reload();
      }}
    >
      <FontAwesomeIcon icon={faRotate} />
    </button>
  );
}
