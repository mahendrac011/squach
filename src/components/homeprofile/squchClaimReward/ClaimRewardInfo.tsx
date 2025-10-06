import React from "react";
import RewardSlider from "./RewardSlider";

const ClaimRewardInfo = () => {
  return (
    <div>
      <div className="sec-claim-info">
        <div className="container">
          <div className="text-inner">
            <p className="mb-3">
              Squch is running campaigns across multiple platforms! If you've
              participated or completed tasks, you may have earned a reward
              code. Enter it above to claim your reward coins and enjoy
              exclusive benefits.
            </p>
            <div className="block-header mb-md-4 mb-3">
              <div className="d-flex align-item-center">
                <h2 className="heading02 m-0 text-muted">Our Trending Campaigns</h2>           
              </div>
            </div>
            <RewardSlider/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClaimRewardInfo;
