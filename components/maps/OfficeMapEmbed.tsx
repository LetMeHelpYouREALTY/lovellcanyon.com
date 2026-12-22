import { Building2, Calendar, Star } from "lucide-react";
import {
  LOVELL_CANYON_PHONE_DISPLAY,
  LOVELL_CANYON_PHONE_TEL,
} from "@/lib/lovell-canyon-contact";
import { getGbpProfileUrl, getGbpReviewsUrl } from "@/lib/lovell-canyon-office";

const BOOK_A_CALL_URL =
  "https://calendly.com/drjanduffy/appointment?utm_source=lovellcanyon-com&utm_medium=website&utm_campaign=book-a-call";

type OfficeMapEmbedProps = {
  showTitle?: boolean;
};

export default function OfficeMapEmbed({ showTitle = true }: OfficeMapEmbedProps) {
  const gbpProfileUrl = getGbpProfileUrl();
  const gbpReviewsUrl = getGbpReviewsUrl();

  return (
    <section
      className="py-12 md:py-16 bg-white border-y border-slate-200"
      aria-labelledby="office-map-heading"
    >
      <div className="container mx-auto px-4">
        {showTitle && (
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h2
              id="office-map-heading"
              className="text-2xl md:text-3xl font-bold text-slate-900 mb-3"
            >
              Brokerage
            </h2>
            <p className="text-slate-600">
              Dr. Jan Duffy, Land Specialist — Berkshire Hathaway HomeServices Nevada Properties
            </p>
            <p className="text-slate-600">License S.0197614.LLC</p>
            <p className="mt-2 text-sm text-slate-500">
              Lovell Canyon land parcels are in Clark County NV 89124.
            </p>
          </div>
        )}

        <div className="max-w-5xl mx-auto mt-6 flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
          <a
            href={LOVELL_CANYON_PHONE_TEL}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            Call {LOVELL_CANYON_PHONE_DISPLAY}
          </a>
          <a
            href={BOOK_A_CALL_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
          >
            <Calendar className="h-4 w-4" aria-hidden />
            Book a call
          </a>
          {gbpProfileUrl && (
            <a
              href={gbpProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <Building2 className="h-4 w-4" aria-hidden />
              Google Business Profile
            </a>
          )}
          {gbpReviewsUrl && (
            <a
              href={gbpReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <Star className="h-4 w-4" aria-hidden />
              View Google Reviews
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
