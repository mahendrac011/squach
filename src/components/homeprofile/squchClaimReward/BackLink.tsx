import Image from 'next/image';
import React from 'react'
import ClaimBg from "../../../../public/images/bg-claimreward.png"

const BackLink = () => {
  return (
    <div className=' px-3 text-center'>
        <div className="back-toolbar">
                                <div className="d-flex align-items-center">
                                    <a className="btn btn-back" href="">
                                        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.57 5.97461L3.5 12.0446L9.57 18.1146" stroke="#652669" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20.4999 12.0449H3.66992" stroke="#652669" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"></path></svg></a>
                                        <div className="toolbar-title d-none d-md-block">
                                        <h2 className="heading02 m-0 d-block">Claim Your Rewards</h2>                                       
                                    </div>
                                </div>
                            </div>
           {/* Section background via CSS */}
      <div className="section-block claim-bg position-absolute top-0 start-0 w-100 h-100 z-0" />

    
    </div>
  )
}

export default BackLink;