import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { ArrowLeft, Ticket, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { vybzPassLink, VYBZPASS_URL } from "@/lib/externalLinks";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SocialShare from "@/components/SocialShare";
import { ContentUpload } from "@/components/ContentUpload";
import { ReviewsSection } from "@/components/ReviewsSection";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getEventById } from "@/lib/events";

export default function EventDetail() {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const { t } = useTranslation();
  const eventData = getEventById(eventId);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [eventId]);

  if (!eventData) {
    return (
      <main className="min-h-screen bg-background container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">Event not found</h1>
        <Button asChild variant="ghost">
          <Link to="/#events"><ArrowLeft className="w-4 h-4 mr-2" />Back to Events</Link>
        </Button>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/#events")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Events
        </Button>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <img
              src={eventData.image}
              alt={eventData.title}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
          
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4 break-words">{eventData.title}</h1>
              <p className="text-muted-foreground mb-4">{eventData.description}</p>
              <div className="space-y-2 text-sm">
                <p><strong>Location:</strong> {eventData.venue}</p>
                <p><strong>Date:</strong> {eventData.date}</p>
                <p><strong>Time:</strong> {eventData.time}</p>
                <p><strong>Starting from:</strong> {eventData.price}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Share this event</h3>
              <SocialShare
                title={eventData.title}
                description={eventData.description}
                imageUrl={eventData.image}
                contentType="event"
                contentId={eventData.id}
              />
            </div>

            <ContentUpload
              referenceType="event"
              referenceId={eventData.id}
              onUploadComplete={() => {
                console.log("Content uploaded!");
              }}
            />

            <Button size="lg" className="w-full h-auto min-h-11 py-3 whitespace-normal text-center" asChild>
              <a
                href={vybzPassLink("event_page", eventData.id)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Ticket className="w-5 h-5 mr-2" />
                <span>{t("events.buyOnVybzPass", "Buy tickets on VybzPass")}</span>
                <ExternalLink className="w-4 h-4 ml-2 opacity-70" />
              </a>
            </Button>
            <p className="text-xs text-muted-foreground text-center -mt-3">
              Tickets by{" "}
              <a
                href={VYBZPASS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                VybzPass
              </a>
            </p>
          </div>
        </div>

        <Tabs defaultValue="reviews" className="w-full">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="reviews">Reviews & Ratings</TabsTrigger>
            <TabsTrigger value="details">Event Details</TabsTrigger>
          </TabsList>

          <TabsContent value="reviews" className="mt-6">
            <ReviewsSection
              referenceType="event"
              referenceId={eventData.id}
            />
          </TabsContent>

          <TabsContent value="details" className="mt-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-4">About This Event</h3>
                <p className="text-muted-foreground">
                  {eventData.description}
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
