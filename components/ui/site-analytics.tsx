"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

// The Sketches page shows other pages of this site in iframes. Those embedded copies
// aren't visits, so only a page opened on its own is counted.
const skipEmbedded = (event: BeforeSendEvent) => (window.self === window.top ? event : null);

export function SiteAnalytics() {
  return <Analytics beforeSend={skipEmbedded} />;
}
