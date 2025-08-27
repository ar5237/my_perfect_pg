"use client";
import Navbar from "@/components/MainNavbar";
import Link from "next/link";
import React from "react";

const CirclePattern = () => (
  <svg
    className="absolute inset-0 -z-10 h-full w-full stroke-gray-200 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="pattern-circles"
        x="0"
        y="0"
        width="20"
        height="20"
        patternUnits="userSpaceOnUse"
        patternTransform="translate(-10 -10)"
      >
        <circle r="3" fill="none" />
      </pattern>
    </defs>
    <rect
      width="100%"
      height="100%"
      strokeWidth="0"
      fill="url(#pattern-circles)"
    />
  </svg>
);

const RefundPolicy = () => {
  const sections = [
    {
      title: "1. URBAN NEST Cancellation & Refund Policy",
      content: [
        "URBAN NEST believes in helping its customers as far as possible, and has therefore a liberal cancellation policy. Under this policy:",
        "• Cancellations will be considered only if the request is made immediately after placing the order. However, the cancellation request may not be entertained if the orders have been communicated to the vendors/merchants and they have initiated the process of shipping them.",
        "• URBAN NEST does not accept cancellation requests for perishable items like flowers, eatables etc. However, refund/replacement can be made if the customer establishes that the quality of product delivered is not good.",
        "• In case of receipt of damaged or defective items please report the same to our Customer Service team. The request will, however, be entertained once the merchant has checked and determined the same at his own end. This should be reported within 2 Days of receipt of the products. In case you feel that the product received is not as shown on the site or as per your expectations, you must bring it to the notice of our customer service within 2 Days of receiving the product. The Customer Service Team after looking into your complaint will take an appropriate decision.",
        "• In case of complaints regarding products that come with a warranty from manufacturers, please refer the issue to them. In case of any Refunds approved by the URBAN NEST, it'll take 3-5 Days for the refund to be processed to the end customer.",
      ],
    },
    {
      title: "2. Overview",
      content: [
        "This Refund Policy outlines the terms and conditions for refunds on URBAN NEST platform.",
        "Refunds are processed according to the specific circumstances of each booking and cancellation.",
        "We strive to be fair to both PG owners and tenants while maintaining platform integrity.",
      ],
    },
    {
      title: "3. Booking Cancellation by Tenants",
      content: [
        "Cancellations made more than 7 days before check-in: 100% refund of advance payment.",
        "Cancellations made 3-7 days before check-in: 50% refund of advance payment.",
        "Cancellations made less than 3 days before check-in: No refund available.",
        "Security deposits are fully refundable subject to property condition assessment.",
      ],
    },
    {
      title: "4. PG Owner Cancellations",
      content: [
        "If a PG owner cancels a confirmed booking, tenants are entitled to a full refund.",
        "Additional compensation may be provided for last-minute cancellations causing inconvenience.",
        "PG owners who frequently cancel bookings may face account restrictions.",
        "Alternative accommodations will be suggested when possible.",
      ],
    },
    {
      title: "5. Service Fee Refunds",
      content: [
        "Platform service fees are non-refundable except in cases of PG owner cancellations.",
        "Payment processing fees may be deducted from refund amounts.",
        "Service fees may be waived in cases of platform technical issues.",
        "Promotional credits and discounts are non-transferable and non-refundable.",
      ],
    },
    {
      title: "6. Property-Related Issues",
      content: [
        "Refunds may be provided if property conditions significantly differ from listing descriptions.",
        "Health and safety issues reported within 24 hours of check-in may qualify for refunds.",
        "Photographic evidence may be required to support refund claims.",
        "Alternative accommodation assistance will be provided when possible.",
      ],
    },
    {
      title: "7. Security Deposit Refunds",
      content: [
        "Security deposits are held in escrow and released after check-out inspection.",
        "Deductions may be made for damages beyond normal wear and tear.",
        "Detailed damage reports will be provided for any deductions made.",
        "Disputes regarding security deposit deductions can be escalated to our resolution team.",
      ],
    },
    {
      title: "8. Refund Processing Timeline",
      content: [
        "Approved refunds are processed within 5-7 business days.",
        "Refunds are credited back to the original payment method used.",
        "Bank processing times may add additional 3-5 business days.",
        "Users will receive email notifications regarding refund status updates.",
      ],
    },
    {
      title: "9. Force Majeure Events",
      content: [
        "Natural disasters, government restrictions, or other force majeure events may qualify for full refunds.",
        "Travel advisories and lockdown situations will be considered on a case-by-case basis.",
        "Documentation may be required to support force majeure claims.",
        "Special refund policies may be implemented during emergency situations.",
      ],
    },
    {
      title: "10. Dispute Resolution",
      content: [
        "Refund disputes will be reviewed by our customer support team within 48 hours.",
        "Additional documentation may be requested during the review process.",
        "Mediation services are available for complex disputes between parties.",
        "Final decisions on refund disputes rest with URBAN NEST management.",
      ],
    },
    {
      title: "11. Partial Stays and Early Departures",
      content: [
        "Early departures due to personal reasons do not qualify for prorated refunds.",
        "Medical emergencies with proper documentation may be considered for partial refunds.",
        "Remaining rent for the booking period is generally non-refundable.",
        "Each case will be evaluated based on individual circumstances.",
      ],
    },
    {
      title: "12. Refund Exceptions",
      content: [
        "Bookings made through third-party platforms may be subject to different refund policies.",
        "Corporate bookings may have customized refund terms as per agreements.",
        "Long-term stay agreements (>30 days) may have specific refund clauses.",
        "Special promotional bookings may have restricted refund eligibility.",
      ],
    },
    {
      title: "13. Contact for Refund Requests",
      content: [
        "All refund requests must be submitted through our official support channels.",
        "Email requests should include booking reference number and reason for refund.",
        "Phone support is available during business hours for urgent refund matters.",
        "Response time for refund requests is typically within 24-48 hours.",
      ],
    },
  ];

  const refundTimeline = [
    {
      step: "1",
      title: "Request Submission",
      description: "Submit refund request with required documentation",
    },
    {
      step: "2",
      title: "Review Process",
      description: "Our team reviews the request within 48 hours",
    },
    {
      step: "3",
      title: "Decision",
      description: "Refund approval or denial notification sent",
    },
    {
      step: "4",
      title: "Processing",
      description: "Approved refunds processed within 5-7 business days",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <CirclePattern />

        <div className="max-w-5xl mx-auto px-6 py-20">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Refund Policy
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We understand that plans can change. Our refund policy is designed
              to be fair and transparent for both PG owners and tenants while
              ensuring the best possible experience for everyone.
            </p>
            <div className="mt-6 text-sm text-gray-500">
              Last updated: August 2025
            </div>
          </div>

          {/* Refund Timeline */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              Refund Process Timeline
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {refundTimeline.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Policy Content */}
          <div className="space-y-8">
            {sections.map((section, index) => (
              <div
                key={index}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                  {section.title}
                </h2>
                <div className="space-y-4">
                  {section.content.map((paragraph, pIndex) => (
                    <p key={pIndex} className="text-gray-600 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Important Notice */}
          <div className="bg-amber-50 border-l-4 border-amber-400 rounded-r-2xl p-8 mt-16">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="h-6 w-6 text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-bold text-amber-800 mb-2">
                  Important Notice
                </h3>
                <p className="text-amber-700">
                  This refund policy is subject to change without prior notice.
                  We recommend checking this page regularly for updates. For
                  specific questions about your booking or refund eligibility,
                  please contact our customer support team directly.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-10 text-center text-white mt-16">
            <h2 className="text-3xl font-bold mb-6">
              Need Help with a Refund?
            </h2>
            <p className="mb-8 text-lg">
              Our customer support team is here to assist you with any
              refund-related questions or concerns. We're committed to resolving
              your issues quickly and fairly.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="/#app"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
              >
                Contact Support
              </Link>
              <Link
                href="/terms-and-conditions"
                className="bg-transparent border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                View Terms
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white/80 backdrop-blur-sm py-8 mt-20">
          <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
            <p>© 2025 URBAN NEST. All rights reserved.</p>
            <div className="mt-4 space-x-6">
              <Link
                href="/terms-and-conditions"
                className="hover:text-blue-600 transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/refund-policy"
                className="hover:text-blue-600 transition-colors"
              >
                Refund Policy
              </Link>
              <Link
                href="/about"
                className="hover:text-blue-600 transition-colors"
              >
                About Us
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default RefundPolicy;
