"use client";
import React, { useState } from 'react'
import Link from 'next/link'
import Image from "next/image";

import Trans01 from '../../../../public/images/trans-img.png'

const Transactions = () => {
  return (
    <div className='all-transactions-sec pb-5'>
        <div className='search-top'>
            <h6 className='mb-3'>Transaction History</h6>
            <div className="search-box d-flex align-items-center mb-4 ">
                <div className='searchbar w-100'>
                    <div className="position-relative">
                        <button className="icon-button icon-search position-absolute start-0">
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="16" fill="#E7E7E7"/><g clip-path="url(#clip0_17030_53704)"><path d="M22.5315 21.4703L19.5634 18.5009C20.4533 17.3412 20.8688 15.8864 20.7256 14.4316C20.5823 12.9768 19.8911 11.631 18.792 10.6671C17.693 9.70327 16.2685 9.19355 14.8075 9.24137C13.3464 9.28918 11.9583 9.89096 10.9246 10.9246C9.89096 11.9583 9.28918 13.3464 9.24137 14.8075C9.19355 16.2685 9.70327 17.693 10.6671 18.792C11.631 19.8911 12.9768 20.5823 14.4316 20.7256C15.8864 20.8688 17.3412 20.4533 18.5009 19.5634L21.4715 22.5346C21.5413 22.6044 21.6241 22.6597 21.7153 22.6975C21.8064 22.7353 21.9041 22.7547 22.0028 22.7547C22.1014 22.7547 22.1991 22.7353 22.2903 22.6975C22.3814 22.6597 22.4643 22.6044 22.534 22.5346C22.6038 22.4649 22.6591 22.3821 22.6969 22.2909C22.7346 22.1997 22.7541 22.1021 22.7541 22.0034C22.7541 21.9047 22.7346 21.807 22.6969 21.7159C22.6591 21.6247 22.6038 21.5419 22.534 21.4721L22.5315 21.4703ZM10.7509 15.0009C10.7509 14.1603 11.0001 13.3386 11.4671 12.6397C11.9341 11.9408 12.5979 11.3961 13.3745 11.0744C14.1511 10.7527 15.0056 10.6686 15.83 10.8326C16.6544 10.9965 17.4117 11.4013 18.0061 11.9957C18.6005 12.5901 19.0052 13.3473 19.1692 14.1718C19.3332 14.9962 19.2491 15.8507 18.9274 16.6273C18.6057 17.4039 18.061 18.0676 17.3621 18.5346C16.6632 19.0016 15.8415 19.2509 15.0009 19.2509C13.8741 19.2497 12.7937 18.8016 11.997 18.0048C11.2002 17.208 10.752 16.1277 10.7509 15.0009Z" fill="#5D5D5D"/><path d="M21.5176 7.5C21.6977 7.5 21.8717 7.56252 22.0098 7.67578L22.0664 7.72754L22.1182 7.78418C22.2311 7.92209 22.2938 8.09559 22.2939 8.27539V8.32715H22.3447C22.5248 8.32715 22.6989 8.38983 22.8369 8.50293L22.8936 8.55469L22.9453 8.61133C23.0585 8.7494 23.1211 8.92343 23.1211 9.10352C23.1211 9.22276 23.0895 9.33726 23.0381 9.44238C23.0822 9.43462 23.1275 9.43066 23.1729 9.43066L23.249 9.43457C23.4013 9.44965 23.5457 9.50948 23.6641 9.60645L23.7207 9.6582L23.7725 9.71484C23.8434 9.80136 23.8917 9.90249 23.9199 10.0098C24.0276 10.0379 24.129 10.087 24.2158 10.1582L24.2725 10.21L24.3242 10.2666C24.4372 10.4046 24.4999 10.5779 24.5 10.7578C24.5 10.9636 24.418 11.1611 24.2725 11.3066C24.1743 11.4047 24.0519 11.4703 23.9199 11.5049C23.8854 11.6372 23.819 11.7601 23.7207 11.8584C23.5753 12.0037 23.3784 12.0859 23.1729 12.0859C23.0738 12.0859 22.977 12.0652 22.8867 12.0293C22.9028 12.0492 22.9209 12.0677 22.9355 12.0889C23.0569 12.2642 23.1207 12.4725 23.1201 12.6855C23.1201 12.6884 23.1211 12.6915 23.1211 12.6943L23.1201 12.6934C23.1199 12.9063 23.0554 13.1142 22.9336 13.2891C22.8107 13.4653 22.6355 13.5984 22.4336 13.6719L22.4346 13.6729L20.8721 14.25L20.2979 15.8135C20.2237 16.0149 20.0891 16.1888 19.9131 16.3115C19.7372 16.4342 19.5279 16.5 19.3135 16.5C19.0989 16.5 18.8889 16.4343 18.7129 16.3115C18.5372 16.189 18.4033 16.0154 18.3291 15.8145L17.749 14.25L16.1865 13.6748C15.9852 13.6007 15.8112 13.467 15.6885 13.291C15.5657 13.115 15.5 12.905 15.5 12.6904C15.5001 12.476 15.5658 12.2667 15.6885 12.0908C15.811 11.9151 15.9846 11.7812 16.1855 11.707L17.749 11.127L18.3252 9.56445C18.3993 9.36311 18.533 9.18917 18.709 9.06641C18.885 8.94364 19.095 8.87793 19.3096 8.87793C19.524 8.87803 19.7333 8.94373 19.9092 9.06641C19.9113 9.06786 19.913 9.06982 19.915 9.07129C19.923 8.87717 20.0037 8.69263 20.1416 8.55469L20.1982 8.50293C20.3363 8.38977 20.5104 8.32715 20.6904 8.32715H20.7422V8.27539C20.7423 8.06994 20.8236 7.8729 20.9688 7.72754C21.1142 7.58207 21.3119 7.50003 21.5176 7.5ZM20.8721 11.127L22.4355 11.7021H22.4346C22.468 11.7143 22.4994 11.7307 22.5312 11.7461C22.4813 11.6727 22.4472 11.5906 22.4248 11.5049C22.2929 11.4702 22.1703 11.4047 22.0723 11.3066C21.9268 11.1612 21.8447 10.9635 21.8447 10.7578C21.8447 10.7126 21.8497 10.6679 21.8574 10.624C21.7521 10.6756 21.637 10.7061 21.5176 10.7061C21.3119 10.706 21.1142 10.625 20.9688 10.4795C20.8233 10.334 20.7422 10.1364 20.7422 9.93066V9.87891H20.6904C20.585 9.87891 20.4819 9.85691 20.3867 9.81641L20.8721 11.127ZM22.4785 9.86621C22.4347 9.87387 22.3898 9.87891 22.3447 9.87891H22.2939V9.93066C22.2939 9.97552 22.2888 10.0199 22.2812 10.0635C22.3274 10.0409 22.3751 10.0228 22.4248 10.0098C22.4379 9.96002 22.4559 9.91232 22.4785 9.86621Z" fill="#5D5D5D" stroke="#E7E7E7"/></g><defs><clipPath id="clip0_17030_53704"><rect width="16" height="16" fill="white" transform="translate(8 8)"/></clipPath></defs></svg>
                        </button>
                        <input type="email" className="form-control ps-5 rounded-5 pe-2" placeholder="Search" />
                    </div>
                </div>
            </div>
        </div>
        <div className='transactions-bottom-box'>
           <div className='transactions-list-box'>
                <h5>June 2025</h5>
                <div className='list-trans d-flex align-items-center gap-2 justify-content-between'>
                    <div className='left-tran d-flex align-items-center gap-2'>
                        <div className='img-trans'>
                            <Image src={Trans01} alt=''></Image>
                        </div>
                        <div className='text-trans'>
                            <h6>May Month Rent</h6>
                            <span className='trans-text-small'>15-06-2025 @ 05:40 pm</span>
                        </div>
                    </div>
                    <div className='right-tran text-end'>
                        <p>+ <sup>₦</sup>12,000</p>
                        <span className='d-block text-green'>Credit</span>
                    </div>
                </div>
                <div className='list-trans d-flex align-items-center gap-2 justify-content-between'>
                    <div className='left-tran d-flex align-items-center gap-2'>
                        <div className='img-trans'>
                            <Image src={Trans01} alt=''></Image>
                        </div>
                        <div className='text-trans'>
                            <h6>May Month Rent</h6>
                            <span className='trans-text-small'>15-06-2025 @ 05:40 pm</span>
                        </div>
                    </div>
                    <div className='right-tran text-end'>
                        <p>+ <sup>₦</sup>12,000</p>
                        <span className='d-block text-green'>Credit</span>
                    </div>
                </div>
           </div>
           <div className='transactions-list-box'>
                <h5>May 2025</h5>
                <div className='list-trans d-flex align-items-center gap-2 justify-content-between'>
                    <div className='left-tran d-flex align-items-center gap-2'>
                        <div className='img-trans'>
                            <Image src={Trans01} alt=''></Image>
                        </div>
                        <div className='text-trans'>
                            <h6>May Month Rent</h6>
                            <span className='trans-text-small'>15-06-2025 @ 05:40 pm</span>
                        </div>
                    </div>
                    <div className='right-tran text-end'>
                        <p>+ <sup>₦</sup>12,000</p>
                        <span className='d-block text-green'>Credit</span>
                    </div>
                </div>
                <div className='list-trans d-flex align-items-center gap-2 justify-content-between'>
                    <div className='left-tran d-flex align-items-center gap-2'>
                        <div className='img-trans'>
                            <Image src={Trans01} alt=''></Image>
                        </div>
                        <div className='text-trans'>
                            <h6>Mike Johnson( House Paint Service )</h6>
                            <span className='trans-text-small'>15-06-2025 @ 05:40 pm</span>
                        </div>
                    </div>
                    <div className='right-tran text-end'>
                        <p>- <sup>₦</sup>1,000</p>
                        <span className='d-block text-red'>Debited</span>
                    </div>
                </div>
                <div className='list-trans d-flex align-items-center gap-2 justify-content-between'>
                    <div className='left-tran d-flex align-items-center gap-2'>
                        <div className='img-trans'>
                            <Image src={Trans01} alt=''></Image>
                        </div>
                        <div className='text-trans'>
                            <h6>May Month Rent</h6>
                            <span className='trans-text-small'>15-06-2025 @ 05:40 pm</span>
                        </div>
                    </div>
                    <div className='right-tran text-end'>
                        <p>+ <sup>₦</sup>12,000</p>
                        <span className='d-block text-green'>Credit</span>
                    </div>
                </div>
           </div>
           <div className='transactions-list-box'>
                <h5>April 2025</h5>
                <div className='list-trans d-flex align-items-center gap-2 justify-content-between'>
                    <div className='left-tran d-flex align-items-center gap-2'>
                        <div className='img-trans'>
                            <Image src={Trans01} alt=''></Image>
                        </div>
                        <div className='text-trans'>
                            <h6>May Month Rent</h6>
                            <span className='trans-text-small'>15-06-2025 @ 05:40 pm</span>
                        </div>
                    </div>
                    <div className='right-tran text-end'>
                        <p>+ <sup>₦</sup>12,000</p>
                        <span className='d-block text-green'>Credit</span>
                    </div>
                </div>
           </div>
        </div>
    </div>
  )
}

export default Transactions