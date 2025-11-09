export type EventItem = {
  title: string;
  image: string; // public image path under /public/images
  slug: string;
  location: string;
  date: string; // ISO date or human-readable date is fine for display
  time?: string; // optional time window
};

// Curated list of well-known or upcoming developer events.
// Image paths reference files in /public/images so they work with next/image directly.
export const events: EventItem[] = [
  {
    title: "AWS re:Invent",
    image: "/images/event1.png",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV (In-person)",
    date: "2025-12-01",
    time: "09:00–18:00 PT",
  },
  {
    title: "FOSDEM",
    image: "/images/event2.png",
    slug: "fosdem-2026",
    location: "Brussels, Belgium (In-person)",
    date: "2026-02-01",
    time: "10:00–18:00 CET",
  },
  {
    title: "React Summit",
    image: "/images/event3.png",
    slug: "react-summit-2026",
    location: "Amsterdam, NL (Hybrid)",
    date: "2026-06-12",
    time: "09:00–17:00 CEST",
  },
  {
    title: "KubeCon + CloudNativeCon Europe",
    image: "/images/event4.png",
    slug: "kubecon-eu-2026",
    location: "London, UK (In-person)",
    date: "2026-03-30",
    time: "09:00–18:00 BST",
  },
  {
    title: "Open Source Summit North America",
    image: "/images/event5.png",
    slug: "oss-summit-na-2026",
    location: "Seattle, WA (Hybrid)",
    date: "2026-04-28",
    time: "09:00–18:00 PT",
  },
  {
    title: "JSConf Budapest",
    image: "/images/event6.png",
    slug: "jsconf-budapest-2026",
    location: "Budapest, Hungary (In-person)",
    date: "2026-05-21",
    time: "09:00–18:00 CEST",
  },
  {
    title: "HackZurich",
    image: "/images/event-full.png",
    slug: "hackzurich-2026",
    location: "Zurich, Switzerland (In-person)",
    date: "2026-09-18",
    time: "48-hour hackathon",
  },
  {
    title: "PyCon US",
    image: "/images/event2.png",
    slug: "pycon-us-2026",
    location: "Pittsburgh, PA (In-person)",
    date: "2026-05-01",
    time: "09:00–18:00 ET",
  },
];

export default events;
