import React from "react";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/">
            <button className="text-gray-600 hover:text-gray-900 flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
              ← Back to Home
            </button>
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
            <p className="text-gray-500 mt-2">Last updated: August 2025</p>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-8">
            {/* Introduction */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Introduction
              </h2>
              <p className="text-gray-600 leading-relaxed">
                URBAN NEST is committed to protecting your privacy and ensuring
                the security of your personal information. This Privacy Policy
                outlines our practices for collecting, using, and safeguarding
                your data when you use our website and services. By using our
                platform, you consent to the collection and use of information
                in accordance with this policy.
              </p>
            </section>

            <hr className="border-gray-200" />

            {/* Information Collection */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Information We Collect
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">
                    Personal Information
                  </h3>
                  <p className="text-gray-600 mb-3">
                    When you use our services, we may collect the following
                    personal information:
                  </p>
                  <ul className="space-y-2 ml-6 text-gray-600 list-disc">
                    <li>Name, email address, and phone number</li>
                    <li>Account credentials and login information</li>
                    <li>Payment information and billing details</li>
                    <li>PG booking preferences and requirements</li>
                    <li>Communication preferences and correspondence</li>
                    <li>Location data for service delivery</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">
                    Non-Personal Information
                  </h3>
                  <p className="text-gray-600 mb-3">
                    We also collect non-personal information including:
                  </p>
                  <ul className="space-y-2 ml-6 text-gray-600 list-disc">
                    <li>Browser type and version</li>
                    <li>Device information and operating system</li>
                    <li>IP address and geographic location</li>
                    <li>Website usage patterns and analytics</li>
                    <li>Cookies and similar tracking technologies</li>
                  </ul>
                </div>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Data Usage */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. How We Use Your Data
              </h2>
              <p className="text-gray-600 mb-4">
                We use your information for the following purposes:
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    Providing and maintaining our PG accommodation services,
                    including processing bookings and transactions
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    Sending important notifications regarding your bookings,
                    payments, and account updates
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    Improving and optimizing our services based on user feedback
                    and usage patterns
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    Protecting against fraud and maintaining the security of our
                    platform
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    Personalizing your experience and providing relevant
                    recommendations
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    Complying with legal obligations and regulatory requirements
                  </span>
                </li>
              </ul>
            </section>

            <hr className="border-gray-200" />

            {/* Data Sharing */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Information Sharing
              </h2>
              <p className="text-gray-600 mb-4">
                We do not sell, trade, or rent your personal information to
                third parties. However, we may share your information in the
                following circumstances:
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    With PG owners and property managers to facilitate bookings
                    and services
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    With payment processors and financial institutions for
                    transaction processing
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    With service providers who assist us in operating our
                    platform
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="select-none">•</span>
                  <span>
                    When required by law or to protect our rights and safety
                  </span>
                </li>
              </ul>
            </section>

            <hr className="border-gray-200" />

            {/* Data Security */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Data Security
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We implement appropriate technical and organizational measures
                to protect your personal information against unauthorized
                access, alteration, disclosure, or destruction. These measures
                include:
              </p>
              <ul className="space-y-2 ml-6 text-gray-600 list-disc">
                <li>
                  Encryption of sensitive data during transmission and storage
                </li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Access controls and authentication mechanisms</li>
                <li>Employee training on data protection and privacy</li>
                <li>Secure data centers and infrastructure</li>
              </ul>
            </section>

            <hr className="border-gray-200" />

            {/* User Rights */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Your Rights
              </h2>
              <p className="text-gray-600 mb-4">
                You have the following rights regarding your personal
                information:
              </p>
              <ul className="space-y-2 ml-6 text-gray-600 list-disc">
                <li>Right to access and review your personal data</li>
                <li>Right to correct or update inaccurate information</li>
                <li>Right to request deletion of your personal data</li>
                <li>Right to object to or restrict processing</li>
                <li>Right to data portability</li>
                <li>Right to withdraw consent at any time</li>
              </ul>
            </section>

            <hr className="border-gray-200" />

            {/* Cookies */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. Cookies and Tracking
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We use cookies and similar tracking technologies to enhance your
                browsing experience, analyze website traffic, and personalize
                content. You can control cookie preferences through your browser
                settings, though some features may not function properly if
                cookies are disabled.
              </p>
            </section>

            <hr className="border-gray-200" />

            {/* Data Retention */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. Data Retention
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We retain your personal information only for as long as
                necessary to fulfill the purposes outlined in this Privacy
                Policy, comply with legal obligations, resolve disputes, and
                enforce our agreements. When data is no longer needed, we
                securely delete or anonymize it.
              </p>
            </section>

            <hr className="border-gray-200" />

            {/* Policy Updates */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                9. Policy Updates
              </h2>
              <p className="text-gray-600 leading-relaxed">
                We may update this Privacy Policy from time to time to reflect
                changes in our practices or applicable laws. We will notify you
                of any material changes by posting the updated policy on our
                website and updating the "Last updated" date. Your continued use
                of our services constitutes acceptance of the updated policy.
              </p>
            </section>

            <hr className="border-gray-200" />

            {/* Contact Section */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                10. Contact Us
              </h2>
              <p className="text-gray-600 mb-4">
                If you have any questions about our Privacy Policy, wish to
                exercise your rights, or need assistance with data-related
                matters, please don&apos;t hesitate to reach out to us.
              </p>
              <div className="space-y-2 text-gray-600">
                <p>
                  <strong>Email:</strong> privacy@urbannest.com
                </p>
                <p>
                  <strong>Address:</strong> URBAN NEST Privacy Team, Kolkata,
                  West Bengal, India
                </p>
              </div>
              <div className="mt-4">
                <a
                  href="mailto:myperfectpg@gmail.com"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Contact Privacy Team
                </a>
              </div>
            </section>
          </div>

          {/* Footer */}
          <footer className="text-center text-sm text-gray-500 py-8">
            <p>© 2025 URBAN NEST. All rights reserved.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}
