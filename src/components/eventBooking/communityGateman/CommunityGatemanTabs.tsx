"use client";
import { useState } from "react";
import { Tabs, Tab } from "react-bootstrap";
import UpcomingEvents from "./UpcomingEvents";
import RecentEvents from "./RecentEvents";
import Communities from "./Communities";
import TopOrganizersSlider from "./TopOrganizersSlider";
import MyConnections from "./MyConnections";
import ExplorePeople from "./ExplorePeople";
import Gateman from "./Gateman";

const CommunityGatemanTabs = () => {
  const [key, setKey] = useState<string>("Reviews");
  const handleTabSelect = (selectedKey: string | null) => {
    if (selectedKey !== null) {
      setKey(selectedKey);
    }
  };

  const renderTitle = (label: string) => (
    <span className="tab-title d-flex align-items-center gap-2 justify-content-center mt-4">
      {label}
    </span>
  );

  return (
    <div className="tabs-com-sec position-relative">
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box align-items-center text-center flex-nowrap overflow-auto d-flex gap-0 m-0"
      >
        <Tab eventKey="Reviews" title={renderTitle("Groups")}>
          <div className="tabs-inner px-40 bg-gray pt-4">
            <div className="inner-tabs-box">
              <div className="row">
                <div className="col-xl-4 col-md-5 mb-5">
                  <div className="d-md-block d-none">
                    <Communities />
                  </div>
                </div>
                <div className="col-xl-8 col-md-7">
                  <UpcomingEvents />
                </div>
              </div>
            </div>
          </div>
        </Tab>
        <Tab eventKey="Events" title={renderTitle("Events")}>
          <div className="tabs-inner bg-gray">
            <div className="inner-tabs-box">
              <div className="upcoming-events px-40 pt-4">
                <UpcomingEvents />
                <RecentEvents />
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="People" title={renderTitle("People")}>
          <div className="tabs-inner px-40 bg-gray pt-4">
            <div className="inner-tabs-box">
              <div className="row">
                <div className="col-md-12 mb-5">
                  <TopOrganizersSlider />
                </div>
              </div>
              <div className="tabs-inner px-40">
                <div className="inner-tabs-box">
                  <div className="row">
                    <div className="col-xl-4 col-md-5 mb-5">
                      <div className="d-md-block d-none">
                        <MyConnections />
                      </div>
                    </div>
                    <div className="col-xl-8 col-md-7 mb-5">
                      <ExplorePeople />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Gateman" title={renderTitle("Gateman")}>
          <div className="tabs-inner px-40 bg-gray">
            <div className="inner-tabs-box pt-4 pb-4">
                <Gateman />
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default CommunityGatemanTabs;
