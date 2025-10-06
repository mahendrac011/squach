import Link from 'next/link'
import React from 'react'
import Image from "next/image";
import ImagesRoomCate1 from "../../../../public/images/about-place-img1.jpg"

const AboutPlace = () => {
  return (
    <div>
    
        <div className='aboutPlacesec'>
            <hr/>
            <h6 className='mb-3'>About this place</h6>
            <p className='mb-2'>An ensuite double bedroom in a spacious, comfortable flat, conveniently located on a quiet square by Dalston Junction station.  Just behind a high street with restaurants, bars, and ...</p>
            <Link href='' className='read-more'>Read more</Link>
            <hr/>
            <div className='aboutRoom'>
                <h6 className='mb-3'>About this place</h6>
                <div className='img-box mb-3'>
                    <Image src={ImagesRoomCate1}  alt="" />
                </div>
                <div className='content-box'>
                    <h6>Bedroom</h6>
                    <p>1 king bed</p>
                </div>
            </div>
            <hr/>
        </div>
       
    </div>
  )
}

export default AboutPlace
