import { useState } from 'react';
import { TriangleAlert, X } from 'lucide-react';

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="relative bg-[#c8102e] px-10 py-2.5 text-center text-sm text-white">
      <TriangleAlert className="mr-1.5 inline h-4 w-4 -translate-y-px" />
      <strong>Let op:</strong> omniptv-tv.com is de enige officiële website van Omni IPTV. Domeinen die erop lijken zijn
      <strong> niet</strong> van ons en kunnen nepsites zijn.
      <button onClick={() => setOpen(false)} aria-label="Sluiten" className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer">
        <X className="h-5 w-5" />
      </button>
    </div>
  );
}
