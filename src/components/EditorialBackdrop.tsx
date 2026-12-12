import React from 'react';

export const EditorialBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background: `
          radial-gradient(ellipse 650px 460px at 90% 4%, rgba(230, 194, 122, 0.16), transparent 70%),
          radial-gradient(ellipse 560px 420px at 6% 24%, rgba(37, 65, 178, 0.07), transparent 70%),
          radial-gradient(ellipse 520px 380px at 88% 86%, rgba(201, 154, 73, 0.1), transparent 70%)
        `,
      }}
    >
      <div className="editorial-grid absolute inset-0 opacity-70" />
    </div>
  );
};
