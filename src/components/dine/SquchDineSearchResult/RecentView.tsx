"use client";
import Image from "next/image";
import Link from "next/link";

import ImageCardExplore1 from "../../../../public/images/card-explore-img-1.png";
import Imageveg from "../../../../public/images/veg-img.png";
import ImageRatingstart from "../../../public/images/rating-star.png";
import ImageStar from "../../../../public/images/icon-star-rating.svg";


const RecentView = () => {
  return (
    <div className="sec-gap sec-top-explore dine-recent-view pt-2">
        <div className='block-header'>
          <div className='d-flex align-item-center'>
            <h5 className=' m-0'>Recent View</h5>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-4 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL <br /> 50% OFF</div>
                      <div className="deal-description">Above  ₵249</div>
                    </div>
                    <div className='overlay'></div>
                    <button className="favorite-button">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className='flex-grow-1'>
                  
                  <div className='restaurant-name'>Santoku</div>
                  <div className='restaurant-price'>₵60.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">5.0 km</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL <br />50% OFF</div>
                      <div className="deal-description">Above  ₵249</div>
                    </div>
                    <div className='overlay'></div>
                    <button className="favorite-button">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className='flex-grow-1'>
                  <div className='restaurant-name'>La Chaumiere</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">6.8km</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL <br />50% OFF</div>
                      <div className="deal-description">Above  ₵249</div>
                    </div>
                    <div className='overlay'></div>
                    <button className="favorite-button">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className='flex-grow-1'>
                  
                  <div className='restaurant-name'>La Chaumiere</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">6.8km</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          
         </div>
    </div>
  )
}

export default RecentView
