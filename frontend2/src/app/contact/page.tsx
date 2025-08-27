import React from "react";
import Link from "next/link";

export default function ContactUs() {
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
            <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
            <p className="text-gray-500 mt-2">
              Last updated on 14-08-2025 20:23:38
            </p>
          </div>

          {/* Main Content */}
          <div className="bg-white rounded-lg shadow-sm p-6 space-y-8">
            {/* Introduction */}
            <section>
              <p className="text-gray-600 leading-relaxed mb-6">
                You may contact us using the information below:
              </p>
            </section>

            <hr className="border-gray-200" />

            {/* Company Information */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Company Information
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Merchant Legal Entity Name
                  </h3>
                  <p className="text-gray-700">URBAN NEST</p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Registered Address
                  </h3>
                  <p className="text-gray-700">
                    Madhyamgram, Barasat, North 24 Pargans
                    <br />
                    Kolkata, West Bengal
                    <br />
                    PIN: 700132
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Operational Address
                  </h3>
                  <p className="text-gray-700">
                    Madhyamgram, Barasat, North 24 Pargans
                    <br />
                    Kolkata, West Bengal
                    <br />
                    PIN: 700132
                  </p>
                </div>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Contact Details */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Contact Details
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <div className="flex items-center mb-3">
                    <svg
                      className="w-6 h-6 text-blue-600 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900">Phone</h3>
                  </div>
                  <p className="text-gray-700 font-medium">7352627157</p>
                  <a
                    href="tel:7352627157"
                    className="inline-block mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    Call Now
                  </a>
                </div>

                <div className="bg-green-50 p-6 rounded-lg">
                  <div className="flex items-center mb-3">
                    <svg
                      className="w-6 h-6 text-green-600 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900">Email</h3>
                  </div>
                  <p className="text-gray-700 font-medium">
                    myperfectpg@gmail.com
                  </p>
                  <a
                    href="mailto:myperfectpg@gmail.com"
                    className="inline-block mt-3 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                  >
                    Send Email
                  </a>
                </div>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Business Hours */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Business Hours
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">
                      Customer Support
                    </h3>
                    <p className="text-gray-600">
                      Monday - Sunday: 9:00 AM - 8:00 PM
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">
                      Office Hours
                    </h3>
                    <p className="text-gray-600">
                      Monday - Saturday: 10:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Contact Form */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Send us a Message
              </h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Your phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Please describe your inquiry in detail..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Additional Information */}
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Need Help?
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">
                    General Inquiries
                  </h3>
                  <p className="text-sm text-gray-600">
                    For general questions about our services
                  </p>
                </div>
                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">
                    Booking Support
                  </h3>
                  <p className="text-sm text-gray-600">
                    Help with bookings and reservations
                  </p>
                </div>
                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">
                    Technical Issues
                  </h3>
                  <p className="text-sm text-gray-600">
                    Website or app-related problems
                  </p>
                </div>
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
