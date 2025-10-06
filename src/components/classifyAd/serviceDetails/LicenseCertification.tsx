"use client";
import Image from "next/image";
import React from 'react'
import CertificationSec from "../../../../public/images/certification-sec.png"

const LicenseCertification = () => {
  return (
    <div className='licenseCertification-sec'>
        <h2>License / Certification</h2>
        <div className='row'>
            <div className='col-lg-4 col-md-6 mb-4'>
                <div className='cretificate-box'>
                    <Image src={CertificationSec} alt=""></Image>
                </div>
            </div>
        </div>
    </div>
  )
}

export default LicenseCertification