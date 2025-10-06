"use client";
import React, { use } from "react";
import Image from "next/image";
import HotelRoom1 from "../../../../public/images/hotel-room-img1.png";
import ReviewStar from "../../../../public/images/review-star.svg";

const PriceDetails = () => {
  return (
    <div className="sec-pricedetails">
      <div className="cardwhite cardshadow ">
        <div className="price-bill">
          <h2 className="heading02 mb-2 ">Billing Summery</h2>
          <div className="details-block mb-3">
            <span className="head-span">Event Tickets</span>
            <div className="divider my-1 mb-2"></div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span>₵100 X 2 (Gold Box)</span>
              <span className="fw-bold">₵200</span>
            </div>
            <div className="d-flex align-items-center justify-content-between">
              <span>₵140 X 2 (Premium Box)</span>
              <span className="fw-bold">₵280</span>
            </div>
          </div>
          <div className="details-block mb-3">
            <span className="head-span">Enhancements</span>
            <div className="divider my-1 mb-2"></div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span>₵20 X 4 Food Court Access </span>
              <span className="fw-bold">₵80</span>
            </div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span>₵49 X 1 Official Murch. Bundle </span>
              <span className="fw-bold">₵49</span>
            </div>
          </div>
          <div className="details-block mb-3">
            <span className="head-span">Offers & Discount</span>
            <div className="divider my-1 mb-2"></div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span>Instant Discount </span>
              <span className="fw-bold">- ₵30</span>
            </div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span>Coupon Discount </span>
              <span className="fw-bold">- ₵30</span>
            </div>
          </div>
          <div className="details-block mb-3">
            <span className="head-span">Taxes & Charges</span>
            <div className="divider my-1 mb-2"></div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span>Transection charges</span>
              <span className="fw-bold">₵6</span>
            </div>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span>Platform Fee</span>
              <span className="fw-bold">₵6</span>
            </div>
          </div>
          <div className="details-block mb-0 mt-3">
            <div className="divider my-1 mb-2"></div>
            <div className="total-pay-box d-flex align-items-center justify-content-between gap-2">
              <h2 className="m-0 p-0 text-purple">Total Payable (CEDI)</h2>
              <h3 className="m-0 p-0 text-purple">₵561</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceDetails;
