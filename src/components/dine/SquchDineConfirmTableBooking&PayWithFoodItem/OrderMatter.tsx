import React from 'react'
import Image from "next/image";
import PaymentLogo1 from "../../../../public/images/delivery-order-matter.png";

const OrderMatter = () => {
  return (
    <div>
        <div className='booking-summary-box bg-white rounded-radius'>
            <div className='image-box'>
                <Image src={PaymentLogo1} alt='delivery-order-matter' />
            </div>
            <div className='heading-box'>
                <h3 className='card-billing-title mt-4 mb-2'>Make Your Order Matter</h3> 
                <p className='sub-heading'>We Donate 5% of our profits to a charity you choose. Select a cause bellow to learn more.</p>
            </div>
            <div className='list-matter d-flex flex-column list-unstyled m-0'>
                <div className='matter-item d-flex align-items-center light-bdr border-radius-8 p-3 gap-3 mb-2'>
                    <span>
                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M22.2686 7.54597L10.2686 19.546C10.164 19.6509 10.0398 19.7341 9.9031 19.7909C9.76635 19.8476 9.61974 19.8769 9.47168 19.8769C9.32361 19.8769 9.177 19.8476 9.04026 19.7909C8.90351 19.7341 8.77932 19.6509 8.6748 19.546L3.4248 14.296C3.32016 14.1913 3.23715 14.0671 3.18051 13.9304C3.12388 13.7936 3.09473 13.6471 3.09473 13.4991C3.09473 13.3511 3.12388 13.2046 3.18051 13.0678C3.23715 12.9311 3.32016 12.8069 3.4248 12.7022C3.52945 12.5976 3.65368 12.5146 3.79041 12.4579C3.92714 12.4013 4.07368 12.3721 4.22168 12.3721C4.36967 12.3721 4.51622 12.4013 4.65294 12.4579C4.78967 12.5146 4.91391 12.5976 5.01855 12.7022L9.47262 17.1563L20.6767 5.9541C20.888 5.74276 21.1747 5.62402 21.4736 5.62402C21.7724 5.62402 22.0591 5.74276 22.2704 5.9541C22.4818 6.16544 22.6005 6.45209 22.6005 6.75098C22.6005 7.04986 22.4818 7.33651 22.2704 7.54785L22.2686 7.54597Z" fill="#78297F"/>
                        </svg>
                    </span>
                    <div className='matter-text flex-grow-1'>
                        <h4 className='matter-title mb-1'>Ghana Food Movement</h4>
                        <p className='matter-desc'>Supporting sustainable food systems and reducing hunger across Ghana.</p>
                    </div>  
                </div>
                <div className='matter-item d-flex align-items-center light-bdr border-radius-8 p-3 gap-3 mb-2'>
                    <span>
                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21.8477 12C21.8477 12.2984 21.7291 12.5845 21.5182 12.7955C21.3072 13.0065 21.021 13.125 20.7227 13.125H13.5977V20.25C13.5977 20.5484 13.4791 20.8345 13.2682 21.0455C13.0572 21.2565 12.771 21.375 12.4727 21.375C12.1743 21.375 11.8881 21.2565 11.6772 21.0455C11.4662 20.8345 11.3477 20.5484 11.3477 20.25V13.125H4.22266C3.92429 13.125 3.63814 13.0065 3.42716 12.7955C3.21618 12.5845 3.09766 12.2984 3.09766 12C3.09766 11.7016 3.21618 11.4155 3.42716 11.2045C3.63814 10.9935 3.92429 10.875 4.22266 10.875H11.3477V3.75C11.3477 3.45163 11.4662 3.16548 11.6772 2.9545C11.8881 2.74353 12.1743 2.625 12.4727 2.625C12.771 2.625 13.0572 2.74353 13.2682 2.9545C13.4791 3.16548 13.5977 3.45163 13.5977 3.75V10.875H20.7227C21.021 10.875 21.3072 10.9935 21.5182 11.2045C21.7291 11.4155 21.8477 11.7016 21.8477 12Z" fill="#78297F"/>
                        </svg>
                    </span>
                    <div className='matter-text flex-grow-1'>
                        <h4 className='matter-title mb-1'>Dream Big Ghana</h4>
                        <p className='matter-desc'>Empowering communities through education, sports, and sanitation programs.</p>
                    </div>  
                </div>
                                  
                <div className='matter-item d-flex align-items-center light-bdr border-radius-8 p-3 gap-3'>
                    <span>
                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21.8477 12C21.8477 12.2984 21.7291 12.5845 21.5182 12.7955C21.3072 13.0065 21.021 13.125 20.7227 13.125H13.5977V20.25C13.5977 20.5484 13.4791 20.8345 13.2682 21.0455C13.0572 21.2565 12.771 21.375 12.4727 21.375C12.1743 21.375 11.8881 21.2565 11.6772 21.0455C11.4662 20.8345 11.3477 20.5484 11.3477 20.25V13.125H4.22266C3.92429 13.125 3.63814 13.0065 3.42716 12.7955C3.21618 12.5845 3.09766 12.2984 3.09766 12C3.09766 11.7016 3.21618 11.4155 3.42716 11.2045C3.63814 10.9935 3.92429 10.875 4.22266 10.875H11.3477V3.75C11.3477 3.45163 11.4662 3.16548 11.6772 2.9545C11.8881 2.74353 12.1743 2.625 12.4727 2.625C12.771 2.625 13.0572 2.74353 13.2682 2.9545C13.4791 3.16548 13.5977 3.45163 13.5977 3.75V10.875H20.7227C21.021 10.875 21.3072 10.9935 21.5182 11.2045C21.7291 11.4155 21.8477 11.7016 21.8477 12Z" fill="#78297F"/>
                        </svg>
                    </span>
                    <div className='matter-text flex-grow-1'>
                        <h4 className='matter-title mb-1'>Health Access Network</h4>
                        <p className='matter-desc'>Providing essential healthcare services to underserved rural areas.</p>
                    </div>  
                </div>
            </div>
        </div>
    </div>
  )
}

export default OrderMatter