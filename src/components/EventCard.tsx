import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Calendar, MapPin, Clock, Ticket, Heart, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SocialShare from "@/components/SocialShare";
import { vybzPassLink } from "@/lib/externalLinks";

interface EventCardProps {
  id: string;
  title: string;
  image: string;
  venue: string;
  date: string;
  time: string;
  price: string;
  category: string;
  ticketsLeft?: number;
  featured?: boolean;
}

const EventCard = ({
  id,
  title,
  image,
  venue,
  date,
  time,
  price,
  category,
  ticketsLeft,
  featured = false
}: EventCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Card
      className="group cursor-pointer hover-lift overflow-hidden bg-card shadow-none border-0 transition-all"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a, button")) return;
        navigate(`/event/${id}`);
      }}
    >
      <CardHeader className="p-0 relative">
        <div className="relative h-48 overflow-hidden">
          <Link to={`/event/${id}`} aria-label={`View ${title}`}>
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          </Link>
          {featured && (
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-bold uppercase">
              Featured
            </Badge>
          )}
          {ticketsLeft && ticketsLeft < 10 && (
            <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground font-bold uppercase">
              Only {ticketsLeft} left!
            </Badge>
          )}
          <div className="absolute top-3 right-3 flex gap-2">
            <Button
              size="icon"
              variant="secondary"
              className={`w-9 h-9 rounded-full transition-all ${
                isLiked ? 'bg-primary text-primary-foreground' : 'bg-card/80 backdrop-blur-sm border border-primary/40'
              }`}
              aria-label={isLiked ? `Unlike ${title}` : `Like ${title}`}
              aria-pressed={isLiked}
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 bg-card/40">
        <div className="flex items-center justify-between mb-2">
          <Badge className="text-xs bg-background border-2 border-primary text-primary px-3 py-1 font-bold uppercase tracking-wider">
            {category}
          </Badge>
        </div>
        
        <h3 className="text-lg font-black mb-3 group-hover:text-primary transition-colors uppercase tracking-tight">
          <Link to={`/event/${id}`}>{title}</Link>
        </h3>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 mr-2 text-primary" />
            <span>{date}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-2 text-primary" />
            <span>{time}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            <span>{venue}</span>
          </div>
        </div>

        <SocialShare 
          title={title}
          description={`${category} event at ${venue} on ${date}`}
          imageUrl={image}
          url={`${window.location.origin}/event/${id}`}
          contentType="event"
          contentId={id}
        />
      </CardContent>

      <CardFooter className="p-4 pt-0 flex flex-wrap items-center justify-between gap-3 bg-card/40">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground uppercase tracking-wide">Starting from</span>
          <span className="text-xl font-black text-primary whitespace-nowrap">{price}</span>
        </div>
        <Button
          asChild
          className="bg-primary hover:bg-primary/80 text-primary-foreground font-black uppercase tracking-wide text-xs h-auto min-h-11 px-3 py-2 whitespace-normal text-center max-w-full"
        >
          <a
            href={vybzPassLink("event_card", id)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <Ticket className="w-3.5 h-3.5 mr-1.5" />
            <span>{t("events.buyOnVybzPass", "Buy tickets on VybzPass")}</span>
            <ExternalLink className="w-3 h-3 ml-1.5 opacity-70" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EventCard;