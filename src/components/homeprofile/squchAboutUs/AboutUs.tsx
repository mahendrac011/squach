import React from 'react'

const AboutUs = () => {
    return (
        <div>
            <p className="fw-medium mb-2">
                Welcome to SQUCH, your all-in-one super app designed to simplify your everyday needs. Whether you're booking a bus ticket, reserving a table, ordering food and groceries, securing a stay, or grabbing tickets for an event, SQUCH brings everything together in one seamless platform.
            </p>
            <p className="fw-normal ">
                Our mission is to make life easier by offering a hassle-free, convenient, and efficient way to access multiple services in a single app. We connect users with trusted service providers, ensuring reliable bookings, smooth transactions, and a seamless experience—all at your fingertips. With SQUCH, convenience is just a tap away!
            </p>

            <h4 className=" mt-4 mb-2">Why We Exist</h4>
            <p className="fw-medium">
                While traveling across Africa, our founders faced daily chaos: rides, food, and lodging required cash, multiple apps, and endless hassle. This inspired Squch—a single solution to simplify life’s essentials, starting in Africa but designed for global impact.
            </p>

            <h4 className="fw-bold mt-4 mb-3">What We Offer</h4>
           <ul className="ps-2 offers-list privacy-policy-list">
                <li>1. Rideshare : Safe, affordable rides.</li>
                <li>2. Bus Tickets: Book local or cross-border travel.</li>
                <li>3. Food & Grocery Delivery: From markets to meals, delivered fast.</li>
                <li>4. Dine-In: Reserve tables at top local spots.</li>
                <li>5. Accommodation: Find stays—budget to luxury.</li>
                <li>6. Classified Ads: Buy, sell, or trade securely.</li>
                <li>7. Event Booking: Concerts, festivals, weddings.</li>
                <li>8. SquchPay: Pay, transfer, earn rewards—no cash needed.</li>
           </ul>

            <h4 className="fw-bold mt-4 mb-3">Why Choose Squch?</h4>

            <h6 className="fw-medium">For Users</h6>
           <ul className="ps-2 users-benefits offers-list privacy-policy-list">
                <li>1. Save time: No more app-hopping.</li>
                <li>2. Save money: Loyalty rewards across all services.</li>
                <li>3. Stay safe: Verified drivers, encrypted payments, 24/7 support.</li>
           </ul>

            <h6 className="fw-medium">For Partners</h6>
           <ul className="ps-2 partners-benefits offers-list privacy-policy-list" >
                <li>4. Drivers & Vendors: Earn more with flexible gigs (rides, delivery) or fixed schedules (bus shifts).</li>
                <li>5. Businesses: Grow with delivery, ads, and bookings—all in one dashboard.</li>
           </ul>

            <h6 className="fw-medium">For Communities</h6>
           <ul className="ps-2 community-benefits offers-list privacy-policy-list">
                <li>6. Digital Inclusion: SquchPay brings unbanked users online.</li>
                <li>7. Sustainability: Smarter routes, less waste.</li>
           </ul>

        </div>
    )
}

export default AboutUs