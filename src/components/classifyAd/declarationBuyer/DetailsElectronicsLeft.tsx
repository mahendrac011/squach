"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsCat01 from "../../../../public/images/gallery-01-img.png"
import EventsCat02 from "../../../../public/images/gallery-02-img.png"
import EventsCat03 from "../../../../public/images/gallery-03-img.png"

import 'bootstrap/dist/css/bootstrap.min.css'; 
import Link from "next/link";
import EventHosts from "./EventHosts";



const DetailsElectronicsLeft = () => {
  return (
     <div className='event-hosts-sec  summery-sec'>
        <div className='box-card mb-4 p-24'> 
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2">
                <h6 className="mb-3">Ad Summery</h6>
            </div>
            <div className="img-gallery-sec">
                <ul className="p-0 m-0 d-flex gap-2 list-unstyled">
                    <li>
                        <Image src={EventsCat01} alt=""></Image>
                    </li>
                    <li>
                        <Image src={EventsCat02} alt=""></Image>
                    </li>
                    <li>
                        <Image src={EventsCat03} alt=""></Image>
                    </li>
                </ul>
            </div>
            <div className='details-electronic-sec'>
                <div className='top-details-electronic box-card p-0 pt-3'>
                    <p>Selling my Red iPhone 5s in great condition. It comes with 16GB RAM and 128GB storage, offering smooth performance and plenty of space. The vibrant red...</p>
                    <Link href="" className="text-link-box">Read more</Link>
                </div>
            </div>
        </div>

        <div className="ven">
            <EventHosts />
        </div>
    </div>
  )
}

export default DetailsElectronicsLeft