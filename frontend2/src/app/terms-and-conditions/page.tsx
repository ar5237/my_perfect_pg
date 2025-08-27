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

const TermsAndConditions = () => {
  const sections = [
    {
      title: "1. Agreement and Acceptance",
      content: [
        'These Terms and Conditions, along with privacy policy or other terms ("Terms") constitute a binding agreement by and between URBAN NEST, ("Website Owner" or "we" or "us" or "our") and you ("you" or "your") and relate to your use of our website, goods (as applicable) or services (as applicable) (collectively, "Services").',
        "By using our website and availing the Services, you agree that you have read and accepted these Terms (including the Privacy Policy). We reserve the right to modify these Terms at any time and without assigning any reason. It is your responsibility to periodically review these Terms to stay informed of updates.",
        "The use of this website or availing of our Services is subject to the following terms of use:",
      ],
    },
    {
      title: "2. Registration and Account Information",
      content: [
        "To access and use the Services, you agree to provide true, accurate and complete information to us during and after registration, and you shall be responsible for all acts done through the use of your registered account.",
      ],
    },
    {
      title: "3. No Warranty or Guarantee",
      content: [
        "Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness, performance, completeness or suitability of the information and materials offered on this website or through the Services, for any specific purpose. You acknowledge that such information and materials may contain inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the fullest extent permitted by law.",
      ],
    },
    {
      title: "4. Use at Your Own Risk",
      content: [
        "Your use of our Services and the website is solely at your own risk and discretion. You are required to independently assess and ensure that the Services meet your requirements.",
      ],
    },
    {
      title: "5. Intellectual Property Rights",
      content: [
        "The contents of the Website and the Services are proprietary to Us and you will not have any authority to claim any intellectual property rights, title, or interest in its contents.",
      ],
    },
    {
      title: "6. Unauthorized Use",
      content: [
        "You acknowledge that unauthorized use of the Website or the Services may lead to action against you as per these Terms or applicable laws.",
      ],
    },
    {
      title: "7. Payment for Services",
      content: [
        "You agree to pay us the charges associated with availing the Services.",
      ],
    },
    {
      title: "8. Lawful Use",
      content: [
        "You agree not to use the website and/or Services for any purpose that is unlawful, illegal or forbidden by these Terms, or Indian or local laws that might apply to you.",
      ],
    },
    {
      title: "9. Third Party Links",
      content: [
        "You agree and acknowledge that website and the Services may contain links to other third party websites. On accessing these links, you will be governed by the terms of use, privacy policy and such other policies of such third party websites.",
      ],
    },
    {
      title: "10. Binding Contract",
      content: [
        "You understand that upon initiating a transaction for availing the Services you are entering into a legally binding and enforceable contract with us for the Services.",
      ],
    },
    {
      title: "11. Refund Policy",
      content: [
        "You shall be entitled to claim a refund of the payment made by you in case we are not able to provide the Service. The timelines for such return and refund will be according to the specific Service you have availed or within the time period provided in our policies (as applicable). In case you do not raise a refund claim within the stipulated time, than this would make you ineligible for a refund.",
      ],
    },
    {
      title: "12. Force Majeure",
      content: [
        "Notwithstanding anything contained in these Terms, the parties shall not be liable for any failure to perform an obligation under these Terms if performance is prevented or delayed by a force majeure event.",
      ],
    },
    {
      title: "13. Governing Law",
      content: [
        "These Terms and any dispute or claim relating to it, or its enforceability, shall be governed by and construed in accordance with the laws of India.",
      ],
    },
    {
      title: "14. Jurisdiction",
      content: [
        "All disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Kolkata, West Bengal.",
      ],
    },
    {
      title: "15. Contact Information",
      content: [
        "All concerns or communications relating to these Terms must be communicated to us using the contact information provided on this website.",
      ],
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
              Terms and Conditions
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Please read these terms and conditions carefully before using
              URBAN NEST platform. By using our services, you agree to comply
              with and be bound by these terms.
            </p>
            <div className="mt-6 text-sm text-gray-500">
              Last updated: August 2025
            </div>
          </div>

          {/* Terms Content */}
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

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-10 text-center text-white mt-16">
            <h2 className="text-3xl font-bold mb-6">
              Questions About Our Terms?
            </h2>
            <p className="mb-8 text-lg">
              If you have any questions about these Terms and Conditions, please
              don't hesitate to contact us. We're here to help clarify any
              concerns you may have.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                href="/#app"
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
              >
                Contact Support
              </Link>
              <Link
                href="/about"
                className="bg-transparent border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                About Us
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

export default TermsAndConditions;
