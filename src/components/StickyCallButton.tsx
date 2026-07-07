import { site } from "@/config/site";

// Fixed call bar shown on mobile only for one-tap conversion.
export default function StickyCallButton() {
  return (
    <a
      href={site.phoneHref}
      className="fixed inset-x-0 bottom-0 z-50 block bg-brand py-3 text-center text-base font-bold text-white shadow-[0_-2px_10px_rgba(0,0,0,0.15)] lg:hidden"
      aria-label={`Call ${site.businessName}`}
    >
      Tap to Call {site.phone}
    </a>
  );
}
