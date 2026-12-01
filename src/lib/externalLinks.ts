/**
 * External destinations shared across the app.
 * VybzPass handles ticketing; Jaronaro Digital Solutions powers the platform.
 */
import { buildUTMUrl } from "@/lib/utm";

export const VYBZPASS_URL = "https://vybzpass.jaronarosolutions.com";
export const JARONARO_URL = "https://jaronarosolutions.com";

export type VybzPassPlacement =
  | "event_card"
  | "event_page"
  | "header_menu"
  | "footer";

/**
 * VybzPass link tagged with UTM params so ticket sales can be traced back to
 * the spot on the site they were clicked from.
 */
export const vybzPassLink = (placement: VybzPassPlacement, content?: string) =>
  buildUTMUrl(VYBZPASS_URL, {
    source: "vybz_circle",
    medium: "ticket_link",
    campaign: "vybzpass_tickets",
    content: content ? `${placement}_${content}` : placement,
  });
