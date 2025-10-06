import React from "react";
import RatingAndReviews from "./RatingAndReviews";
import Experience from "./Experience";
import PrivacyPolicy from "./PrivacyPolicy";
import ReviewDetailsTotal from "./ReviewDetailsTotal";

const Reviews = () => {
  return (
    <div className="review-complete-sec bg-grey pt-4 pb-4">
      <div className="row rvc-sec">
        <div className="col-lg-5 col-md-6">
          <div className="review-left-box">
            <div className="top-review-left box-card p-24">
              <RatingAndReviews />
            </div>
            <Experience />
            <div className="pt-4 mb-4">
              <PrivacyPolicy />
            </div>
          </div>
        </div>
        <div className="col-lg-7 col-md-6">
          <div className="review-right-box">
            <ReviewDetailsTotal />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
