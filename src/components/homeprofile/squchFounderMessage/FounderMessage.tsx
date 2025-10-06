import React from "react";
import Image from "next/image";
import FounderImg from "../../../../public/images/josephfounder.png";

const FounderMessage = () => {
  return (
    <div>
      <div className="sec-message-founder">
        <div className="container">
          <div className="row">
            <div className="col-lg-7 col-md-6 align-self-center">
              <div className="text-inner">
                <p className="mb-4 fw-normal">
                  "I'm Joseph Appleton, founder of Squch. I experienced
                  firsthand the stress of navigating multiple apps just to
                  complete simple daily tasks. I also saw how existing platforms
                  ignored the realities of underserved markets. So we built
                  Squch—for local businesses, everyday users, and underserved
                  communities. With your help, we’re launching something that’s
                  not just tech—it’s a digital infrastructure for progress."
                </p>
                <h5 className="signature mb-4">-Joseph Appleton.</h5>
              </div>
            </div>

            <div className="col-lg-5 col-md-6">
              <div className="d-flex justify-content-end h-100 founder position-relative z-1">
                <Image
                  src={FounderImg}
                  alt="Joseph Appleton"
                  className=" founder-img"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FounderMessage;
