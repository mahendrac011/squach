"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsCat01 from "../../../../public/images/community-image.png"

import 'bootstrap/dist/css/bootstrap.min.css'; 
import Link from "next/link";
import { Button } from "react-bootstrap";



const DetailsElectronicsLeft = () => {
  return (
    <div className='details-electronics-left-sec property-dashboard-sec'>
        <div className='explore-categories-sec p-0 classify-cate-sec box-card'>
            <div className="card-slider-cate position-relative mb-4">
                <Swiper
                slidesPerView={1}
                spaceBetween={0} 
                pagination={{
                el: ".custom-pagination", // ✅ Custom Pagination Element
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
                <div className="left-view-link-box position-absolute ps-3 text-btn-color-change">
                    <ul className="d-flex align-items-center gap-2 list-unstyled">
                        <li>
                            <Link href="" className="btn box-events-book bg-light-purple d-flex align-items-center gap-2">
                                <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.9655 3.838C11.948 3.7985 11.5245 2.859 10.583 1.9175C9.3285 0.663 7.744 0 6 0C4.256 0 2.6715 0.663 1.417 1.9175C0.475496 2.859 0.0499952 3.8 0.0344952 3.838C0.0117518 3.88916 0 3.94452 0 4.0005C0 4.05649 0.0117518 4.11185 0.0344952 4.163C0.0519953 4.2025 0.475496 5.1415 1.417 6.083C2.6715 7.33701 4.256 8.00001 6 8.00001C7.744 8.00001 9.3285 7.33701 10.583 6.083C11.5245 5.1415 11.948 4.2025 11.9655 4.163C11.9882 4.11185 12 4.05649 12 4.0005C12 3.94452 11.9882 3.88916 11.9655 3.838ZM6 7.20001C4.461 7.20001 3.1165 6.6405 2.0035 5.5375C1.54682 5.08335 1.15829 4.56548 0.849996 4C1.15821 3.43447 1.54674 2.91659 2.0035 2.4625C3.1165 1.3595 4.461 0.800001 6 0.800001C7.539 0.800001 8.8835 1.3595 9.9965 2.4625C10.4541 2.91648 10.8434 3.43436 11.1525 4C10.792 4.673 9.2215 7.20001 6 7.20001ZM6 1.6C5.52532 1.6 5.06131 1.74076 4.66663 2.00447C4.27195 2.26819 3.96434 2.64302 3.78269 3.08156C3.60104 3.5201 3.55351 4.00267 3.64611 4.46822C3.73872 4.93377 3.9673 5.36141 4.30294 5.69706C4.63859 6.03271 5.06623 6.26128 5.53178 6.35389C5.99734 6.44649 6.4799 6.39897 6.91844 6.21732C7.35698 6.03567 7.73181 5.72805 7.99553 5.33337C8.25924 4.93869 8.4 4.47468 8.4 4C8.39934 3.36369 8.14627 2.75362 7.69633 2.30368C7.24638 1.85373 6.63632 1.60066 6 1.6ZM6 5.6C5.68355 5.6 5.37421 5.50617 5.11109 5.33035C4.84797 5.15454 4.64289 4.90466 4.52179 4.6123C4.40069 4.31993 4.36901 3.99823 4.43074 3.68786C4.49248 3.37749 4.64486 3.0924 4.86863 2.86863C5.09239 2.64487 5.37749 2.49248 5.68786 2.43075C5.99823 2.36901 6.31993 2.40069 6.61229 2.52179C6.90466 2.64289 7.15454 2.84797 7.33035 3.11109C7.50616 3.37421 7.6 3.68355 7.6 4C7.6 4.42435 7.43143 4.83132 7.13137 5.13137C6.83131 5.43143 6.42435 5.6 6 5.6Z" fill="#7C3BC7"/></svg>
                                <span>32 Views</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className="btn box-events-book bg-light-purple d-flex align-items-center gap-2 bg-lighter-orange">
                                <svg width="9" height="8" viewBox="0 0 9 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.49023 0.323242C7.68962 0.32343 8.66504 1.30125 8.66504 2.5127C8.665 3.01219 8.58557 3.47291 8.44727 3.90039L8.44629 3.90234C8.11446 4.95243 7.43343 5.80234 6.69336 6.43848C5.95176 7.07583 5.1694 7.48302 4.66895 7.65332L4.66504 7.6543C4.63396 7.66521 4.57194 7.67676 4.49414 7.67676C4.41627 7.67673 4.35421 7.66523 4.32324 7.6543L4.32031 7.65332L4.12012 7.57812C3.62499 7.37753 2.94496 6.9963 2.2959 6.43848C1.55572 5.80232 0.873863 4.95257 0.541992 3.90234V3.90039L0.449219 3.57324C0.368497 3.23997 0.323269 2.88725 0.323242 2.5127C0.323242 1.30113 1.29948 0.323242 2.49902 0.323242C3.20572 0.32329 3.83965 0.66738 4.23535 1.19629L4.49414 1.54199L4.75391 1.19629C5.14964 0.667388 5.78351 0.323242 6.49023 0.323242Z" fill="#F35940" stroke="#F35940" stroke-width="0.647191"/></svg>
                                <span>10 Likes</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className='details-icons-list px-3 mb-4 d-block text-purple pt-4 pb-2'>
                <div className='inner-details-icons inner-details-icons-3 d-flex flex-wrap list-unstyled p-0 m-0'>
                    <div className='details-icons-box light-lavender position-relative'>
                        <div className='icons-top'>
                            <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.32988 12V7.888H0.081875V6.864H1.32988V5.552H0.081875V4.528H1.32988V0.575999H2.99388L4.51388 4.528H6.40188V0.575999H7.66588V4.528H8.91388V5.552H7.66588V6.864H8.91388V7.888H7.66588V12H5.98588L4.46588 7.888H2.57788V12H1.32988ZM2.57788 6.864H4.08188L3.60188 5.552H2.54588L2.57788 6.864ZM6.40188 9.744H6.46588L6.41788 7.888H5.74588L6.40188 9.744ZM2.54588 4.528H3.21788L2.54588 2.544H2.48188L2.54588 4.528ZM5.36188 6.864H6.43388L6.40188 5.552H4.88188L5.36188 6.864Z" fill="#652669"/>
                            </svg>
                        </div>
                        <div className='text-bottom'>
                            <h3>2,00,000</h3>
                            <span>Total Funds</span>
                        </div>
                    </div>
                    <div className='details-icons-box light-pink position-relative'>
                        <div className='icons-top'>
                            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.16536 7.9987C10.0063 7.9987 11.4987 6.50631 11.4987 4.66536C11.4987 2.82442 10.0063 1.33203 8.16536 1.33203C6.32442 1.33203 4.83203 2.82442 4.83203 4.66536C4.83203 6.50631 6.32442 7.9987 8.16536 7.9987Z" stroke="#652669" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M2.43945 14.6667C2.43945 12.0867 5.00612 10 8.16612 10C8.80612 10 9.42612 10.0867 10.0061 10.2467" stroke="#652669" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M14.8333 11.9987C14.8333 12.4987 14.6933 12.972 14.4467 13.372C14.3067 13.612 14.1267 13.8254 13.92 13.9987C13.4533 14.4187 12.84 14.6654 12.1667 14.6654C11.1933 14.6654 10.3467 14.1454 9.88666 13.372C9.63999 12.972 9.5 12.4987 9.5 11.9987C9.5 11.1587 9.88667 10.4054 10.5 9.9187C10.96 9.55203 11.54 9.33203 12.1667 9.33203C13.64 9.33203 14.8333 10.5254 14.8333 11.9987Z" stroke="#652669" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M11.125 12.001L11.785 12.661L13.205 11.3477" stroke="#652669" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>

                        </div>
                        <div className='text-bottom'>
                            <h3>05</h3>
                            <span>Volunteer</span>
                        </div>
                    </div>
                    <div className='details-icons-box light-baby-blue position-relative'>
                        <div className='icons-top'>
                            <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_514_317797)">
                            <path d="M3.68628 10.1731L2.2221 7.77679C1.76414 7.05689 0.905638 7.60939 1.21048 8.25929C1.42389 8.70216 2.26976 10.8088 2.90504 12.2063C3.362 13.2115 3.54644 13.4692 4.35306 14.2024L5.57928 15.317V15.6882M13.9816 10.1731L15.4458 7.77679C15.9038 7.05689 16.7623 7.60939 16.4574 8.25929C16.244 8.70216 15.3981 10.8088 14.7629 12.2063C14.3059 13.2115 14.1215 13.4692 13.3148 14.2024L12.0886 15.317V15.6882M4.7054 12.7105C4.36362 12.159 4.01597 11.4417 3.73841 10.7402C3.63257 10.4727 3.59113 10.1839 3.81772 9.9935C4.04428 9.80307 4.37937 9.82744 4.56234 10.0476C4.73769 10.2587 5.77574 11.5635 5.95106 11.7745C6.91852 12.9389 8.64395 13.2667 8.83398 15.2516C9.02404 13.2667 10.7494 12.9389 11.7169 11.7745C11.8922 11.5635 12.9303 10.2587 13.1056 10.0476C13.2886 9.82744 13.6237 9.80307 13.8502 9.9935C14.0768 10.184 14.0354 10.4727 13.9296 10.7402C13.652 11.4417 13.3043 12.159 12.9626 12.7105" stroke="#652669" stroke-width="0.8" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M8.83398 15.25V15.6866" stroke="#652669" stroke-width="0.8" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round"/>
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M8.83488 0.3125L12.8944 2.65624V7.34372L8.83488 9.68746L4.77539 7.34372V2.65624L8.83488 0.3125Z" stroke="#652669" stroke-width="0.8" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M12.6942 2.77344L8.83441 5.0019L4.97461 2.77344" stroke="#652669" stroke-width="0.8" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M8.83398 0.46875V9.53118" stroke="#652669" stroke-width="0.8" stroke-miterlimit="22.9256" stroke-linecap="round" stroke-linejoin="round"/>
                            </g>
                            <defs>
                            <clipPath id="clip0_514_317797">
                            <rect width="16" height="16" fill="white" transform="translate(0.833984)"/>
                            </clipPath>
                            </defs>
                            </svg>
                        </div>
                        <div className='text-bottom'>
                            <h3>0</h3>
                            <span>Asset Donation</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        
    </div>
  )
}

export default DetailsElectronicsLeft