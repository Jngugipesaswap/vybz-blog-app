import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import EventCard from "./EventCard";
import CategoryFilter from "./CategoryFilter";
import { ArrowRight, TrendingUp } from "lucide-react";
import { events as trendingEvents } from "@/lib/events";
import { useEffect, useState } from "react";

const TrendingEvents = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    if (window.location.hash === "#events") {
      document.getElementById("events")?.scrollIntoView();
    }
  }, []);

  return (
    <section id="events" className="py-16 bg-background scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-background border-2 border-primary text-primary px-6 py-3 text-sm font-bold uppercase tracking-widest">
            Trending Now
          </Badge>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 uppercase tracking-tight text-foreground">
            Hot Events
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto uppercase tracking-wide">
            Don't miss out on the most popular events happening in Nairobi
          </p>
        </div>

        <CategoryFilter onCategoryChange={setActiveCategory} activeCategory={activeCategory} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {trendingEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" className="bg-primary hover:bg-primary/80 text-primary-foreground text-lg px-12 py-6 font-black uppercase tracking-wider">
            View All Events
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TrendingEvents;
