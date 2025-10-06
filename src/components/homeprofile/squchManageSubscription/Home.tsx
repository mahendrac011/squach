import React from "react";
import BackLink from "./BackLink";
import GetAppsDownload from "../GetAppsDownload";
import SubscriptionInfo from "./SubscriptionInfo";

const Home = () => {
  return (
    <div className="main-wrapper">
      <div className="container px-0 bg-dark-gray">
        <GetAppsDownload />
        <div className="gradient-1">
          <div className="px-40 ">
            <BackLink />
          </div>
          <div className="px-40 ">
            <div className="cardwhite cardshadow">
              <SubscriptionInfo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
