"use client";
import React, { useState } from 'react'
import Image from "next/image";
import Link from 'next/link';
import ProgressBar from 'react-bootstrap/ProgressBar';
import ImagesLogoReviews from "../../../../public/images/logo-reviews.svg"
import ShowAllReviewModal from './ShowAllReviewModal';


const RatingAndReviews = () => {
        const [showReviewModal, setShowReviewModal] = useState(false);
    return (
        <div className='sec-rating-reviews mb-24'>
            <div className="block-header">
                <div className="d-flex align-item-center">
                    <h6>Rating & reviews</h6>
                </div>
            </div>
            {/* <div className='d-flex'>
                <div className='rating-box'>
                    <h2 className='rating-rank'>4.0</h2>
                    <span className='bedge badge-good'>Good</span>
                </div>
                <div className='sec-block-rating align-self-end'>
                    <ul className='d-flex list-unstyled m-0'>
                        <li>4 ratings</li>
                        <li>5 reviews</li>
                    </ul>
                </div>
            </div> */}
            <div className='rating-feedbak-list'>
                <div className='goodRating d-flex align-items-start'>
                    <div className='purple-rating-box'>
                        <span className='purple-btn mb-2'>4.4 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="8" fill="#DB8AE8"></circle><path d="M8.76852 4.22846L9.55075 5.79291C9.65741 6.01069 9.94186 6.21957 10.1819 6.25957L11.5996 6.49513C12.5063 6.64624 12.7196 7.30402 12.0663 7.95291L10.9641 9.05513C10.7774 9.2418 10.6752 9.6018 10.733 9.85957L11.0485 11.224C11.2974 12.304 10.7241 12.7218 9.76852 12.1574L8.43963 11.3707C8.19963 11.2285 7.80408 11.2285 7.55963 11.3707L6.23075 12.1574C5.27963 12.7218 4.70186 12.2996 4.95075 11.224L5.2663 9.85957C5.32408 9.6018 5.22186 9.2418 5.03519 9.05513L3.93297 7.95291C3.28408 7.30402 3.49297 6.64624 4.39963 6.49513L5.81741 6.25957C6.05297 6.21957 6.33741 6.01069 6.44408 5.79291L7.2263 4.22846C7.65297 3.37957 8.3463 3.37957 8.76852 4.22846Z" fill="white"></path></svg></span> 
                        <div className='veryGood'>
                            <h6 className='mb-0'>Very Good <span>1946 Ratings</span></h6>
                        </div>
                    </div>

                    <ul className='list-unstyled'>
                    <li className='col-md-12'>
                        <div className='bar-progress d-flex align-items-center'>
                            <span className='RatingsNum d-flex align-items-center m-0'>
                                5 <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.19816 1.52849L7.12823 3.38864C7.25506 3.64758 7.59327 3.89595 7.87863 3.94351L9.56439 4.22359C10.6424 4.40326 10.8961 5.18537 10.1193 5.9569L8.80871 7.26746C8.58676 7.48941 8.46521 7.91746 8.53391 8.22396L8.90911 9.8463C9.20504 11.1304 8.52334 11.6272 7.38717 10.956L5.80711 10.0207C5.52174 9.85159 5.05142 9.85159 4.76078 10.0207L3.18071 10.956C2.04982 11.6272 1.36284 11.1252 1.65877 9.8463L2.03397 8.22396C2.10267 7.91746 1.98113 7.48941 1.75918 7.26746L0.448619 5.9569C-0.322919 5.18537 -0.0745471 4.40326 1.00349 4.22359L2.68925 3.94351C2.96933 3.89595 3.30754 3.64758 3.43436 3.38864L4.36444 1.52849C4.87175 0.519149 5.69613 0.519149 6.19816 1.52849Z" fill="#D1D1D1"/>
</svg>
                            </span>
                            <ProgressBar variant="success" now={81} />
                            <div className='ms-auto rating-progress'>
                            81%
                            </div>
                        </div>
                    </li>
                    <li className='col-md-12'>
                        <div className='bar-progress d-flex align-items-center'>
                            <span className='RatingsNum d-flex align-items-center m-0'>
                                4 <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.19816 1.52849L7.12823 3.38864C7.25506 3.64758 7.59327 3.89595 7.87863 3.94351L9.56439 4.22359C10.6424 4.40326 10.8961 5.18537 10.1193 5.9569L8.80871 7.26746C8.58676 7.48941 8.46521 7.91746 8.53391 8.22396L8.90911 9.8463C9.20504 11.1304 8.52334 11.6272 7.38717 10.956L5.80711 10.0207C5.52174 9.85159 5.05142 9.85159 4.76078 10.0207L3.18071 10.956C2.04982 11.6272 1.36284 11.1252 1.65877 9.8463L2.03397 8.22396C2.10267 7.91746 1.98113 7.48941 1.75918 7.26746L0.448619 5.9569C-0.322919 5.18537 -0.0745471 4.40326 1.00349 4.22359L2.68925 3.94351C2.96933 3.89595 3.30754 3.64758 3.43436 3.38864L4.36444 1.52849C4.87175 0.519149 5.69613 0.519149 6.19816 1.52849Z" fill="#D1D1D1"/>
</svg>
                            </span>
                            <ProgressBar variant="success" now={30} />
                            <div className='ms-auto rating-progress'>
                            3%
                            </div>
                        </div>
                    </li>
                    <li className='col-md-12'>
                        <div className='bar-progress d-flex align-items-center'>
                            <span className='RatingsNum d-flex align-items-center m-0'>
                               3 <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.19816 1.52849L7.12823 3.38864C7.25506 3.64758 7.59327 3.89595 7.87863 3.94351L9.56439 4.22359C10.6424 4.40326 10.8961 5.18537 10.1193 5.9569L8.80871 7.26746C8.58676 7.48941 8.46521 7.91746 8.53391 8.22396L8.90911 9.8463C9.20504 11.1304 8.52334 11.6272 7.38717 10.956L5.80711 10.0207C5.52174 9.85159 5.05142 9.85159 4.76078 10.0207L3.18071 10.956C2.04982 11.6272 1.36284 11.1252 1.65877 9.8463L2.03397 8.22396C2.10267 7.91746 1.98113 7.48941 1.75918 7.26746L0.448619 5.9569C-0.322919 5.18537 -0.0745471 4.40326 1.00349 4.22359L2.68925 3.94351C2.96933 3.89595 3.30754 3.64758 3.43436 3.38864L4.36444 1.52849C4.87175 0.519149 5.69613 0.519149 6.19816 1.52849Z" fill="#D1D1D1"/>
</svg>
                            </span>
                            <ProgressBar variant="success" now={30} />
                            <div className='ms-auto rating-progress'>
                            3%
                            </div>
                        </div>
                    </li>
                    <li className='col-md-12'>
                        <div className='bar-progress d-flex align-items-center'>
                            <span className='RatingsNum d-flex align-items-center m-0'>
                                2 <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.19816 1.52849L7.12823 3.38864C7.25506 3.64758 7.59327 3.89595 7.87863 3.94351L9.56439 4.22359C10.6424 4.40326 10.8961 5.18537 10.1193 5.9569L8.80871 7.26746C8.58676 7.48941 8.46521 7.91746 8.53391 8.22396L8.90911 9.8463C9.20504 11.1304 8.52334 11.6272 7.38717 10.956L5.80711 10.0207C5.52174 9.85159 5.05142 9.85159 4.76078 10.0207L3.18071 10.956C2.04982 11.6272 1.36284 11.1252 1.65877 9.8463L2.03397 8.22396C2.10267 7.91746 1.98113 7.48941 1.75918 7.26746L0.448619 5.9569C-0.322919 5.18537 -0.0745471 4.40326 1.00349 4.22359L2.68925 3.94351C2.96933 3.89595 3.30754 3.64758 3.43436 3.38864L4.36444 1.52849C4.87175 0.519149 5.69613 0.519149 6.19816 1.52849Z" fill="#D1D1D1"/>
</svg>
                            </span>
                            <ProgressBar variant="success" now={20} />
                            <div className='ms-auto rating-progress'>
                            2%
                            </div>
                        </div>
                    </li>
                    <li className='col-md-12'>
                        <div className='bar-progress d-flex align-items-center'>
                            <span className='RatingsNum d-flex align-items-center m-0'>
                                1 <svg width="11" height="12" viewBox="0 0 11 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.19816 1.52849L7.12823 3.38864C7.25506 3.64758 7.59327 3.89595 7.87863 3.94351L9.56439 4.22359C10.6424 4.40326 10.8961 5.18537 10.1193 5.9569L8.80871 7.26746C8.58676 7.48941 8.46521 7.91746 8.53391 8.22396L8.90911 9.8463C9.20504 11.1304 8.52334 11.6272 7.38717 10.956L5.80711 10.0207C5.52174 9.85159 5.05142 9.85159 4.76078 10.0207L3.18071 10.956C2.04982 11.6272 1.36284 11.1252 1.65877 9.8463L2.03397 8.22396C2.10267 7.91746 1.98113 7.48941 1.75918 7.26746L0.448619 5.9569C-0.322919 5.18537 -0.0745471 4.40326 1.00349 4.22359L2.68925 3.94351C2.96933 3.89595 3.30754 3.64758 3.43436 3.38864L4.36444 1.52849C4.87175 0.519149 5.69613 0.519149 6.19816 1.52849Z" fill="#D1D1D1"/>
</svg>
                            </span>
                            <ProgressBar variant="success" now={40} />
                            <div className='ms-auto rating-progress'>
                            10%
                            </div>
                        </div>
                    </li>
                    </ul>
                    
                </div>
                <div className='row accuracy-box'>
                    <div className='accuracy-in col-2'>
                        <p className='mb-1'>Cleanlines <span>4.8</span></p>
                        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.62305 7.79365V17.5236C2.62305 19.4236 3.97305 20.2036 5.61305 19.2636L7.96305 17.9236C8.47305 17.6336 9.32305 17.6036 9.85305 17.8736L15.103 20.5036C15.633 20.7636 16.483 20.7436 16.993 20.4536L21.323 17.9736C21.873 17.6536 22.333 16.8736 22.333 16.2336V6.50365C22.333 4.60365 20.983 3.82365 19.343 4.76365L16.993 6.10365C16.483 6.39365 15.633 6.42365 15.103 6.15365L9.85305 3.53365C9.32305 3.27365 8.47305 3.29365 7.96305 3.58365L3.63305 6.06365C3.07305 6.38365 2.62305 7.16365 2.62305 7.79365Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.89258 4.01367V17.0137" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M16.0635 6.63379V20.0138" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div className='accuracy-in col-2'>
                        <p className='mb-1'>Accuracy <span>4.8</span></p>
                        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.62305 7.79365V17.5236C2.62305 19.4236 3.97305 20.2036 5.61305 19.2636L7.96305 17.9236C8.47305 17.6336 9.32305 17.6036 9.85305 17.8736L15.103 20.5036C15.633 20.7636 16.483 20.7436 16.993 20.4536L21.323 17.9736C21.873 17.6536 22.333 16.8736 22.333 16.2336V6.50365C22.333 4.60365 20.983 3.82365 19.343 4.76365L16.993 6.10365C16.483 6.39365 15.633 6.42365 15.103 6.15365L9.85305 3.53365C9.32305 3.27365 8.47305 3.29365 7.96305 3.58365L3.63305 6.06365C3.07305 6.38365 2.62305 7.16365 2.62305 7.79365Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.89258 4.01367V17.0137" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M16.0635 6.63379V20.0138" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div className='accuracy-in col-2'>
                        <p className='mb-1'>Check-in <span>4.8</span></p>
                        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.62305 7.79365V17.5236C2.62305 19.4236 3.97305 20.2036 5.61305 19.2636L7.96305 17.9236C8.47305 17.6336 9.32305 17.6036 9.85305 17.8736L15.103 20.5036C15.633 20.7636 16.483 20.7436 16.993 20.4536L21.323 17.9736C21.873 17.6536 22.333 16.8736 22.333 16.2336V6.50365C22.333 4.60365 20.983 3.82365 19.343 4.76365L16.993 6.10365C16.483 6.39365 15.633 6.42365 15.103 6.15365L9.85305 3.53365C9.32305 3.27365 8.47305 3.29365 7.96305 3.58365L3.63305 6.06365C3.07305 6.38365 2.62305 7.16365 2.62305 7.79365Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.89258 4.01367V17.0137" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M16.0635 6.63379V20.0138" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div className='accuracy-in col-2'>
                        <p className='mb-1'>Communication <span>4.8</span></p>
                        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.62305 7.79365V17.5236C2.62305 19.4236 3.97305 20.2036 5.61305 19.2636L7.96305 17.9236C8.47305 17.6336 9.32305 17.6036 9.85305 17.8736L15.103 20.5036C15.633 20.7636 16.483 20.7436 16.993 20.4536L21.323 17.9736C21.873 17.6536 22.333 16.8736 22.333 16.2336V6.50365C22.333 4.60365 20.983 3.82365 19.343 4.76365L16.993 6.10365C16.483 6.39365 15.633 6.42365 15.103 6.15365L9.85305 3.53365C9.32305 3.27365 8.47305 3.29365 7.96305 3.58365L3.63305 6.06365C3.07305 6.38365 2.62305 7.16365 2.62305 7.79365Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.89258 4.01367V17.0137" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M16.0635 6.63379V20.0138" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div className='accuracy-in col-2'>
                        <p className='mb-1'>Location <span>4.8</span></p>
                        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.62305 7.79365V17.5236C2.62305 19.4236 3.97305 20.2036 5.61305 19.2636L7.96305 17.9236C8.47305 17.6336 9.32305 17.6036 9.85305 17.8736L15.103 20.5036C15.633 20.7636 16.483 20.7436 16.993 20.4536L21.323 17.9736C21.873 17.6536 22.333 16.8736 22.333 16.2336V6.50365C22.333 4.60365 20.983 3.82365 19.343 4.76365L16.993 6.10365C16.483 6.39365 15.633 6.42365 15.103 6.15365L9.85305 3.53365C9.32305 3.27365 8.47305 3.29365 7.96305 3.58365L3.63305 6.06365C3.07305 6.38365 2.62305 7.16365 2.62305 7.79365Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.89258 4.01367V17.0137" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M16.0635 6.63379V20.0138" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div className='accuracy-in col-2'>
                        <p className='mb-1'>Value <span>4.8</span></p>
                        <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.62305 7.79365V17.5236C2.62305 19.4236 3.97305 20.2036 5.61305 19.2636L7.96305 17.9236C8.47305 17.6336 9.32305 17.6036 9.85305 17.8736L15.103 20.5036C15.633 20.7636 16.483 20.7436 16.993 20.4536L21.323 17.9736C21.873 17.6536 22.333 16.8736 22.333 16.2336V6.50365C22.333 4.60365 20.983 3.82365 19.343 4.76365L16.993 6.10365C16.483 6.39365 15.633 6.42365 15.103 6.15365L9.85305 3.53365C9.32305 3.27365 8.47305 3.29365 7.96305 3.58365L3.63305 6.06365C3.07305 6.38365 2.62305 7.16365 2.62305 7.79365Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.89258 4.01367V17.0137" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M16.0635 6.63379V20.0138" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                </div>
                
                
            </div>

            
        

        </div>
    )
}

export default RatingAndReviews
