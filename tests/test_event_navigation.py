"""Run with: python3 -m unittest discover -s tests -p 'test_event_navigation.py'."""
import os
import unittest
from urllib.parse import parse_qs, urlparse

from playwright.sync_api import sync_playwright


class EventNavigationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(headless=True)
        cls.origin = os.environ.get("EVENT_TEST_ORIGIN", "http://localhost:8080")

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()

    def check_ticket(self, link, event_id, placement):
        url = urlparse(link.get_attribute("href"))
        self.assertEqual(f"{url.scheme}://{url.netloc}", "https://vybzpass.jaronarosolutions.com")
        params = parse_qs(url.query)
        self.assertEqual(params["utm_content"], [f"{placement}_{event_id}"])
        self.assertEqual(params["utm_source"], ["vybz_circle"])

    def test_each_card_opens_its_own_detail_and_ticket_destination(self):
        for viewport in [{"width": 1440, "height": 1000}, {"width": 390, "height": 844}]:
            for event_id, title in [("1", "Club Noir Saturday Night"), ("2", "Kids Carnival & Fun Day")]:
                with self.subTest(viewport=viewport, event_id=event_id):
                    context = self.browser.new_context(viewport=viewport)
                    page = context.new_page()
                    page.goto(self.origin)
                    heading = page.get_by_role("heading", name=title, exact=True)
                    card = heading.locator('xpath=ancestor::div[contains(@class,"group")][1]')
                    ticket = card.get_by_role("link", name="Buy tickets on VybzPass")
                    self.check_ticket(ticket, event_id, "event_card")
                    with page.expect_popup() as popup:
                        ticket.click()
                    self.assertEqual(urlparse(popup.value.url).netloc, "vybzpass.jaronarosolutions.com")
                    popup.value.close()
                    self.assertEqual(page.url.rstrip("/"), self.origin)
                    heading.get_by_role("link", name=title, exact=True).click()
                    page.wait_for_url(f"**/event/{event_id}")
                    self.assertEqual(page.locator("h1").inner_text(), title)
                    self.assertEqual(page.evaluate("window.scrollY"), 0)
                    page.reload()
                    self.assertEqual(page.locator("h1").inner_text(), title)
                    ticket = page.get_by_role("link", name="Buy tickets on VybzPass")
                    self.check_ticket(ticket, event_id, "event_page")
                    with page.expect_popup() as popup:
                        ticket.click()
                    self.assertEqual(urlparse(popup.value.url).netloc, "vybzpass.jaronarosolutions.com")
                    popup.value.close()
                    page.get_by_role("button", name="Back to Events").click()
                    page.wait_for_url("**/#events")
                    self.assertTrue(page.get_by_role("heading", name=title, exact=True).is_visible())
                    context.close()

    def test_unknown_event_does_not_show_another_events_ticket(self):
        page = self.browser.new_page()
        page.goto(f"{self.origin}/event/unknown")
        self.assertEqual(page.locator("h1").inner_text(), "Event not found")
        self.assertEqual(page.get_by_role("link", name="Buy tickets on VybzPass").count(), 0)
        page.get_by_role("link", name="Back to Events").click()
        page.wait_for_url("**/#events")
        page.close()


if __name__ == "__main__":
    unittest.main()