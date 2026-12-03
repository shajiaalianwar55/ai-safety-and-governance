export const defaults = { price: 750, open: true, games: ["UNO", "Monopoly", "Monopoly Deal", "Ludo", "Jenga"] };
export const statuses = ["New", "Contacted", "Waitlisted", "Confirmed", "Declined"];
export const priceChoices = ["Yes, if available", "Maybe", "No", "Just exploring"];
export const venues = ["Arranged", "Still planning"];
export function campusToday() {
  return new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10);
}
