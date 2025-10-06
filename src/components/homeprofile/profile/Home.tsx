"use client";
import React from "react";
import Image from "next/image";
import "bootstrap/dist/css/bootstrap.min.css";
import GetAppsDownload from "../GetAppsDownload";
import ProfileCard from "./ProfileCard";
import ProfileOptions from "./ProfileOptions";
import BackLink from "./BackLink";

const Home = () => {
  return (
    <div className="wrapper-main profile-main">
      <div className="container px-0 bg-dark-gray">
        <GetAppsDownload />
        <div className="wrapper-box">
          <div className="gradient-1">
            <div className="px-40">
              <BackLink />
              <div className="sec-profile py-2 py-lg-4">
                <ProfileCard />
                <ProfileOptions />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
