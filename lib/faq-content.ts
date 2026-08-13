// Selected high-value FAQs for the landing page (full set lives in the app).
// Also used by app/layout.tsx to emit FAQPage JSON-LD for rich results.

export type FaqItem = { q: string; a: string }
export type FaqGroup = { key: "customer" | "owner" | "guard"; label: string; items: FaqItem[] }

export const FAQ_GROUPS: FaqGroup[] = [
  {
    key: "customer",
    label: "Customer",
    items: [
      {
        q: "What is ParkVahan?",
        a: "ParkVahan (also written as Park Vahan) is a smart parking management platform that helps customers find available parking spaces, book parking, make digital payments, and enter or exit using QR code verification. ParkVahan is a product of AmbuGrid System and is not affiliated with Parivahan, the Government of India transport portal.",
      },
      {
        q: "Is my parking space guaranteed after booking?",
        a: "Yes. Once your booking is confirmed and payment is successful, your parking space is reserved for the booked duration. A specific slot is not assigned in advance and will be allocated by the parking guard upon your arrival.",
      },
      {
        q: "How do I enter and exit the parking location?",
        a: "After booking, a unique QR Code is generated. Show the QR Code to the assigned parking guard during both entry and exit for verification.",
      },
      {
        q: "Can I book parking in advance?",
        a: "Yes. You can book a parking space in advance for the same day, subject to availability. Bookings for future dates are not currently supported.",
      },
      {
        q: "Can I extend, cancel, or arrive late for my booking?",
        a: "Yes. You can extend your parking duration before your booking expires, subject to availability. You may also cancel your booking before the parking session begins; however, no refund will be provided for cancelled bookings. There is no late arrival penalty, but your booking duration will not be extended due to a delayed arrival.",
      },
      {
        q: "What payment methods are supported?",
        a: "ParkVahan supports payments through Razorpay, including UPI, Credit Cards, Debit Cards, Net Banking, and Digital Wallets (where supported).",
      },
      {
        q: "What happens if I stay longer than my booked duration?",
        a: "If your vehicle remains parked beyond the booked duration, applicable overstay charges will be calculated automatically based on the parking location's policy. The amount displayed by the system shall be considered final and must be paid before exiting the parking facility.",
      },
    ],
  },
  {
    key: "owner",
    label: "Parking Owner",
    items: [
      {
        q: "How do I register as a Parking Owner?",
        a: "You can register as a Parking Owner by creating an Owner account, completing the required KYC verification, uploading the necessary documents, and submitting your parking location for approval.",
      },
      {
        q: "How do I add a parking location?",
        a: "After your Owner account is approved, you can add your parking location by providing the required details, parking capacity, pricing, operating hours, and other relevant information through the Owner Dashboard.",
      },
      {
        q: "How are customer payments handled?",
        a: "Customer payments are collected securely through the application using supported payment methods. Booking confirmations are generated only after successful payment.",
      },
      {
        q: "Can I view reports and booking history?",
        a: "Yes. You can access booking history, parking activity, occupancy details, and business reports through the Owner Dashboard. Export options are available where supported.",
      },
      {
        q: "Can I operate multiple parking locations?",
        a: "Yes. Eligible Parking Owners can manage multiple parking locations through a single Owner account, subject to approval and platform policies.",
      },
    ],
  },
  {
    key: "guard",
    label: "Guard",
    items: [
      {
        q: "What is my role as a Parking Guard?",
        a: "As a Parking Guard, you are responsible for verifying customer bookings, assigning parking slots, managing vehicle entry and exit, and helping ensure smooth parking operations at your assigned location.",
      },
      {
        q: "What should I do when a customer arrives?",
        a: "Verify the customer's booking by scanning the QR Code. Once the booking is verified, assign an available parking slot and allow the vehicle to enter.",
      },
      {
        q: "What if the customer cannot access their QR Code?",
        a: "If the customer is unable to access the QR Code due to a technical issue or lack of internet connectivity, you can manually verify the booking details and use the authorized manual override process to allow entry or exit.",
      },
    ],
  },
]
