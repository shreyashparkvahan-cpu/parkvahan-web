// Static legal documents rendered at /privacy and /terms.
// Content mirrors the in-app legal copy (source: app repo legalContent.js).
// Each section is a list of blocks:
//   { type: 'p', text }    -> a paragraph
//   { type: 'ul', items }  -> a bullet list

export type LegalBlock = { type: 'p'; text: string } | { type: 'ul'; items: string[] }
export type LegalSection = { heading: string; blocks: LegalBlock[] }
export type LegalDoc = { title: string; effectiveDate: string; intro: string; sections: LegalSection[] }

export const LEGAL_DOCS: Record<"privacy" | "terms", LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    effectiveDate: '15 July 2026',
    intro:
      'At ParkVahan, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, share, and protect your information when you use the ParkVahan application and related services. By using the application, you agree to this Privacy Policy.',
    sections: [
      {
        heading: '1. Information We Collect',
        blocks: [
          { type: 'p', text: 'We may collect the following information to provide our services:' },
          {
            type: 'ul',
            items: [
              'Personal Information: Name, mobile number, email address (if provided), and profile photo (optional).',
              'Vehicle Information: Vehicle registration number, vehicle type, and other related details.',
              'Booking Information: Booking history, parking location, entry and exit time, parking duration, payment status, and QR Code details.',
              'Location Information: GPS or approximate location (with your permission) to help you discover nearby parking.',
              'Device Information: Device model, operating system, app version, IP address, device identifiers, and diagnostic information.',
            ],
          },
        ],
      },
      {
        heading: '2. How We Use Your Information',
        blocks: [
          { type: 'p', text: 'Your information is used to:' },
          {
            type: 'ul',
            items: [
              'Create and manage your account.',
              'Verify your identity using OTP.',
              'Process bookings, payments, and QR verification.',
              'Calculate parking and overstay charges.',
              'Send notifications and provide customer support.',
              'Improve our services, prevent fraud, and comply with legal obligations.',
            ],
          },
        ],
      },
      {
        heading: '3. Information Sharing',
        blocks: [
          {
            type: 'p',
            text: 'We may share limited information with Parking Owners, authorized Guards, payment gateway providers, vehicle verification providers, SMS/OTP services, cloud infrastructure providers, and government authorities where required by law.',
          },
          { type: 'p', text: 'ParkVahan does not sell or rent your personal information.' },
        ],
      },
      {
        heading: '4. Third-Party Services',
        blocks: [
          {
            type: 'p',
            text: 'ParkVahan uses trusted third-party services for payments, maps, notifications, cloud hosting, authentication, and vehicle verification. These providers operate under their own privacy policies, and ParkVahan is not responsible for their services or privacy practices.',
          },
        ],
      },
      {
        heading: '5. Data Security',
        blocks: [
          {
            type: 'p',
            text: 'We use industry-standard security measures, including secure authentication, encrypted communication, role-based access controls, and secure cloud infrastructure to protect your information. However, no online system can guarantee absolute security.',
          },
        ],
      },
      {
        heading: '6. Data Retention',
        blocks: [
          {
            type: 'p',
            text: 'Your information is retained only for as long as necessary to provide services, maintain booking and payment records, resolve disputes, prevent fraud, and comply with legal requirements. Information may be securely deleted or anonymized when no longer required.',
          },
        ],
      },
      {
        heading: '7. Your Rights',
        blocks: [
          {
            type: 'p',
            text: 'You may update your profile, manage your vehicles, view your booking history, or request account deletion through ParkVahan Support, subject to applicable legal and operational requirements.',
          },
        ],
      },
      {
        heading: '8. Analytics',
        blocks: [
          {
            type: 'p',
            text: 'ParkVahan may use anonymized and aggregated usage data for analytics, service improvements, operational optimization, and other lawful business purposes.',
          },
        ],
      },
      {
        heading: '9. Device Permissions',
        blocks: [
          {
            type: 'p',
            text: 'The application may request permissions such as Location, Camera, Notifications, and Storage only to provide app features and improve your experience.',
          },
        ],
      },
      {
        heading: '10. Changes to this Privacy Policy',
        blocks: [
          {
            type: 'p',
            text: 'ParkVahan may update this Privacy Policy from time to time. Continued use of the application after any update constitutes acceptance of the revised policy.',
          },
        ],
      },
      {
        heading: '11. Contact Us',
        blocks: [
          {
            type: 'p',
            text: 'For any questions or concerns regarding this Privacy Policy, please contact ParkVahan Support through the application or email us at support@parkvahan.com.',
          },
        ],
      },
    ],
  },

  terms: {
    title: 'Terms & Conditions',
    effectiveDate: '15 July 2026',
    intro:
      'Welcome to ParkVahan. These Terms and Conditions ("Terms") govern your access to and use of the ParkVahan mobile application and related services. By registering, accessing, or using ParkVahan, you agree to comply with these Terms. If you do not agree, please do not use the application.',
    sections: [
      {
        heading: '1. Definitions',
        blocks: [
          {
            type: 'ul',
            items: [
              'ParkVahan refers to the technology platform that facilitates parking bookings and management.',
              'Customer refers to a user who books a parking space through the application.',
              'Parking Owner refers to an individual or organization that manages one or more parking locations on ParkVahan.',
              'Guard refers to an authorized person assigned by the Parking Owner to manage vehicle entry and exit.',
              'Booking refers to a confirmed parking reservation made through the application.',
            ],
          },
        ],
      },
      {
        heading: '2. User Eligibility',
        blocks: [
          { type: 'p', text: 'To use ParkVahan, you must:' },
          {
            type: 'ul',
            items: [
              'Be legally eligible to enter into a binding agreement.',
              'Provide accurate and up-to-date information during registration.',
              'Verify your mobile number using OTP.',
              'Use only vehicles that you own or are authorized to use.',
            ],
          },
          {
            type: 'p',
            text: 'ParkVahan reserves the right to suspend or terminate accounts containing false, misleading, or fraudulent information.',
          },
        ],
      },
      {
        heading: '3. User Account',
        blocks: [
          { type: 'p', text: 'You are responsible for:' },
          {
            type: 'ul',
            items: [
              'Maintaining the confidentiality of your account.',
              'Securing access to your registered mobile number.',
              'Keeping your profile and vehicle details updated.',
              'All activities carried out using your account.',
            ],
          },
          { type: 'p', text: 'Users must not share their accounts or allow unauthorized access.' },
        ],
      },
      {
        heading: '4. Booking Policy',
        blocks: [
          {
            type: 'ul',
            items: [
              'Parking bookings are subject to slot availability.',
              'Same-day advance booking is supported, subject to availability.',
              'A booking is confirmed only after successful payment.',
              'The application displays available parking capacity but does not assign a specific parking slot.',
              'Parking guards will allocate an available slot upon arrival.',
              'Bookings are valid only for the registered vehicle and are non-transferable.',
            ],
          },
        ],
      },
      {
        heading: '5. Entry and Exit',
        blocks: [
          {
            type: 'p',
            text: 'Customers must present and scan the booking QR Code at both entry and exit of the parking location. Entry and exit are permitted only after successful QR verification or authorized manual verification by the assigned guard in exceptional cases. If the QR Code cannot be accessed due to technical issues, the assigned guard may manually verify the booking before allowing entry or exit. ParkVahan reserves the right to deny entry or exit if the booking cannot be verified.',
          },
        ],
      },
      {
        heading: '6. Booking Extension',
        blocks: [
          {
            type: 'p',
            text: "Customers may extend their parking duration before the booked time expires, subject to availability and the parking location's policy. Additional parking charges will apply for the extended duration.",
          },
        ],
      },
      {
        heading: '7. Late Arrival',
        blocks: [
          {
            type: 'p',
            text: 'Customers may arrive at any time during their booked parking duration. Late arrival does not extend the booked parking period or reduce applicable parking charges.',
          },
        ],
      },
      {
        heading: '8. Overstay Policy',
        blocks: [
          { type: 'p', text: 'If a vehicle remains parked beyond the booked duration:' },
          {
            type: 'ul',
            items: [
              "Applicable overstay charges will be calculated automatically according to the parking location's policy.",
              'All outstanding parking charges and penalties must be paid before the vehicle exits the parking premises.',
              'Repeated overstays or misuse of the service may result in suspension of booking privileges.',
            ],
          },
        ],
      },
      {
        heading: '9. Cancellation Policy',
        blocks: [
          { type: 'p', text: 'Customers may cancel a booking before the parking session begins. However:' },
          {
            type: 'ul',
            items: [
              'No refund will be provided for cancelled bookings.',
              'Convenience fees, taxes, or payment processing charges, if any, are non-refundable.',
            ],
          },
        ],
      },
      {
        heading: '10. Payments',
        blocks: [
          {
            type: 'ul',
            items: [
              'All payments are processed through authorized third-party payment gateways.',
              'A booking is confirmed only after successful payment.',
              'If payment fails, the booking will not be created.',
              "If payment is deducted but the booking is not confirmed, any refund or reversal shall be subject to the payment gateway and banking partner's processing timelines.",
            ],
          },
          {
            type: 'p',
            text: "For Parking Owners, the total parking collections for a given day shall be settled according to ParkVahan's settlement process. Unless otherwise agreed, the previous day's collection will be settled on the following business day after applicable verification and adjustments.",
          },
        ],
      },
      {
        heading: '11. Customer Responsibilities',
        blocks: [
          { type: 'p', text: 'Customers agree to:' },
          {
            type: 'ul',
            items: [
              'Park only in the slot assigned by the parking guard.',
              'Follow all parking instructions and safety guidelines.',
              'Keep their vehicle locked and secure.',
              'Ensure the registered vehicle matches the booking details.',
              'Comply with all applicable traffic and parking laws.',
              'Use only the designated parking space assigned by the parking guard.',
              'Use the parking premises only for parking their registered vehicle.',
              'Follow all entry and exit verification procedures, including mandatory QR Code scanning.',
            ],
          },
          { type: 'p', text: 'Customers must not:' },
          {
            type: 'ul',
            items: [
              "Use another person's booking or QR Code.",
              'Attempt fraudulent bookings or payments.',
              'Damage parking property or equipment.',
              'Misuse the application or interfere with its operation.',
              'Use or access any area of the property other than the designated parking space without authorization.',
            ],
          },
        ],
      },
      {
        heading: '12. Parking Owner Responsibilities',
        blocks: [
          { type: 'p', text: 'Parking Owners are responsible for:' },
          {
            type: 'ul',
            items: [
              'Providing accurate parking information.',
              'Maintaining the parking premises.',
              'Ensuring safe and orderly parking operations.',
              'Assigning authorized guards.',
              'Keeping parking capacity information reasonably accurate.',
              'Ensuring CCTV cameras covering the parking area remain operational 24 hours a day, 7 days a week.',
              'Ensuring at least one authorized parking guard is present at the parking location during its operating hours to manage vehicle entry, exit, and parking operations.',
            ],
          },
          {
            type: 'p',
            text: 'Parking Owners operate independently and are solely responsible for the condition, maintenance, security, surveillance, and day-to-day operation of their parking facilities. ParkVahan acts only as a technology platform and shall not be responsible for the operational management of any parking location.',
          },
        ],
      },
      {
        heading: '13. Guard Responsibilities',
        blocks: [
          { type: 'p', text: 'Authorized guards shall:' },
          {
            type: 'ul',
            items: [
              'Verify customer bookings.',
              'Scan QR Codes or perform manual verification when necessary.',
              'Allocate parking slots.',
              'Record vehicle entry and exit.',
              'Report suspicious or unauthorized activities.',
            ],
          },
        ],
      },
      {
        heading: '14. Vehicle Safety',
        blocks: [
          { type: 'p', text: 'Customers are advised to:' },
          {
            type: 'ul',
            items: [
              'Lock their vehicles.',
              'Remove valuable belongings.',
              'Ensure the vehicle is parked safely.',
            ],
          },
          {
            type: 'p',
            text: 'Customers are permitted to use only the designated parking space assigned for their booking. Access to or use of any other part of the property is not permitted unless expressly authorized by the Parking Owner.',
          },
          {
            type: 'p',
            text: 'While Parking Owners are responsible for maintaining appropriate security measures, including CCTV surveillance, ParkVahan shall not be responsible for any loss, theft, damage to vehicles, damage to personal belongings, or any other loss occurring within the parking premises. Such matters shall remain subject to applicable law and the responsibility of the respective Parking Owner, where applicable.',
          },
        ],
      },
      {
        heading: '15. Prohibited Activities',
        blocks: [
          { type: 'p', text: 'Users shall not:' },
          {
            type: 'ul',
            items: [
              'Share OTPs or account credentials.',
              'Provide false identity or vehicle information.',
              'Attempt unauthorized access to the platform.',
              'Manipulate bookings or payments.',
              'Use the platform for unlawful purposes.',
              'Abuse or threaten parking staff.',
            ],
          },
          {
            type: 'p',
            text: 'Violation may result in immediate suspension or permanent termination of the account.',
          },
        ],
      },
      {
        heading: '16. Suspension, Indemnity and Force Majeure',
        blocks: [
          {
            type: 'p',
            text: 'ParkVahan reserves the right to suspend or terminate any account without prior notice if it is involved in fraudulent activity, repeated policy violations, misuse of QR verification, abuse of platform features, or any activity that affects platform security or operations.',
          },
          {
            type: 'p',
            text: 'Users agree to indemnify and hold harmless ParkVahan, its directors, employees, partners, affiliates, and service providers from any claims, damages, losses, liabilities, costs, or expenses arising from misuse of the platform, violation of these Terms, or unlawful activities.',
          },
          {
            type: 'p',
            text: 'ParkVahan shall not be liable for any failure or delay in providing services due to events beyond its reasonable control, including natural disasters, government actions, strikes, internet outages, power failures, pandemics, or other force majeure events.',
          },
        ],
      },
      {
        heading: '17. Third-Party Services',
        blocks: [
          {
            type: 'p',
            text: 'ParkVahan integrates with third-party services to provide essential platform features, including payment gateways, mapping and location services, notification and SMS/OTP providers, cloud infrastructure and data storage services, authentication services, and vehicle verification services where applicable. These third-party providers operate independently, and ParkVahan shall not be responsible for any interruptions, delays, inaccuracies, unavailability, or failures arising from their services.',
          },
        ],
      },
      {
        heading: '18. Limitation of Liability',
        blocks: [
          {
            type: 'p',
            text: 'ParkVahan is a technology platform that facilitates parking management between Customers and Parking Owners. To the maximum extent permitted by law, ParkVahan shall not be liable for:',
          },
          {
            type: 'ul',
            items: [
              'Vehicle theft or damage.',
              'Loss of personal belongings.',
              'Delays caused by traffic or unforeseen events.',
              'Service interruptions due to technical failures.',
              'Acts or omissions of independent Parking Owners or their staff.',
            ],
          },
          {
            type: 'p',
            text: "In no event shall ParkVahan's total liability exceed the amount paid by the user for the booking giving rise to the claim.",
          },
        ],
      },
      {
        heading: '19. Privacy',
        blocks: [
          {
            type: 'p',
            text: 'Your use of ParkVahan is also governed by the ParkVahan Privacy Policy. By using the application, you consent to the collection, use, and processing of your information as described in the Privacy Policy.',
          },
          {
            type: 'p',
            text: 'ParkVahan may use anonymized and aggregated usage data for analytics, operational improvements, research, and other lawful business purposes.',
          },
        ],
      },
      {
        heading: '20. Changes to These Terms',
        blocks: [
          {
            type: 'p',
            text: 'ParkVahan reserves the right to update or modify these Terms at any time. Updated Terms become effective immediately upon publication within the application. Continued use of the platform after such updates constitutes acceptance of the revised Terms.',
          },
        ],
      },
      {
        heading: '21. Governing Law',
        blocks: [
          {
            type: 'p',
            text: 'These Terms shall be governed by and interpreted in accordance with the laws of India.',
          },
          {
            type: 'p',
            text: "The parties shall first attempt to resolve any dispute amicably. If the dispute remains unresolved, it may be referred to arbitration in accordance with the Arbitration and Conciliation Act, 1996. Subject to the arbitration proceedings, the competent courts where ParkVahan's registered office is located shall have exclusive jurisdiction.",
          },
        ],
      },
      {
        heading: '22. Contact Us',
        blocks: [
          {
            type: 'p',
            text: 'For any questions, complaints, or support regarding these Terms and Conditions or the ParkVahan platform, users may contact us through the support section available within the application or by emailing support@parkvahan.com. We will make reasonable efforts to respond to your queries in a timely manner.',
          },
        ],
      },
    ],
  },
};
