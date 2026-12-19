'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRotate } from '@fortawesome/free-solid-svg-icons';

export default function ReloadButton() {
  return (
    <button
      type="button"
      className="btn btn-link p-0 border-0 fs-5 align-middle text-muted"
      aria-label="Recharger"
      onClick={() => {
        location.reload();
      }}
    ><FontAwesomeIcon icon={faRotate} /></button>
  );
}
