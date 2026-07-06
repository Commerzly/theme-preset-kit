import React, { useRef } from 'react';

// =============================================================================
// MOCK PRINT INVOICE FOR THEME PREVIEW
// =============================================================================
// Kit-local stand-in for app 03's `@/components/invoice/print-invoice`.
// Same exported API (`PrintInvoice` with { order, shopConfig }) — the real
// component wins at integration time.

interface PrintInvoiceProps {
  order: any;
  shopConfig: any;
}

export const PrintInvoice = ({ order, shopConfig }: PrintInvoiceProps) => {
  const printRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={printRef} style={{ display: 'none' }} aria-hidden="true">
      <div className="print-invoice">
        <h1>{shopConfig?.shopName || 'Shop'} — Invoice</h1>
        <p>Order #{order?.orderNumber || order?.id || 'N/A'}</p>
      </div>
    </div>
  );
};

export default PrintInvoice;
