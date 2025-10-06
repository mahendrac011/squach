"use client";
import Image from "next/image";
import React, { useState } from 'react'
import CertificationSec from "../../../../public/images/certification-sec.png"
import LicenseCertificateModal from "./LicenseCertificateModal";
import { Button } from "react-bootstrap";


const LicenseCertification = () => {
  
          const [showCertificate, setShowCertificate] = useState(false);
      
          const handleCertificate = () => {
              setShowCertificate(true);
          };
         
          const handleCloseAll = () => {
              setShowCertificate(false);
          };

  return (
    <div className='licenseCertification-sec'>
        <h2>License / Certification</h2>
        <div className='row'>
            <div className='col-lg-4 col-md-6 mb-4'>
                <Button type="button" className='cretificate-box bg-transparent p-0 m-0 border-0' onClick={handleCertificate} >
                    <Image src={CertificationSec} alt=""></Image>
                </Button>
            </div>
        </div>
        <LicenseCertificateModal show={showCertificate} handleClose={handleCloseAll}/>
    </div>
  )
}

export default LicenseCertification