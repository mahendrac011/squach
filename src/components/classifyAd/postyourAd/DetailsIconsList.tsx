import Link from 'next/link'
import React from 'react'
import Image from "next/image";
import VehiclesImg from '../../../../public/images/vehiclesImg.png'
import RealestateImg from'../../../../public/images/realestateimg.png'
import JobsImg from'../../../../public/images/jobsimg.png'
import ServicesImg from'../../../../public/images/servicesimg.png'
import ElectronicsImg from'../../../../public/images/electronicsimg.png'
import FashionImg from'../../../../public/images/fashionimg.png'
import HomeGardenImg from'../../../../public/images/home-gardenimg.png'
import CommunityImage from'../../../../public/images/communityimage.png'
import PetsImg from'../../../../public/images/petsimg.png'

const DetailsIconsList = () => {
  return (
    <>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={VehiclesImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Vehicles</h3>
                  <span>Post ads to sell or rent vehicles</span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={RealestateImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Real Estate</h3>
                  <span>Find homes, apartments or land</span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={JobsImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Jobs</h3>
                  <span>Search full-time or part time job</span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={ServicesImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Services</h3>
                  <span>Book trusted service providers </span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={ElectronicsImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Electronics</h3>
                  <span>Phones, laptops, TVs & more</span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={FashionImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Fashion</h3>
                  <span>Shop Clothes, shoes & more</span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={HomeGardenImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Home & Garden</h3>
                  <span>Furniture, décor, tools & plants</span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={CommunityImage} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Community</h3>
                  <span>Events, activities, and groups</span>
                </div>
            </div>
        </Link>
      </div>
      <div className='col-lg-4 col-sm-6'>
        <Link href="" className='details-icons-list'>
            <div className='ListingcarBox details-icons-box bg-white position-relative w-100 m-0'>
                <div className='icons-top'>
                  <Image src={PetsImg} alt='' />
                </div>
                <div className='text-bottom'>
                  <h3>Pets</h3>
                  <span>Adopt, buy, or list pet services</span>
                </div>
            </div>
        </Link>
      </div>
    </>
  )
}

export default DetailsIconsList