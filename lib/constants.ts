export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
   {
    image: "/images/event4.png",
    title: "React Summit 2026",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "June 12–14, 2026",
    time: "9:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "JSConf Global",
    slug: "jsconf-global",
    location: "Berlin, Germany",
    date: "April 5–7, 2026",
    time: "10:00 AM",
  },
  {
    image: "/images/event1.png",
    title: "Global Hackathon Week",
    slug: "global-hackathon-week",
    location: "Online",
    date: "March 18–24, 2026",
    time: "All Day",
  },
  {
    image: "/images/event5.png",
    title: "Next.js Conf",
    slug: "nextjs-conf",
    location: "San Francisco, USA",
    date: "October 21, 2026",
    time: "8:00 AM",
  },
   {
    image: "/images/event3.png",
    title: "Google I/O Extended",
    slug: "google-io-extended",
    location: "Lagos, Nigeria",
    date: "May 20, 2026",
    time: "11:00 AM",
  },
  {
    image: "/images/event6.png",
    title: "DevFest Africa",
    slug: "devfest-africa",
    location: "Nairobi, Kenya",
    date: "November 8–9, 2026",
    time: "9:30 AM",
  },
];
