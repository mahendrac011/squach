"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Reminder from "../../../../public/images/reminder.png";
import ReminderNew from "../../../../public/images/reminder-new.png";
import GetSupport from "../../../../public/images/get-support-new.png";
import BusChange from "../../../../public/images/bus-stop.png";
import CancelBtn from "../../../../public/images/forbidden.png";
import BusChangeDatesModal from './BusChangeDatesModal';
import SquchmartPaymentSuccessful from './SquchmartPaymentSuccessful';
import AddReviewModal from './AddReviewModal';

const FeaturesBox = () => {
  const [showDateChange, setShowDateChange] = useState(false);
  const [showDateChange1, setShowDateChange1] = useState(false);
  const [showDateChange2, setShowDateChange2] = useState(false);
  return (
    <>
    <section className='features-box-sec mb-3 p-16 bg-white custom-radius'>
      <div className="row mx-auto">
          <div className="col-3 text-center">
              <Image src={ReminderNew} alt="" />
              <p className='mt-2'>Add Reminder</p>
          </div>
          <div className="col-3 text-center" onClick={() => setShowDateChange2(true)}>
              <Image src={GetSupport} alt="" />
              <p className='mt-2'>Get Support</p>
          </div>
          <div className="col-3 text-center" onClick={() => setShowDateChange1(true)}>
              <Image src={BusChange} alt="" />
              <p className='mt-2'>Bus Change</p>
          </div>
          <div className="col-3 text-center" onClick={() => setShowDateChange(true)}>
              <Image src={CancelBtn} alt="" />
              <p className='mt-2'>Cancel Booking</p>
          </div>
      </div>
    </section>

    <BusChangeDatesModal show={showDateChange} handleClose={() => setShowDateChange(false)}/>
    <SquchmartPaymentSuccessful show={showDateChange1} handleClose={() => setShowDateChange1(false)}/>
    <AddReviewModal show={showDateChange2} handleClose={() => setShowDateChange2(false)}/>
      
    </>
  )
}

export default FeaturesBox
