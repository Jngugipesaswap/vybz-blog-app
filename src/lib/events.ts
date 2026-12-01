import concertVenue from "@/assets/concert-venue.jpg";
import outdoorVenue from "@/assets/outdoor-venue.jpg";

// The listing and detail page must resolve the same event identity.
export const events = [
  {
    id: "1",
    title: "Club Noir Saturday Night",
    image: concertVenue,
    venue: "Westlands",
    date: "Dec 15, 2024",
    time: "11:00 PM",
    price: "KSH 1,500",
    category: "+18 Events",
    ticketsLeft: 5,
    featured: true,
    description: "Club Noir Saturday Night at Westlands. An evening of music and nightlife for ages 18 and over.",
  },
  {
    id: "2",
    title: "Kids Carnival & Fun Day",
    image: outdoorVenue,
    venue: "Uhuru Gardens",
    date: "Dec 20, 2024",
    time: "10:00 AM",
    price: "KSH 800",
    category: "Family Fun",
    ticketsLeft: 25,
    description: "Kids Carnival & Fun Day at Uhuru Gardens. A family day out with carnival fun for the kids.",
  },
];

export const getEventById = (id: string | undefined) => events.find((event) => event.id === id);