"use client";
import Image from "next/image";
import React from 'react'
import Events from '../../../../public/images/red-carpet.png'
import CommunityImg from '../../../../public/images/communityImg.png'
import DataSecurity from '../../../../public/images/data-security.png'

const WantToCreate = () => {
  return (
    <div className='top-create-sec'>
        <div className='inner-top-create d-flex align-items-center justify-content-between gap-2 flex-md-nowrap flex-wrap'>
            <div className='left-text-box'>
                <h2>What do you want to create?</h2>
                <p>Click on options to create new events or group.</p>
            </div>
            <div className='right-text-box d-flex align-items-center flex-md-nowrap flex-wrap gap-2'>
                <div className='box-card p-16 d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={Events} alt=""></Image>
                    </div>
                    <div className='text-box'>
                        <span className="d-block">Create</span>
                        <p className="m-0 p-0">Events</p>
                    </div>
                </div>
                <div className='box-card p-16 d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={CommunityImg} alt=""></Image>
                    </div>
                    <div className='text-box'>
                        <span className="d-block">Create</span>
                        <p className="m-0 p-0">Group</p>
                    </div>
                </div>
                <div className='box-card p-16 d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={DataSecurity} alt=""></Image>
                    </div>
                    <div className='text-box'>
                        <span className="d-block">Explore</span>
                        <p className="m-0 p-0">Your Draft Box</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default WantToCreate