"use client";
import React, { useState } from 'react';
import Link from "next/link";
import PlanComparisonTable from "./PlanComparisonTable";
import ComparisonModal from './ComparisonModal';

const SubscriptionInfo = () => {
  const plans = [
    {
      price: "$FREE",
      name: "Premium Plan",
      idealFor: "Tryers, Light Users",
      features: "Limited Listings/events/bookings, Community Support",
      status: "ACTIVE",
      className: "plan active",
    },
    {
      price: "$2",
      interval: "/ Month",
      name: "Pro (Single Module)",
      idealFor: "Power Users Of One Module",
      features:
        "Unlimited access for chosen module, 2 boosts/month, standard analytics",
      className: "plan",
    },
    {
      price: "$4",
      interval: "/ Month",
      name: "All Access Bundle",
      idealFor: "Multi-module Users, Growing Orgs",
      features:
        "Unlimited access to all modules, 5 boosts/month, member discounts, advanced analytics.",
      status: "RECOMMENDED",
      className: "plan recommended",
    },
    {
      price: "$6",
      interval: "/ Month",
      name: "All Access+ (Enhanced)",
      idealFor: "Power Users, Teams, Businesses/creators",
      features: "All Access benefits + power-user & network perks",
      className: "plan",
    },
  ];
    const [showTable, showComparisonTable] = useState(false);
  return (
    <div>
      <div className="sec-subscribe sec-claim-info">
        <div className="container">
          <div className="text-inner">
            <p className="mb-4">
              Switch to event organizer to unlock group creation, event
              management, and analytics. Track engagement, ticket sales, and
              attendee insights. Select a plan to start organizing today! 🚀
            </p>
          </div>
          <div className="row plan-list">
            {plans.map((plan, index) => (
              <div className="col-md-6 col-lg-4 mb-4" key={index}>
                <Link href="" className={plan.className}>
                  <div className="plan-header">
                    <h2 className="plan-price">
                      {plan.price}
                      {plan.interval && (
                        <span className="plan-interval">{plan.interval}</span>
                      )}
                    </h2>
                    <h3 className="plan-name">{plan.name}</h3>
                  </div>
                  <div className="plan-details mt-auto">
                    <p className="plan-ideal-for mb-1">
                      Ideal For: {plan.idealFor}
                    </p>
                    <p className="plan-features mb-0">{plan.features}</p>
                  </div>
                  {plan.status && (
                    <div
                      className={`plan-status ${
                        plan.status === "ACTIVE" ? "status-active" : ""
                      } ${
                        plan.status === "RECOMMENDED"
                          ? "status-recommended"
                          : ""
                      }`}
                    >
                      <span>{plan.status}</span>
                    </div>
                  )}
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center detail-btn">
          <Link href="" className="text-purple " onClick={() => showComparisonTable(true)}>See Detailed Comparison</Link>
          </div>
        </div>
      </div>
         <ComparisonModal show={showTable} handleClose={() => showComparisonTable(false)} />
    </div>
  );
};

export default SubscriptionInfo;
