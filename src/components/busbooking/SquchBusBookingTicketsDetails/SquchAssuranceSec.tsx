import React from 'react';
import DetailLogo from "../../../../public/images/logo-sm.png";
import Image from 'next/image';

const SquchAssuranceSec = () => {
  return (
    <>
     <div className="assurance-sec p-16 bg-white custom-radius mt-3">
        <div className="head-details">
<h6 className='head-h6'>Squch Assurance</h6>
        </div> 
<div className="insurance-info mt-3">
    <div className="d-flex align-items-center">
    <div className='iconlogo'>
                    <Image src={DetailLogo} alt="" />
                </div>
                <div className="text-insurance">
                    <p className='mb-0'>1 Passenger insured</p>
                    <p className='mb-0'>Policy No - 12253248723649817</p>
                </div>
    </div>
</div>
        </div>
    </>
  )
}

export default SquchAssuranceSec  