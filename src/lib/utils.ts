export const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const DAY_NAMES_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const ampm = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${ampm}`;
}

export function isMarketOpenToday(
  hours: { dayOfWeek: number; openTime: string; closeTime: string }[]
): { isOpen: boolean; todayHours?: { openTime: string; closeTime: string } } {
  const today = new Date().getDay();
  const todayHours = hours.find((h) => h.dayOfWeek === today);
  if (!todayHours) return { isOpen: false };

  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

  return {
    isOpen: currentTime >= todayHours.openTime && currentTime <= todayHours.closeTime,
    todayHours,
  };
}

export function getNextMarketDay(
  hours: { dayOfWeek: number; openTime: string; closeTime: string }[]
): { dayOfWeek: number; openTime: string; closeTime: string } | null {
  if (hours.length === 0) return null;
  const today = new Date().getDay();

  // Sort by distance from today
  const sorted = [...hours].sort((a, b) => {
    const distA = (a.dayOfWeek - today + 7) % 7 || 7;
    const distB = (b.dayOfWeek - today + 7) % 7 || 7;
    return distA - distB;
  });

  // Check if market is still open today
  const todayEntry = hours.find((h) => h.dayOfWeek === today);
  if (todayEntry) {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;
    if (currentTime <= todayEntry.closeTime) return todayEntry;
  }

  return sorted[0];
}

export function getAverageRating(reviews: { rating: number }[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
