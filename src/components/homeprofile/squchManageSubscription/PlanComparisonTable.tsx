import React from "react";

const PlanComparisonTable = () => {
   return (
    <div>
      <div className="table-responsive">
        <table className="table table-bordered plan-table">
          <thead className="table-head">
            <tr>
              <th>Features</th>
              <th className="text-center">Free</th>
              <th>Pro (1 Module)</th>
              <th>All Access</th>
              <th>All Access+ (Enhanced)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Events/Groups/Bookings Per Month</td>
              <td className="text-center">2</td>
              <td className="text-center">Unlimited</td>
              <td className="text-center">Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td>Listings (Classifieds) Per Month</td>
              <td className="text-center">5</td>
              <td className="text-center">Unlimited</td>
              <td className="text-center">Unlimited</td>
              <td>Unlimited</td>
            </tr>
            <tr>
              <td>Boosts (Featured Listings/Events)</td>
              <td className="text-center">Paid Only</td>
              <td className="text-center">2/Month</td>
              <td className="text-center">Unlimited</td>
              <td>10/Month + Cross-Module Boosting</td>
            </tr>
            <tr>
              <td>Advanced Analytics</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="check" /> (Module)
              </td>
              <td className="text-center">
                <div className="check" /> (All)
              </td>
              <td>
                <div className="check" /> + Export/API/Partner Insights
              </td>
            </tr>
            <tr>
              <td>Branding/Customization</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="check" /> (Module)
              </td>
              <td className="text-center">
                <div className="check" /> (All)
              </td>
              <td>
                <div className="check" />
              </td>
            </tr>
            <tr>
              <td>VIP/Live Support</td>
              <td className="text-center">Community</td>
              <td className="text-center">Email</td>
              <td className="text-center">VIP</td>
              <td>Dedicated Rep/Priority Onboarding</td>
            </tr>
            <tr>
              <td>Member-Only Discounts</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="check" /> (Limit)
              </td>
              <td className="text-center">
                <div className="check" />
              </td>
              <td>
                <div className="check" /> + Local Partner Perks
              </td>
            </tr>
            <tr>
              <td>Referral/Earned Credits</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="check" />
              </td>
              <td>
                <div className="check" /> (Unlimited, Network Unlocks)
              </td>
            </tr>
            <tr>
              <td>Local Partner Rewards</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">Limited</td>
              <td>
                <div className="check" /> (Premium Partner Offers)
              </td>
            </tr>
            <tr>
              <td>Instant Payouts (Wallet)</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">1% Free</td>
              <td>Free For All Access+</td>
            </tr>
            <tr>
              <td>Booking/Listing Insurance</td>
              <td className="text-center">Paid</td>
              <td className="text-center">Paid</td>
              <td className="text-center">Discounted</td>
              <td>Free Or Priority Pricing</td>
            </tr>
            <tr>
              <td>Merchant/Team Tools</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td>
                <div className="check" /> (Multi-Admin, Reporting, API)
              </td>
            </tr>
            <tr>
              <td>Premium Analytics Add-On</td>
              <td className="text-center">Paid</td>
              <td className="text-center">Paid</td>
              <td className="text-center">$1 /Mo</td>
              <td>Included</td>
            </tr>
            <tr>
              <td>Feature Voting/Request Access</td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">
                <div className="icon-placeholder" />
              </td>
              <td className="text-center">Limited</td>
              <td>Early Access, Vote Weight, Roadmap Input</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlanComparisonTable;
