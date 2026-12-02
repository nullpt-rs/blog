import { useEffect } from "react";

// An easter egg for the AMC post. The JSON samples are highlighted at build
// time, so after the page loads this walks their text and swaps the sample
// showtime for the reader's current time in UTC. Renders nothing; without
// JavaScript the samples stay as written.

const SAMPLE_TIME = "2026-08-14T22:00:00Z";

export default function AmcShowtimeEasterEgg() {
  useEffect(() => {
    const now = `${new Date().toISOString().slice(0, 19)}Z`;

    for (const pre of document.querySelectorAll("main pre")) {
      const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.nodeValue ?? "";
        if (text.includes(SAMPLE_TIME)) {
          node.nodeValue = text.replaceAll(SAMPLE_TIME, now);
        }
      }
    }
  }, []);

  return null;
}
