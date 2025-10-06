"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsCat01 from "../../../../public/images/classifyBulding.png"

import 'bootstrap/dist/css/bootstrap.min.css'; 
import Link from "next/link";
import EventHosts from "./EventHosts";
import { Button } from "react-bootstrap";
import RentPropertyPhotosModal from "./RentPropertyPhotosModal";
import { useState } from "react";
import RentPropertyFloorPlanModal from "./RentPropertyFloorPlanModal";
import RentProperty3DView from "./RentProperty3DView";



const DetailsElectronicsLeft = () => {

    
        const [showPhotos, setShowPhotos] = useState(false);
        const [showFloorPlan, setShowFloorPlan] = useState(false);
        const [showView, setShowView] = useState(false);
    
        const handlePhotos = () => {
            setShowPhotos(true);
        };

        const handleFloorPlan = () => {
            setShowFloorPlan(true);
        };

        const handleView = () => {
            setShowView(true);
        };
       
        const handleCloseAll = () => {
            setShowPhotos(false);
            setShowFloorPlan(false);
            setShowView(false);
        };
  
  return (
    <div className='details-electronics-left-sec'>
        <div className='explore-categories-sec p-0 classify-cate-sec box-card'>
            <div className="card-slider-cate position-relative mb-4">
                <Swiper
                slidesPerView={1}
                spaceBetween={0} 
                pagination={{
                el: ".custom-pagination",
                clickable: true,}}
                breakpoints={{
                    300: { slidesPerView: 1, spaceBetween: 0 },
                }}
                modules={[Pagination, Navigation]}
                className="list-item-slider"
                >
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer  rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                </Swiper>
                <div className="custom-pagination"></div>
            </div>

            <div className="slider-details-bottom d-flex align-items-center justify-content-between gap-2 p-2 px-3">
                <div className="slider-details-left house-for-rent-sec">
                    <div className="btn-light-purple">House For Rent</div>
                    <div className="price-rent-house">
                        <sup>₦</sup>20,000/<sub>Monthly</sub>
                   </div>
                   <ul className="rent-details-sec p-0 m-0 d-flex align-items-center gap-1 list-unstyled flex-wrap">
                        <li className="d-flex align-items-center gap-1">
                            <span className="img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 13V9.5C1.50157 8.97005 1.71278 8.46225 2.08752 8.08752C2.46225 7.71278 2.97005 7.50157 3.5 7.5H12.5C13.03 7.50157 13.5377 7.71278 13.9125 8.08752C14.2872 8.46225 14.4984 8.97005 14.5 9.5V13M12 7.5H3V4.25C3.00099 3.91878 3.133 3.60142 3.36721 3.36721C3.60142 3.133 3.91878 3.00099 4.25 3H11.75C12.0812 3.00099 12.3986 3.133 12.6328 3.36721C12.867 3.60142 12.999 3.91878 13 4.25V7.5H12Z" stroke="#5D5D5D" stroke-linecap="round" stroke-linejoin="round"/><path d="M1.5 13V12.75C1.50058 12.5513 1.57978 12.3608 1.72031 12.2203C1.86083 12.0798 2.05127 12.0006 2.25 12H13.75C13.9487 12.0006 14.1392 12.0798 14.2797 12.2203C14.4202 12.3608 14.4994 12.5513 14.5 12.75V13M3.5 7.5V7C3.50074 6.73501 3.60634 6.48109 3.79371 6.29371C3.98109 6.10634 4.23501 6.00074 4.5 6H7C7.26499 6.00074 7.51891 6.10634 7.70629 6.29371C7.89366 6.48109 7.99926 6.73501 8 7M8 7V7.5M8 7C8.00074 6.73501 8.10634 6.48109 8.29371 6.29371C8.48109 6.10634 8.73501 6.00074 9 6H11.5C11.765 6.00074 12.0189 6.10634 12.2063 6.29371C12.3937 6.48109 12.4993 6.73501 12.5 7V7.5" stroke="#5D5D5D" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </span>
                            <span className="text">3bds</span>
                        </li>
                        <li>|</li>
                        <li className="d-flex align-items-center gap-1">
                            <span className="img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16753_22871)"><path d="M2.00195 8.722C2.00195 8.67067 2.00195 8.64467 2.00329 8.62333C2.01379 8.46182 2.08269 8.30964 2.19714 8.19519C2.31159 8.08074 2.46377 8.01184 2.62529 8.00133C2.64729 8 2.67195 8 2.72395 8H13.28C13.3313 8 13.3566 8 13.3786 8.00133C13.5401 8.01184 13.6923 8.08074 13.8068 8.19519C13.9212 8.30964 13.9901 8.46182 14.0006 8.62333C14.002 8.64467 14.002 8.67 14.002 8.722C14.002 8.98533 14.002 9.11733 13.9926 9.26533C13.8533 11.4567 11.9906 13.3913 9.80595 13.612C9.65862 13.6273 9.57262 13.6307 9.40062 13.6373C8.93462 13.6557 8.46832 13.6655 8.00195 13.6667C7.56862 13.6667 7.09262 13.6553 6.60329 13.6373C6.43129 13.6307 6.34529 13.6273 6.19862 13.6127C4.01329 13.3913 2.15062 11.4567 2.01195 9.26533C2.00195 9.11733 2.00195 8.98533 2.00195 8.722Z" stroke="#5D5D5D"/><path d="M4.0026 13.3333L3.33594 14.6667M12.0026 13.3333L12.6693 14.6667M1.33594 8H14.6693" stroke="#5D5D5D" stroke-linecap="round"/><path d="M1.50195 8.66634C1.50195 8.79895 1.55463 8.92613 1.6484 9.01989C1.74217 9.11366 1.86934 9.16634 2.00195 9.16634C2.13456 9.16634 2.26174 9.11366 2.35551 9.01989C2.44927 8.92613 2.50195 8.79895 2.50195 8.66634H1.50195ZM4.23262 5.82767L3.76729 6.01101C3.7919 6.07323 3.82876 6.12989 3.87567 6.17761C3.92258 6.22533 3.97859 6.26315 4.04039 6.28883C4.10218 6.3145 4.16851 6.32751 4.23542 6.32708C4.30234 6.32666 4.36849 6.3128 4.42995 6.28634L4.23262 5.82767ZM8.20595 4.11634L8.40395 4.57634C8.52328 4.52494 8.61791 4.42912 8.66781 4.30916C8.71771 4.18921 8.71896 4.05454 8.67129 3.93367L8.20595 4.11634ZM2.50195 8.66634V2.92301H1.50195V8.66634H2.50195ZM3.59195 1.83301C4.03795 1.83301 4.43862 2.10434 4.60395 2.51834L5.53262 2.14634C5.37755 1.75856 5.10986 1.42679 4.76408 1.19258C4.41829 0.958368 4.01026 0.833127 3.59262 0.833008L3.59195 1.83301ZM2.50195 2.92301C2.50195 2.32101 2.98995 1.83301 3.59195 1.83301L3.59262 0.833008C3.03832 0.833008 2.50605 1.0532 2.1141 1.44515C1.72215 1.83711 1.50195 2.36871 1.50195 2.92301H2.50195ZM4.60395 2.51834L4.85729 3.15034L5.78529 2.77901L5.53262 2.14634L4.60395 2.51834ZM4.69729 5.64434C4.52965 5.21692 4.533 4.74137 4.70662 4.31634L3.77995 3.93967C3.50953 4.60276 3.50542 5.3445 3.76729 6.01101L4.69729 5.64434ZM8.00862 3.65767L4.03462 5.36834L4.42995 6.28634L8.40329 4.57567L8.00862 3.65767ZM6.85662 3.37834C7.27129 3.55567 7.57995 3.89101 7.74129 4.29967L8.67129 3.93367C8.54422 3.60577 8.35309 3.30581 8.10905 3.05262C7.86501 2.79942 7.57295 2.59739 7.24995 2.45834L6.85662 3.37834ZM4.70662 4.31634C4.86327 3.92279 5.16014 3.60187 5.53995 3.41434L5.10262 2.51567C4.50103 2.81074 4.02989 3.31797 3.77995 3.93967L4.70662 4.31634ZM5.53995 3.41434C5.74383 3.31366 5.96711 3.25836 6.19441 3.25226C6.42171 3.24616 6.64764 3.28874 6.85662 3.37834L7.24995 2.45834C6.90907 2.31254 6.54071 2.24279 6.17009 2.25257C5.79947 2.26235 5.43534 2.3521 5.10262 2.51567L5.53995 3.41434Z" fill="#5D5D5D"/></g><defs><clipPath id="clip0_16753_22871"><rect width="16" height="16" fill="white"/></clipPath></defs></svg>
                            </span>
                            <span className="text">3 ba</span>
                        </li>
                        <li>|</li>
                        <li className="d-flex align-items-center gap-1">
                            <span className="img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 3.33333V12.6667C2 13.402 2.598 14 3.33333 14H12.6667C13.402 14 14 13.402 14 12.6667V3.33333C14 2.598 13.402 2 12.6667 2H3.33333C2.598 2 2 2.598 2 3.33333ZM12.668 12.6667H3.33333V3.33333H12.6667L12.668 12.6667Z" fill="#5D5D5D"/><path d="M9.99935 8.00033H11.3327V4.66699H7.99935V6.00033H9.99935V8.00033ZM7.99935 10.0003H5.99935V8.00033H4.66602V11.3337H7.99935V10.0003Z" fill="#5D5D5D"/></svg>
                            </span>
                            <span className="text">1940 sqft</span>
                        </li>
                   </ul>
                   <h5>3a Justice E.P. Sowah Ave, Accra, Ghana</h5>
                </div>
                <div className="slider-details-right">
                    <Link href="" className="headt-btn p-0 m-0 border-0 ">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="24" fill="#F6F6F6"/><path d="M28.0597 16.2354C26.2377 16.2354 24.6424 17.0189 23.648 18.3433C22.6536 17.0189 21.0583 16.2354 19.2362 16.2354C17.7858 16.237 16.3953 16.8139 15.3697 17.8395C14.3441 18.865 13.7673 20.2556 13.7656 21.7059C13.7656 27.8824 22.9236 32.8818 23.3136 33.0883C23.4164 33.1436 23.5313 33.1725 23.648 33.1725C23.7647 33.1725 23.8796 33.1436 23.9824 33.0883C24.3724 32.8818 33.5303 27.8824 33.5303 21.7059C33.5287 20.2556 32.9518 18.865 31.9262 17.8395C30.9006 16.8139 29.5101 16.237 28.0597 16.2354ZM23.648 31.6589C22.0368 30.7201 15.1774 26.4433 15.1774 21.7059C15.1788 20.6299 15.6069 19.5983 16.3677 18.8375C17.1286 18.0766 18.1602 17.6485 19.2362 17.6471C20.9524 17.6471 22.3933 18.5612 22.995 20.0295C23.0482 20.1589 23.1387 20.2697 23.2549 20.3476C23.3712 20.4255 23.508 20.4671 23.648 20.4671C23.7879 20.4671 23.9247 20.4255 24.041 20.3476C24.1573 20.2697 24.2477 20.1589 24.3009 20.0295C24.9027 18.5586 26.3436 17.6471 28.0597 17.6471C29.1358 17.6485 30.1673 18.0766 30.9282 18.8375C31.6891 19.5983 32.1172 20.6299 32.1186 21.7059C32.1186 26.4362 25.2574 30.7192 23.648 31.6589Z" fill="#3D3D3D"/></svg>
                    </Link>
                </div>
            </div>
                <div className="bottom-modal-rent-box w-100  p-3 pt-0 px-3">
                    <ul className="modal-gallery-rent-detailsp-0 m-0 list-unstyled d-flex align-items-center gap-2">
                        <li className="w-100">
                            <Button type="button" className="btn-border text-center bg-transparent w-100" onClick={handlePhotos}>
                                <span className="icons d-block">
                                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.403 3.5C18.127 2.488 17.258 1.757 16.1665 1.6785C14.8885 1.5865 12.9985 1.5 10.416 1.5C7.84902 1.5 5.96702 1.5855 4.68952 1.677C3.41102 1.768 2.43352 2.745 2.34252 4.024C2.25102 5.3015 2.16602 7.184 2.16602 9.75C2.16602 12.3325 2.25302 14.222 2.34452 15.5C2.42302 16.5915 3.15452 17.461 4.16602 17.7365" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.84302 8.5235C6.93402 7.245 7.91102 6.2685 9.19002 6.177C10.467 6.085 12.3495 6 14.916 6C17.4825 6 19.3645 6.0855 20.642 6.177C21.921 6.268 22.898 7.245 22.989 8.524C23.0805 9.8015 23.166 11.684 23.166 14.25C23.166 16.8165 23.0805 18.6985 22.989 19.9765C22.898 21.255 21.921 22.2315 20.642 22.323C19.3645 22.4145 17.482 22.5 14.916 22.5C12.3495 22.5 10.4675 22.4145 9.18952 22.323C7.91102 22.232 6.93452 21.255 6.84302 19.976C6.75102 18.699 6.66602 16.8165 6.66602 14.25C6.66602 11.6835 6.75152 9.8015 6.84302 8.5235Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M23.0871 18.1945C21.9596 17.1375 21.1471 16.4335 20.5831 15.9725C19.9141 15.425 19.0321 15.3455 18.3116 15.826C17.7566 16.196 16.9946 16.761 15.9991 17.6155C14.5191 16.2 13.4991 15.3105 12.8301 14.763C12.1611 14.2155 11.2791 14.1365 10.5586 14.6165C9.74861 15.1565 8.49711 16.1125 6.72461 17.7755M16.6641 11C16.6641 11.3978 16.8221 11.7794 17.1034 12.0607C17.3848 12.342 17.7663 12.5 18.1641 12.5C18.5619 12.5 18.9435 12.342 19.2248 12.0607C19.5061 11.7794 19.6641 11.3978 19.6641 11C19.6641 10.6022 19.5061 10.2206 19.2248 9.93934C18.9435 9.65804 18.5619 9.5 18.1641 9.5C17.7663 9.5 17.3848 9.65804 17.1034 9.93934C16.8221 10.2206 16.6641 10.6022 16.6641 11Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                </span>
                                <span className="text d-block">Photos</span>
                            </Button>
                        </li>  
                        <li className="w-100">
                            <Button type="button" className="btn-border text-center bg-transparent w-100"  onClick={handleFloorPlan}>
                                <span className="icons d-block">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H14M9 3V10M21 10H14M3 15H12" stroke="#262626" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                </span>
                                <span className="text d-block">Floor Plan</span>
                            </Button>
                        </li>  
                        <li className="w-100">
                            <Button type="button" className="btn-border text-center bg-transparent w-100" onClick={handleView} >
                                <span className="icons d-block">
                                    <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.3281 1.34766L21.5781 6.68831V15.9988C21.5781 16.4155 21.4684 16.8248 21.2601 17.1856C21.0518 17.5464 20.7522 17.8461 20.3913 18.0544L13.5149 22.0255C13.1541 22.2338 12.7448 22.3435 12.3281 22.3435C11.9115 22.3435 11.5022 22.2338 11.1413 22.0255L4.26494 18.0544C3.90411 17.8461 3.60447 17.5464 3.39615 17.1856C3.18782 16.8248 3.07814 16.4155 3.07812 15.9988V6.68831L12.3281 1.34766Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.3303 6.0957V12.0298M12.3303 12.0298L7.19141 14.9968M12.3303 12.0298L17.4692 14.9968" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                </span>
                                <span className="text d-block">3D View</span>
                            </Button>
                        </li>  
                    </ul>
                </div>
        </div>
        <div className="ven">
            <EventHosts />
        </div>

        <RentProperty3DView show={showView} handleClose={handleCloseAll}/>
        <RentPropertyFloorPlanModal show={showFloorPlan} handleClose={handleCloseAll}/>
        <RentPropertyPhotosModal show={showPhotos} handleClose={handleCloseAll}/>

    </div>
  )
}

export default DetailsElectronicsLeft