import React from 'react'

const TermsConditions = () => {
    return (
        <div>
            <p className="">
                Welcome to SQUCH! These Terms and Conditions ("Terms") govern your use of the SQUCH app and its services, including but not limited to bus ticket booking, event booking, food and grocery ordering, online table reservations, and stay bookings. By using SQUCH, you agree to comply with these Terms.
            </p>

            <ul className="terms-list privacy-policy-list ps-0">
                <li className="mb-4">
                    <h5 className="fw-medium">1. General Use</h5>
                    <ul className='list-style-disc px-4 offers-list'>
                        <li>SQUCH is a multi-service platform offering various booking and ordering options.</li>
                        <li>You must be at least 18 years old or have parental consent to use the app.</li>
                        <li>Accurate information must be provided during registration and use of services.</li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">2. Services</h5>
                    <ul className='list-style-disc px-4 offers-list'>
                        <li>Bus Ticket Booking: SQUCH connects users with transport providers. SQUCH is not responsible for cancellations or delays by bus operators.</li>
                        <li>Event Booking: Event details are provided by organizers. SQUCH is not liable for event changes or cancellations.</li>
                        <li>Food and Grocery Ordering: SQUCH facilitates orders between users and vendors. Responsibility for product quality lies with the vendor.</li>
                        <li>Table Reservations: SQUCH helps users book tables at partnered restaurants. Availability is subject to the restaurant's confirmation.</li>
                        <li>Stay Booking: SQUCH connects users with property hosts. SQUCH is not responsible for host cancellations or listing inaccuracies.</li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">3. Payments and Refunds</h5>
                    <ul className='list-style-disc px-4 offers-list'>
                        <li>All payments are processed through secure gateways.</li>
                        <li>Refund policies vary by service provider; users must review individual policies before confirming bookings or orders.</li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">4. Cancellations and Modifications</h5>
                    <p>Cancellation and modification rules depend on the specific service selected. Please review the terms provided during each transaction.</p>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">5. User Responsibilities</h5>
                    <ul className='list-style-disc px-4 offers-list'>
                        <li>You agree not to misuse the app or engage in fraudulent activities.</li>
                        <li>Respect all service partners’ rules and policies.</li>
                    </ul>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">6. Liability</h5>
                    <p>
                        SQUCH acts as a facilitator and is not responsible for any direct or indirect losses resulting from service disruptions, third-party errors, or unforeseen circumstances.
                    </p>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">7. Privacy</h5>
                    <p>Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your data.</p>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">8. Changes to Terms</h5>
                    <p>SQUCH may update these Terms at any time. Continued use of the app implies acceptance of the revised Terms.</p>
                </li>

                <li className="mb-4">
                    <h5 className="fw-medium">9. Contact Us</h5>
                    <p>For any questions or concerns regarding these Terms, please contact our support team through the app.</p>
                </li>
            </ul>

            <p className=" mt-4">
                By using SQUCH, you confirm that you have read, understood, and agreed to these Terms & Conditions.
            </p>
        </div>
    )
}

export default TermsConditions;