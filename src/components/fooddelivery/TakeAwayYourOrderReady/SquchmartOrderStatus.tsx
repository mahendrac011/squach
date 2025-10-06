"use client";
import Link from 'next/link'
import Image from "next/image";
import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Accordion from 'react-bootstrap/Accordion';

import SquchMartamico from '../../../../public/images/order-placed-img3.png'
import ModalAddCustomerReviews from './ModalAddCustomerReviews';

// import DeliveryMart from '../../../../public/images/delivery-partner-mart.png'
// import CouponsOffers from './CouponsOffers';
// import BillingSummery from './BillingSummery';
// import SquchmartConfirmError from './SquchmartConfirmError';



const SquchmartOrderStatus = () => {
    const [showAddCustomerReviews, setAddCustomerReviews] = useState(false);
  return (
    <div className='squchmart-sec bg-white rounded-radius booking-summary-cart-sec delivery-order-status'>
        <div className='squchmart-box'>
                <div className='booking-summary-box bg-white rounded-radius'>
                    <div className='biggie-mart-sec'>
                        <div className='top-biggie-mart d-flex flex-wrap align-items-center justify-content-between gap-2'>
                            <div className='left-biggie-mart'>
                                <h2>Ubuntu Emporium</h2>
                                <p>21 Dr Isert St, Accra, Ghana</p>
                            </div>
                            <div className='right-biggie-mart'>
                                <ul className='d-flex flex-wrap align-items-center justify-content-center gap-2'>
                                    <li>
                                        <Link className='btn btn-light-grey d-flex align-items-center justify-content-center gap-1' href="">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" rx="10" stroke="#F6F6F6"/><path d="M17.7612 14.9317C17.7612 15.2122 17.6989 15.5005 17.5664 15.7811C17.434 16.0616 17.2625 16.3265 17.0366 16.5759C16.6547 16.9966 16.234 17.3005 15.7586 17.4953C15.2911 17.6902 14.7846 17.7914 14.2392 17.7914C13.4444 17.7914 12.595 17.6044 11.6989 17.2226C10.8028 16.8408 9.90669 16.3265 9.01838 15.6798C8.12227 15.0252 7.27292 14.3005 6.46253 13.4979C5.65994 12.6876 4.93526 11.8382 4.28851 10.9499C3.64955 10.0616 3.13526 9.17327 2.76123 8.29275C2.38721 7.40443 2.2002 6.55508 2.2002 5.74469C2.2002 5.21482 2.2937 4.70833 2.48071 4.2408C2.66773 3.76547 2.96383 3.32911 3.37682 2.9395C3.87552 2.44859 4.42097 2.20703 4.9976 2.20703C5.21578 2.20703 5.43396 2.25378 5.62877 2.34729C5.83136 2.4408 6.01059 2.58106 6.15085 2.78365L7.95864 5.33171C8.0989 5.52651 8.2002 5.70573 8.27033 5.87716C8.34046 6.0408 8.37942 6.20443 8.37942 6.35249C8.37942 6.5395 8.32487 6.72651 8.21578 6.90573C8.11448 7.08495 7.96643 7.27197 7.77942 7.45898L7.18721 8.07456C7.10149 8.16028 7.06253 8.26158 7.06253 8.38625C7.06253 8.44859 7.07033 8.50314 7.08591 8.56547C7.10929 8.62781 7.13266 8.67456 7.14825 8.72132C7.28851 8.97846 7.53007 9.31353 7.87292 9.71872C8.22357 10.1239 8.5976 10.5369 9.00279 10.9499C9.42357 11.3629 9.82877 11.7447 10.2418 12.0953C10.6469 12.4382 10.982 12.672 11.2469 12.8122C11.2859 12.8278 11.3327 12.8512 11.3872 12.8746C11.4495 12.8979 11.5119 12.9057 11.582 12.9057C11.7145 12.9057 11.8158 12.859 11.9015 12.7733L12.4937 12.1889C12.6885 11.994 12.8755 11.846 13.0547 11.7525C13.234 11.6434 13.4132 11.5889 13.608 11.5889C13.756 11.5889 13.9119 11.62 14.0833 11.6901C14.2547 11.7603 14.434 11.8616 14.6288 11.994L17.208 13.8252C17.4106 13.9655 17.5508 14.1291 17.6366 14.3239C17.7145 14.5187 17.7612 14.7135 17.7612 14.9317Z" stroke="#262626" strokeWidth="1.4026" strokeMiterlimit="10"/></svg>
                                            Call Mart/Store
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className='btn btn-light-grey d-flex align-items-center justify-content-center gap-1' href="">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.66699 18.5998C6.43366 18.5998 6.19198 18.5415 5.97531 18.4249C5.50031 18.1749 5.20866 17.6748 5.20866 17.1415V15.9582C2.69199 15.6999 1.04199 13.8498 1.04199 11.1998V6.19987C1.04199 3.3332 2.96699 1.4082 5.83366 1.4082H14.167C17.0337 1.4082 18.9587 3.3332 18.9587 6.19987V11.1998C18.9587 14.0665 17.0337 15.9915 14.167 15.9915H11.0253L7.4753 18.3582C7.23363 18.5166 6.95033 18.5998 6.66699 18.5998ZM5.83366 2.64986C3.68366 2.64986 2.29199 4.04153 2.29199 6.19153V11.1916C2.29199 13.3416 3.68366 14.7332 5.83366 14.7332C6.17533 14.7332 6.45866 15.0166 6.45866 15.3582V17.1332C6.45866 17.2416 6.52533 17.2916 6.567 17.3166C6.60866 17.3416 6.692 17.3666 6.78367 17.3082L10.492 14.8416C10.592 14.7749 10.717 14.7332 10.842 14.7332H14.1753C16.3253 14.7332 17.717 13.3416 17.717 11.1916V6.19153C17.717 4.04153 16.3253 2.64986 14.1753 2.64986H5.83366Z" fill="#262626"/><path d="M9.99952 10.0918C9.65786 10.0918 9.37452 9.80846 9.37452 9.4668V9.29183C9.37452 8.32516 10.0828 7.85015 10.3495 7.66682C10.6578 7.45849 10.7578 7.31683 10.7578 7.10016C10.7578 6.68349 10.4162 6.3418 9.99952 6.3418C9.58286 6.3418 9.24121 6.68349 9.24121 7.10016C9.24121 7.44183 8.95788 7.72516 8.61621 7.72516C8.27454 7.72516 7.99121 7.44183 7.99121 7.10016C7.99121 5.99183 8.89119 5.0918 9.99952 5.0918C11.1079 5.0918 12.0078 5.99183 12.0078 7.10016C12.0078 8.05016 11.3079 8.52514 11.0495 8.70014C10.7245 8.91681 10.6245 9.0585 10.6245 9.29183V9.4668C10.6245 9.8168 10.3412 10.0918 9.99952 10.0918Z" fill="#262626"/><path d="M10 12.166C9.65 12.166 9.375 11.8827 9.375 11.541C9.375 11.1993 9.65833 10.916 10 10.916C10.3417 10.916 10.625 11.1993 10.625 11.541C10.625 11.8827 10.35 12.166 10 12.166Z" fill="#262626"/></svg>
                                            Need help
                                        </Link>
                                    </li>
                                     <li>
                                        <Link className='btn btn-light-grey d-flex align-items-center justify-content-center gap-1' href="">
                                            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 4C7.50555 4 7.0222 4.14662 6.61107 4.42133C6.19995 4.69603 5.87952 5.08648 5.6903 5.54329C5.50108 6.00011 5.45157 6.50277 5.54804 6.98773C5.6445 7.47268 5.8826 7.91814 6.23223 8.26777C6.58186 8.6174 7.02732 8.8555 7.51227 8.95196C7.99723 9.04843 8.49989 8.99892 8.95671 8.8097C9.41352 8.62048 9.80397 8.30005 10.0787 7.88893C10.3534 7.4778 10.5 6.99445 10.5 6.5C10.5 5.83696 10.2366 5.20107 9.76777 4.73223C9.29893 4.26339 8.66304 4 8 4ZM8 8C7.70333 8 7.41332 7.91203 7.16664 7.7472C6.91997 7.58238 6.72771 7.34811 6.61418 7.07403C6.50065 6.79994 6.47094 6.49834 6.52882 6.20736C6.5867 5.91639 6.72956 5.64912 6.93934 5.43934C7.14912 5.22956 7.41639 5.0867 7.70736 5.02882C7.99834 4.97094 8.29994 5.00065 8.57403 5.11418C8.84811 5.22771 9.08238 5.41997 9.2472 5.66664C9.41203 5.91332 9.5 6.20333 9.5 6.5C9.5 6.89782 9.34196 7.27936 9.06066 7.56066C8.77936 7.84196 8.39782 8 8 8ZM8 1C6.54182 1.00165 5.14383 1.58165 4.11274 2.61274C3.08165 3.64383 2.50165 5.04182 2.5 6.5C2.5 8.4625 3.40688 10.5425 5.125 12.5156C5.89701 13.4072 6.76591 14.2101 7.71562 14.9094C7.7997 14.9683 7.89985 14.9999 8.0025 14.9999C8.10515 14.9999 8.20531 14.9683 8.28938 14.9094C9.23734 14.2098 10.1046 13.4069 10.875 12.5156C12.5906 10.5425 13.5 8.4625 13.5 6.5C13.4983 5.04182 12.9184 3.64383 11.8873 2.61274C10.8562 1.58165 9.45818 1.00165 8 1ZM8 13.875C6.96688 13.0625 3.5 10.0781 3.5 6.5C3.5 5.30653 3.97411 4.16193 4.81802 3.31802C5.66193 2.47411 6.80653 2 8 2C9.19347 2 10.3381 2.47411 11.182 3.31802C12.0259 4.16193 12.5 5.30653 12.5 6.5C12.5 10.0769 9.03312 13.0625 8 13.875Z" fill="black"/></svg>
                                            Direction
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                       
                        <div className='biggie-mart-bottom-details'>
                            <div className='biggie-mart-box d-flex justify-content-between align-items-end'>
                                <div className='biffie-left-mart'>
                                    <h5>Order ID</h5>
                                    <p>F90215216</p>
                                </div>
                                <span className='distance light-green-bg'>Ready For Pickup</span>
                            </div>
                            <div className="separatebar"></div>
                            <div className='biggie-mart-box d-flex justify-content-between  align-items-end'>
                                <div className='biffie-left-mart'>
                                    <h5>Order Date & Time</h5>
                                    <p>Wed, 07 Jan 2025 at 07:00 PM</p>
                                </div>
                            </div>
                             <div className="separatebar"></div>
                            <div className='biggie-mart-box d-flex justify-content-between  align-items-end'>
                                <div className='biffie-left-mart'>
                                    <h5>Pickup From Store <small> ( No delivery fee )</small></h5>
                                    <p>21 Dr Isert St, 1035 Ghana Accra</p>
                                </div>
                            </div>
                             <div className="separatebar"></div>
                             <div className='biggie-mart-box d-flex justify-content-between align-items-end'>
                                <div className='biffie-left-mart'>
                                    <h5>Ready for pickup between</h5>
                                    <p>07:40 PM<span> - </span>  08:00 PM</p>
                                </div>
                                <div className="mb-0">
                                    <Link  onClick={() => setAddCustomerReviews(true)}  className="btn border-purpal d-flex gap-2" href=""><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 6L13.434 8.77725L16.5 9.22275L14.25 11.25L15 14.25L12 12.5625L9 14.25L9.75 11.25L7.5 9.22275L10.65 8.77725L12 6Z" fill="#652669"/>
<path d="M13.302 22.5L12 21.75L15 16.5H19.5C19.6971 16.5003 19.8923 16.4617 20.0744 16.3864C20.2565 16.3111 20.422 16.2007 20.5613 16.0613C20.7007 15.922 20.8111 15.7565 20.8864 15.5744C20.9617 15.3923 21.0003 15.1971 21 15V6C21.0003 5.80293 20.9617 5.60775 20.8864 5.42562C20.8111 5.2435 20.7007 5.07803 20.5613 4.93868C20.422 4.79933 20.2565 4.68885 20.0744 4.61358C19.8923 4.5383 19.6971 4.4997 19.5 4.5H4.5C4.30293 4.4997 4.10775 4.5383 3.92562 4.61358C3.7435 4.68885 3.57803 4.79933 3.43868 4.93868C3.29933 5.07803 3.18885 5.2435 3.11358 5.42562C3.0383 5.60775 2.9997 5.80293 3 6V15C2.9997 15.1971 3.0383 15.3923 3.11358 15.5744C3.18885 15.7565 3.29933 15.922 3.43868 16.0613C3.57803 16.2007 3.7435 16.3111 3.92562 16.3864C4.10775 16.4617 4.30293 16.5003 4.5 16.5H11.25V18H4.5C3.70435 18 2.94129 17.6839 2.37868 17.1213C1.81607 16.5587 1.5 15.7956 1.5 15V6C1.5 5.20435 1.81607 4.44129 2.37868 3.87868C2.94129 3.31607 3.70435 3 4.5 3H19.5C20.2956 3 21.0587 3.31607 21.6213 3.87868C22.1839 4.44129 22.5 5.20435 22.5 6V15C22.5 15.7956 22.1839 16.5587 21.6213 17.1213C21.0587 17.6839 20.2956 18 19.5 18H15.8738L13.302 22.5Z" fill="#652669"/>
</svg>
 Share Your Review</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                <div className="order-status-timeline d-md-flex align-items-start gap-4 mt-4">
                  
                    <ul className="timeline-content flex-grow-1 m-0">
                        <li className='active'>
                            <span className='listdots'></span>
                            <h5>Order Placed!</h5>
                            <p>The store will confirm your order shortly.</p>
                        </li>
                        <li className='active'>
                            <span className='listdots'></span>
                            <h5>Preparing Your Order</h5>
                            <p>The kitchen is getting started on your meal.</p>
                        </li>
                        <li className='active'>
                            <span className='listdots'></span>
                            <h5 className='green-color d-flex align-items-center'>
                            
                            <svg class="me-2" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="#23B674" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M7.75 11.9999L10.58 14.8299L16.25 9.16992" stroke="#23B674" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>
                                Order Ready For Pickup
                            
                            </h5>
                            <p>Your order is ready! please collect it from the restaurant and enjoy your meal.</p>
                        </li>
                    </ul>
                    <div className="timeline-image ms-auto d-md-block mt-4">
                        <Image src={SquchMartamico} alt="Order Receipt" width={330} height={160} />
                    </div>
                </div>
                </div>
        </div>
        <ModalAddCustomerReviews show={showAddCustomerReviews} handleClose={() => setAddCustomerReviews(false)}/>
    </div>
  )
}

export default SquchmartOrderStatus