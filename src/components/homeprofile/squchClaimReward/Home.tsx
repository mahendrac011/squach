import React from "react";
import BackLink from "./BackLink";
import Image from "next/image";
import Link from "next/link";
import GetAppsDownload from "../GetAppsDownload";
import RewardsImg from "../../../../public/images/rewards-img.png";
import ClaimRewardInfo from "./ClaimRewardInfo";

const Home = () => {
  return (
    <div className="main-wrapper">
      <div className="container px-0 bg-dark-gray">
        <GetAppsDownload />
        <div className="gradient-1">
          <div className="p-0 ">
            <BackLink />
          </div>
          <div className="px-40 pb-4 claim-sec-inner">
            <div className="cardwhite cardshadow input-claim mb-4">
              <Image
                src={RewardsImg}
                alt=""
                height={150}
                className="reward-img"
              />
              <div className="form-group z-2 position-relative ">
                <input
                  type="text"
                  placeholder="enter code here"
                  className="form-control"
                />
                {/* Button */}
                <Link href="" className="btn btn-primary">
                  Claim
                </Link>
              </div>
            </div>

            <div className="cardwhite cardshadow">
                <ClaimRewardInfo/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
