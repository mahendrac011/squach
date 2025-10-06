import React from 'react';
import Image from 'next/image';
import Bottle from "../../../../public/images/travel-tips-1.png";
import Blanket from "../../../../public/images/travel-tips-2.png";


const TravelTips = () => {
  return (
    <>
 <div className="travel-tips-sec p-16 bg-white custom-radius mt-3">
        <div className="head-details">
<h6 className='head-h6'>Travel Tips</h6>
        </div>

<div className="tips d-flex align-items-center mt-3 mb-3">
    <Image src={Bottle} alt="Bottle"/>
    <p className='px-2 mb-0'>Don’t Forget to carry water bottle for your journey ahead.</p>
</div>
<div className="tips d-flex align-items-center">
    <Image src={Blanket} alt="Blanket"/>
    <p className='px-2 mb-0'>Don’t forget to carry a blanket as it might be a chilly night.</p>
</div>

        </div>
        
    </>
  )
}

export default TravelTips