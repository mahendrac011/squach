"use client";
import Image from "next/image";
import Link from "next/link";

import ImageCardExplore1 from "../../../public/images/card-explore-img-1.png";
import Imageveg from "../../../public/images/veg-img.png";
import ImageRatingstart from "../../../public/images/rating-star.png";
import ImageStar from "../../../public/images/icon-star-rating.svg";


const TopExplore = () => {
  return (
    <div className="sec-gap sec-top-explore">
      <div className="px-40">
        <div className='block-header'>
          <div className='d-flex align-item-center'>
            <h2 className='heading02 m-0'>Top 100 to explore</h2>
            <div className='ms-auto'>
              <Link href="" className='link'>
                See All
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className='card-explore'>
              <div className='d-flex'>
                <div className='imgthumb'>
                  <div className='imgthumb-inner'>
                    <Image src={ImageCardExplore1} alt="" />
                    <div className='position-absolute'>
                      <div className="deal-title">FLAT DEAL 50% OFF</div>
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
                  <div className='restaurant-type d-flex align-items-center gap-2'>
                    <Image src={Imageveg} alt="" />
                    <span className="Pure-veg-green">Pure Veg</span>
                  </div>
                  <div className='restaurant-name'>Buka Restaurant</div>
                  <div className='restaurant-price'>₵24.00 for two</div>
                  <div className='restaurant-rating'>
                    <span className="rating-value">
                      <Image src={ImageStar} alt="" />
                    </span>
                    <span>4.2</span>
                    <span className="separator">•</span>
                    <span className="delivery-time">25-30 mins</span>
                  </div>

                  <div className='restaurant-area'>Mexican , Italian , African</div>
                  <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                </div>
              </div>
            </div>
          </div>
         </div>
      </div>
    </div>
  )
}

export default TopExplore
