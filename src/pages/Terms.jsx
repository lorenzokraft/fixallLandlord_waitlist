import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const Terms = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <a 
            href="/" 
            className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </a>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">Terms of Service</h1>
          
          <div className="space-y-8 text-gray-300 leading-relaxed">
            <section>
              <p className="text-sm text-gray-400 mb-6">Last updated: February 3, 2026</p>
              <p className="text-lg">
                Welcome to FixAll Landlord. By accessing or using our platform, you agree to be bound by these Terms of Service. Please read them carefully.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using FixAll Landlord's services, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Description of Service</h2>
              <p className="mb-3">
                FixAll Landlord is an autonomous property management platform that enables landlords to:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Manage rental properties without intermediaries</li>
                <li>Automate property management tasks</li>
                <li>Connect directly with tenants</li>
                <li>Monitor and maintain properties efficiently</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. User Eligibility</h2>
              <p className="mb-3">To use our services, you must:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Be at least 18 years of age</li>
                <li>Have the legal capacity to enter into binding contracts</li>
                <li>Provide accurate and complete registration information</li>
                <li>Maintain the security of your account credentials</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. User Responsibilities</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">You agree to:</h3>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Provide accurate, current, and complete information</li>
                    <li>Maintain and promptly update your account information</li>
                    <li>Use the service only for lawful purposes</li>
                    <li>Not interfere with or disrupt the service</li>
                    <li>Not attempt to gain unauthorized access to any part of the service</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">You agree NOT to:</h3>
                  <ul className="list-disc list-inside ml-4 space-y-2">
                    <li>Use the service for any illegal or unauthorized purpose</li>
                    <li>Violate any laws in your jurisdiction</li>
                    <li>Infringe upon the rights of others</li>
                    <li>Transmit any harmful code or malware</li>
                    <li>Engage in any form of harassment or abuse</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Property Listings</h2>
              <p className="mb-3">When listing properties on our platform, you represent and warrant that:</p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>You have the legal right to rent or manage the property</li>
                <li>All information provided is accurate and up-to-date</li>
                <li>The property complies with all applicable laws and regulations</li>
                <li>You will respond promptly to tenant inquiries</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Fees and Payment</h2>
              <p className="mb-3">
                FixAll Landlord may charge fees for certain services. By using paid services, you agree to:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Pay all applicable fees as described at the time of purchase</li>
                <li>Provide accurate billing information</li>
                <li>Authorize us to charge your payment method</li>
              </ul>
              <p className="mt-3">
                All fees are non-refundable unless otherwise stated or required by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Intellectual Property</h2>
              <p>
                All content, features, and functionality of FixAll Landlord, including but not limited to text, graphics, logos, and software, are owned by FixAll Landlord and are protected by copyright, trademark, and other intellectual property laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Limitation of Liability</h2>
              <p className="mb-3">
                To the maximum extent permitted by law, FixAll Landlord shall not be liable for:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Any indirect, incidental, special, or consequential damages</li>
                <li>Loss of profits, data, or business opportunities</li>
                <li>Damages arising from your use or inability to use the service</li>
                <li>Actions or inactions of third parties</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Disclaimer of Warranties</h2>
              <p>
                The service is provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that the service will be uninterrupted, secure, or error-free.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Indemnification</h2>
              <p>
                You agree to indemnify and hold harmless FixAll Landlord, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses arising from your use of the service or violation of these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">11. Termination</h2>
              <p className="mb-3">
                We reserve the right to suspend or terminate your account at any time, with or without notice, for:
              </p>
              <ul className="list-disc list-inside ml-4 space-y-2">
                <li>Violation of these Terms of Service</li>
                <li>Fraudulent or illegal activity</li>
                <li>Extended periods of inactivity</li>
                <li>Any other reason at our sole discretion</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">12. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of Nigeria, without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">13. Changes to Terms</h2>
              <p>
                We reserve the right to modify these terms at any time. We will notify users of any material changes by posting the updated terms on our platform. Your continued use of the service after such changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">14. Contact Information</h2>
              <p>
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="font-semibold">FixAll Landlord</p>
                <p>Email: fixallafrica.ng@gmail.com</p>
                <p>Location: Lagos, Nigeria</p>
              </div>
            </section>

            <section className="pt-8 border-t border-white/10">
              <p className="text-sm text-gray-400">
                By using FixAll Landlord, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Terms;
