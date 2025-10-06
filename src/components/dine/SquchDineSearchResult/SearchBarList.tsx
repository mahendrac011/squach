"use client";
import Image from "next/image";
import Link from "next/link";

import React from 'react'

import ImageCardExplore1 from "../../../../public/images/card-explore-img-1.png";
import ImageStar from "../../../../public/images/icon-star-rating.svg";


const SearchBarList = () => {
    return (
        <div className="search-bar-list-wrap">
            <h5 className="mb-3">Your Recent Search</h5>
            <ul className="my-3 search-bar-list list-unstyled">
                <li>
                    <div className="sec-top-explore dine-recent-view my-3">
                            <div className='card-explore align-items-centers bg-transparent'>
                                  <div className='d-flex'>
                                    <div className='imgthumb'>
                                      <div className='imgthumb-inner'>
                                        <Image src={ImageCardExplore1} alt="" />
                                        <div className='position-absolute'>
                                          <div className="deal-title">50% OFF</div>
                                          <div className="deal-description">UPTO₵100 </div>
                                        </div>
                                        <div className='overlay'></div>
                                      </div>
                                    </div>
                                    <div className='flex-grow-1'>
                                      
                                      <div className='restaurant-name m-0'>Ubuntu Emporium</div>
                                      <div className='restaurant-rating m-0'>
                                        <span className="rating-value">
                                          <Image src={ImageStar} alt="" />
                                        </span>
                                        <span>4.2</span>
                                        <span className="separator">•</span>
                                        <span className="delivery-time">25-30 mins de...</span>
                                      </div>
                    
                                      <p>267 Rissik St Witbank 1035</p>
                    
                                    </div>
                                    <button className="btn-close ms-auto"></button>
                                  </div>
                                </div>
                            
                    </div>
                </li>
                <li>
                    <div className="sec-top-explore dine-recent-view my-3">
                            <div className='card-explore align-items-centers bg-transparent'>
                                  <div className='d-flex'>
                                    <div className='imgthumb'>
                                      <div className='imgthumb-inner'>
                                        <Image src={ImageCardExplore1} alt="" />
                                        <div className='position-absolute'>
                                          <div className="deal-title">50% OFF</div>
                                          <div className="deal-description">UPTO₵100 </div>
                                        </div>
                                        <div className='overlay'></div>
                                      </div>
                                    </div>
                                    <div className='flex-grow-1'>
                                      
                                      <div className='restaurant-name m-0'>Ubuntu Emporium</div>
                                      <div className='restaurant-rating m-0'>
                                        <span className="rating-value">
                                          <Image src={ImageStar} alt="" />
                                        </span>
                                        <span>4.2</span>
                                        <span className="separator">•</span>
                                        <span className="delivery-time">25-30 mins de...</span>
                                      </div>
                    
                                      <p>267 Rissik St Witbank 1035</p>
                    
                                    </div>
                                    <button className="btn-close ms-auto"></button>
                                  </div>
                                </div>
                            
                    </div>
                </li>
            </ul>
            
        </div>
       
    )
}

export default SearchBarList