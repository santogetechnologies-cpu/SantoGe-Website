/**
 * Where "Book a call" goes. Set NEXT_PUBLIC_CALENDLY_URL to a real scheduling page to use it;
 * without one the buttons open WhatsApp with the request already written.
 */
export const CALENDAR_URL = process.env.NEXT_PUBLIC_CALENDLY_URL || ""

export const BOOKING_URL =
  CALENDAR_URL || `https://wa.me/917708807942?text=${encodeURIComponent("Hi SantoGe team, I'd like to book a call about a project.")}`
