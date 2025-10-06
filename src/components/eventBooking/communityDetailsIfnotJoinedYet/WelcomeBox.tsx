"use client";
import React, { useState } from 'react'
import Image from "next/image";
import WelcomImg from "../../../../public/images/welcom-img.png"
import Link from 'next/link';
import { Button } from 'react-bootstrap';
import ReportCommunityModal from './ReportCommunityModal';
const WelcomeBox = () => {

  return (
    <div className='box-card welcome-sec mb-4 p-24'>
        <div className='welcome-box position-relative text-center'>
            <Image src={WelcomImg} alt=''></Image>
            <div className='text-box'>
                <h3>Join The Community!</h3>
                <p>Join the community to unlock exclusive features, including the ability to create discussions, access community media, and participate in community-specific events.</p>
                <Button className='btn btn-primary mt-3' >Request to Join </Button>
            </div>
        </div>
    </div>
  )
}

export default WelcomeBox