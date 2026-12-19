'use client';

export default function ScrollTopLink() {
  return (
    <button
      type="button"
      className="scroll-top"
      onClick={() => {
        scrollTo(0, 0);
      }}
    >
      Haut de page
    </button>
  );
}
