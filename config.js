/* Everything a new couple needs to change lives here.
   Choose a version with ?invite=dinner or ?invite=ceremony (default). */
const INVITES = {
  ceremony: {
    lead: ["TOGETHER WITH OUR FAMILIES,", "WE INVITE YOU TO OUR WEDDING"],
    start: "2027-12-18T15:00:00+00:00",
    time: "3:00 PM, SATURDAY",
    day: 18, month: 12, year: 2027,
    venue: "ROSEFIELD HALL",
    address: "12 Example Lane, Sample Town",
    timelineTitle: "CEREMONY & RECEPTION",
    timeline: [["14:30", "Guests arrive"], ["15:00", "Ceremony", "rings"], ["17:00", "Dinner", "dinner"], ["20:00", "First dance"]]
  },
  dinner: {
    lead: ["TOGETHER WITH OUR FAMILIES,", "WE INVITE YOU TO OUR WELCOME DINNER"],
    start: "2027-12-17T18:30:00+00:00",
    time: "6:30 PM, FRIDAY",
    day: 17, month: 12, year: 2027,
    venue: "THE GARDEN ROOM",
    address: "8 Sample Street, Sample Town",
    timelineTitle: "WELCOME DINNER",
    timeline: [["18:30", "Drinks"], ["19:00", "Dinner", "dinner"]]
  }
};

/* Optional: URL that accepts a POST with name, msg, come, guest, invite
   (a Google Apps Script web app works). Empty = demo mode, nothing is sent. */
const RSVP_URL = "";
