import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'



const Home = () => {
  return (
        <div className='main-wrapper'>
            <div className='container bg-dark-gray pb-5'>
                <GetAppsDownload />
                <div className='gradient-1 pb-3'>
                    <div className='px-40'>
                        <BackLink />
                    </div>
                </div>
                <div className='payDetailSec position-relative '>
                    <div className='px-40'>
                        <div className='row'>
                            <div className='col-md-12'>
                                <p>Welcome to SQUCH! Your privacy is important to us. This Privacy Policy explains how we collect, use, store, and protect your personal information when you use our multi-service platform, which includes bus ticket booking, event booking, food and grocery ordering, table reservations, and stay bookings. By using SQUCH, you consent to the practices outlined in this policy.</p>
                                <div className='com-prv-box'>
                                    <h4>1. Information We Collect</h4>
                                    <p>We collect the following types of information to provide and improve our services:</p>
                                    <p className='mb-1'><strong>1.1 Personal Information</strong></p>
                                    <ul className='mb-3'>
                                        <li>Name, email, phone number, and profile details when you register.</li>
                                        <li>Payment details (processed securely via third-party payment gateways).</li>
                                        <li>Address and location data for delivery and service customization.</li>
                                    </ul>
                                    <p className='mb-1'><strong>1.2 Usage Data</strong></p>
                                    <ul className='mb-3'>
                                        <li>App activity, preferences, and interactions with different modules.</li>
                                        <li>Device information, IP address, and browser type for security and analytics.</li>
                                    </ul>
                                    <p className='mb-1'><strong>1.3 Location Data</strong></p>
                                    <ul className='mb-3'>
                                        <li>If permitted, we collect location data for services like bus tracking, food delivery, and stay bookings.</li>
                                    </ul>
                                    <p className='mb-1'><strong>1.4 Third-Party Data</strong></p>
                                    <ul className='mb-3'>
                                        <li>We may collect information from third-party services (e.g., social logins, payment providers) if you connect them to SQUCH.</li>
                                    </ul>
                                </div>
                                <div className='com-prv-box mt-4'>
                                    <h4>2. How We Use Your Information</h4>
                                    <p className='mb-1'>We use your data to:</p>
                                    <ul>
                                        <li>Provide, personalize, and improve our services.</li>
                                        <li>Process transactions and bookings securely.</li>
                                        <li>Send updates, offers, and promotional messages (you can opt out anytime).</li>
                                        <li>Ensure platform security and prevent fraudulent activities.</li>
                                        <li>Comply with legal requirements and resolve disputes.</li>
                                    </ul>
                                </div>
                                <div className='com-prv-box mt-4'>
                                    <h4>3. Sharing and Disclosure</h4>
                                    <p className='mb-1'>We do not sell your data. However, we may share information with:</p>
                                    <ul>
                                        <li>Service Providers (e.g., bus operators, restaurants, event organizers, hosts) to fulfill bookings.</li>
                                        <li>Payment Processors to securely handle transactions.</li>
                                        <li>Legal Authorities if required by law or to prevent fraud and security threats.</li>
                                    </ul>
                                </div>
                                <div className='com-prv-box mt-4'>
                                    <h4>4. Data Security</h4>
                                    <p className='mb-1'>We implement strong security measures to protect your data, including encryption and secure access controls. However, no system is 100% secure, so we encourage users to safeguard their credentials.</p>
                                </div>
                                <div className='com-prv-box mt-4'>
                                    <h4>5. Your Choices and Rights</h4>
                                    <ul>
                                        <li>Access & Correction: You can update or delete your account details anytime.</li>
                                        <li>Location Permissions: You can enable or disable location services in your device settings.</li>
                                        <li>Marketing Preferences: Opt-out of promotional emails and notifications in your settings.</li>
                                    </ul>
                                </div>
                                <div className='com-prv-box mt-4'>
                                    <h4>6. Third-Party Links and Services</h4>
                                    <p className='mb-1'>SQUCH may contain links to third-party services (e.g., hotel listings, event pages). We are not responsible for their privacy practices, so we encourage you to review their policies.</p>
                                </div>
                                <div className='com-prv-box mt-4'>
                                    <h4>7. Changes to This Policy</h4>
                                    <p className='mb-1'>We may update this Privacy Policy from time to time. We will notify you of significant changes through the app or email. Continued use of SQUCH after updates implies acceptance of the revised policy.</p>
                                </div>
                                <div className='com-prv-box mt-4'>
                                    <h4>8. Contact Us</h4>
                                    <p className='mb-3'>If you have any questions or concerns regarding this Privacy Policy, please contact our support team through the app.</p>
                                    <p>By using SQUCH, you acknowledge that you have read and understood this Privacy Policy and agree to its terms.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                  
                </div>
            </div>
        </div>
  )
}

export default Home
