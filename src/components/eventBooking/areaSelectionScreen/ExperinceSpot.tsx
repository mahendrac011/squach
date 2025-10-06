"use client";
import Link from 'next/link';
import Image from "next/image";
import ExperinceImg from '../../../../public/images/experince-box.png'

const ExperinceSpot = () => {
  return (
    <div className='box-card p-24 experince-spot-sec mb-4'>
        <Image src={ExperinceImg} alt=''></Image>
    </div>
  )
}

export default ExperinceSpot