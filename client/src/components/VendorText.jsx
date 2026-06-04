import { useState } from 'react';
import CephlaModal from './CephlaModal';

const CEPHLA_PATTERN = /(Cephla(?:\s+Inc)?)/;

export default function VendorText({ vendor, className = '' }) {
  const [modalOpen, setModalOpen] = useState(false);

  if (!CEPHLA_PATTERN.test(vendor)) {
    return <span className={className}>{vendor}</span>;
  }

  const parts = vendor.split(CEPHLA_PATTERN);

  return (
    <>
      <span className={className}>
        {parts.map((part, i) =>
          CEPHLA_PATTERN.test(part) ? (
            <button
              key={`cephla-${i}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setModalOpen(true);
              }}
              className="cursor-pointer border-none bg-transparent p-0 font-inherit text-inherit underline decoration-teal/40 decoration-dotted underline-offset-[3px] transition-colors hover:text-teal hover:decoration-solid hover:decoration-teal"
              title="Click to preview cephla.com"
            >
              {part}
            </button>
          ) : (
            <span key={`text-${i}`}>{part}</span>
          )
        )}
      </span>
      <CephlaModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
