import React from 'react'

const PrivacyPolicy = () => {
    return (
        <div>
            <p>
                Welcome to SQUCH! Your privacy is important to us. This Privacy policy explains how we collect, use, store, and protect your personal information when you use our multi-service platform, which includes bus ticket booking, event booking, food and grocery ordering, table reservations, and stay bookings. By using SQUCH, you consent to the practices outlined in this policy.
            </p>

            <ul className="privacy-policy-list  ps-0">
                <li className="mb-4">
                    <h5 className="fw-medium">1. Information We Collect</h5>
                    <p>We collect the following types of information to provide and improve our services:</p>
                    <ul className="ps-0 ">
                        <li className="mb-2" style={{ listStyle: "none" }}><span className="fw-medium ">1.1 Personal Information</span>
                            <ul className="mt-2 list-style-disc px-4 offers-list">
                                <li>Name, email, phone number, and profile details when you register.</li>
                                <li>Payment details (processed securely via third-party gateways).</li>
                                <li>Address and location data for delivery and service customization.</li>
                            </ul>
                        </li>
                        <li className="mb-2" style={{ listStyle: "none" }}><span className="fw-medium">1.2 Usage Data</span>
                            <ul className="mt-2 list-style-disc px-4 offers-list">
                                <li>App activity, preferences, and interactions with different modules.</li>
                                <li>Device information, IP address, and browser type for security and analytics.</li>
                            </ul>
                        </li>
                        <li className="mb-2" style={{ listStyle: "none" }}><span className="fw-medium">1.3 Location Data</span>
                            <ul className="mt-2 list-style-disc px-4 offers-list">
                                <li>If permitted, we collect location data for services like bus tracking, food delivery, and stay bookings.</li>
                            </ul>
                        </li>
                        <li className="mb-2" style={{ listStyle: "none" }}><span className="fw-medium">1.4 Third-Party Data</span>
                            <ul className="mt-2 list-style-disc px-4 offers-list">
                                <li>We may collect information from third-party services (e.g., social logins, payment providers) if you connect them to SQUCH.</li>
                            </ul>
                        </li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">2. How We Use Your Information</h5>
                    <p>We use your data to:</p>
                    <ul className="list-style-disc px-4 offers-list ">
                        <li>Provide, personalize, and improve our services.</li>
                        <li>Process transactions and bookings securely.</li>
                        <li>Send updates, offers, and promotional messages (you can opt out anytime).</li>
                        <li>Ensure platform security and prevent fraudulent activities.</li>
                        <li>Comply with legal requirements and resolve disputes.</li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">3. Sharing and Disclosure</h5>
                    <p>We do not sell your data. However, we may share information with:</p>
                    <ul className="list-style-disc px-4 offers-list">
                        <li>Service Providers (e.g., bus operators, restaurants, event organizers, hosts) to fulfill bookings.</li>
                        <li>Payment Processors to securely handle transactions.</li>
                        <li>Legal Authorities if required by law or to prevent fraud and security threats.</li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">4. Data Security</h5>
                    <p>We implement strong security measures to protect your data, including encryption and secure access controls. However, no system is 100% secure, so we encourage users to safeguard their credentials.</p>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">5. Your Choices and Rights</h5>
                    <ul className="list-style-disc px-4 offers-list">
                        <li>Access & Correction: You can update or delete your account details anytime.</li>
                        <li>Location Permissions: You can enable or disable location services in your device settings.</li>
                        <li>Marketing Preferences: Opt-out of promotional emails and notifications in your settings.</li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">6. Third-Party Links and Services</h5>
                    <p>SQUCH may contain links to third-party services (e.g., hotel listings, event pages). We are not responsible for their privacy practices, so we encourage you to review their policies.</p>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">7. Changes to This Policy</h5>
                    <p>We may update this Privacy policy from time to time. We will notify you of significant changes through the app or email. Continued use of SQUCH after updates implies acceptance of the revised policy.</p>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">8. Contact Us</h5>
                    <p>If you have any questions or concerns regarding this Privacy policy, please contact our support team through the app.</p>
                </li>
            </ul>

            <p className=" mt-4">
                By using SQUCH, you acknowledge that you have read and understood this Privacy policy and agree to its terms.
            </p>
        </div>
    )
}

export default PrivacyPolicy