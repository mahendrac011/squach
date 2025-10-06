import React from 'react'

const RefundPolicy = () => {
  return (
    <div>

          <p className="">
      At SQUCH, we strive to provide a seamless experience across our services, including bus ticket booking, event booking, food and grocery ordering, table reservations, and stay bookings. This Refund Policy outlines the terms and conditions for requesting refunds. By using SQUCH, you agree to these terms.
    </p>

    <ul className="refund-policy-list privacy-policy-list ps-0">
      <li className="mb-4">
        <h5 className="fw-medium">1. General Refund Terms</h5>
        <p>
          Refund eligibility depends on the specific service used. Since SQUCH acts as a facilitator between users and service providers, refund policies may vary based on provider terms. Users are encouraged to review the cancellation and refund policies of each service before making a booking or purchase.
        </p>
      </li>

      <li className="mb-4">
        <h5 className="fw-medium">2. Refund Policies for Different Services</h5>

        <ul className="ps-0 offers-list">
          <li className="mb-3">
            <span>2.1 Bus Ticket Booking</span>
            <ul className='list-style-disc px-4 mt-2'>
              <li>Refunds are subject to the cancellation policy of the respective bus operator.</li>
              <li>If eligible, refunds will be processed within [X] working days after cancellation.</li>
              <li>SQUCH is not responsible for delays, cancellations, or changes made by bus operators.</li>
          </ul>
          </li>

          <li className="mb-3">
            <span>2.2 Event Booking</span>
            <ul className='list-style-disc px-4 mt-2'>
              <li>Refunds depend on the event organizer’s policy. Some events may be non-refundable.</li>
              <li>If an event is canceled or rescheduled, the organizer will determine the refund process.</li>
              <li>Service fees charged by SQUCH may be non-refundable.</li>
          </ul>
          </li>

          <li className="mb-3">
            <span>2.3 Food and Grocery Ordering</span>
         
            <ul className='list-style-disc px-4 mt-2'>
              <li>Once an order is placed and accepted by the vendor, cancellations or refunds are not guaranteed.</li>
              <li>If an order is delayed, incorrect, or missing items, users can request a resolution through SQUCH support. Refunds will be subject to the vendor’s policies.</li>
          </ul>
          </li>

          <li className="mb-3">
<span>2.4 Table Reservations</span>
            <ul className='list-style-disc px-4 mt-2'>
              <li>Reservation cancellations are subject to restaurant policies.</li>
              <li>Any advance payment made to the restaurant is refundable only if the restaurant’s policy allows.</li>
          </ul>
          </li>

          <li>
    <span>2.5 Stay Booking</span>
            <ul className='list-style-disc px-4 mt-2'>
              <li>Cancellation and refund policies depend on the host’s terms.</li>
              <li>Refunds for cancellations made by the guest will be processed as per the host’s selected cancellation policy.</li>
              <li>If a booking is canceled by the host, the full refund will be issued to the guest.</li>
          </ul>
          </li>
      </ul>
      </li>

      <li className="mb-4">
        <h5 className="fw-medium">3. Refund Processing Time</h5>
        <ul className='list-style-disc px-4 mt-2'>
          <li>Refunds will be processed to the original payment method used.</li>
          <li>Processing times may vary depending on the payment provider (typically [X] business days).</li>
      </ul>
      </li>

      <li className="mb-4">
        <h5 className="fw-medium">4. Non-Refundable Fees</h5>
        <ul className='list-style-disc px-4 mt-2'>
          <li>Service fees, convenience charges, and transaction fees may be non-refundable.</li>
          <li>In cases of partial refunds, only the eligible amount will be returned.</li>
      </ul>
      </li>

      <li className="mb-4">
        <h5 className="fw-medium">5. Dispute Resolution</h5>
        <ul className='list-style-disc px-4 mt-2'>
          <li>If you believe you are entitled to a refund but have not received it, contact SQUCH support within [X] days of the transaction.</li>
          <li>Our team will review the request and work with the service provider to resolve the issue.</li>
      </ul>
      </li>

      <li className="mb-4">
        <h5 className="fw-medium">6. Changes to This Policy</h5>
        <p>SQUCH reserves the right to update this Refund Policy at any time. Any changes will be communicated via the app or email. Continued use of SQUCH after updates implies acceptance of the revised policy.</p>
      </li>

      <li className="mb-4">
        <h5 className="fw-medium">7. Contact Us</h5>
        <p>For refund-related inquiries, please reach out to our support team through the app.</p>
      </li>
  </ul>

    <p className=" mt-4">
      By using SQUCH, you acknowledge that you have read and understood this Refund Policy and agree to its terms.
    </p>
    </div>
  )
}

export default RefundPolicy