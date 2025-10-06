"use client";
import Image from "next/image";
import Dropdown from 'react-bootstrap/Dropdown';
import EventsRecommended01 from "../../../../public/images/events-recommended-01.png"
import gallery1 from "../../../../public/images/events-btn-gallery.png"
import EventsDisc from "../../../../public/images/events-disc.png"
import Link from "next/link";

const RightTabsDetails = () => {

  return (
    <div className='post-preview-sec mt-5'>
        <div className='post-review box-card'>
            <div className='post-review-box'>
                <div className='top-box'>
                    <div className='communities-list'>
                        <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                            <div className='left-box d-flex align-items-center gap-2'>
                                <div className='text-box'>
                                    <h6 className="text-purple">Ann Korkowski</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="psot-upload-box">
                    <div className="img-gallery-upload-box">
                        <div className="inner-img-box d-flex flex-wrap">
                            <div className="left-img-box">
                                <Image src={gallery1} alt="" />
                            </div>
                            <div className="right-img-box d-flex flex-wrap">
                                <div className="top-img">
                                    <Image src={gallery1} alt="" />
                                </div>
                                <div className="bottom-img position-relative">
                                    <Image src={gallery1} alt="" />
                                    <Link href="" className="link-bottom-blur"><span>+5 More</span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bottom-post-details">
                    <div className="listing-box-thread mt-4">
                        <ul className="d-flex list-unstyled flex-wrap gap-2 align-items-center m-0 p-0">
                            <li className="card-grey-btn d-flex align-items-center gap-2">
                                <Image src={EventsDisc} alt="" />
                                <span className="d-block text">Mia</span>
                            </li>
                            <li className="card-grey-btn d-flex align-items-center gap-2">
                                <Image src={EventsDisc} alt="" />
                                <span className="d-block text">Mia</span>
                            </li>
                            <li className="card-grey-btn d-flex align-items-center gap-2">
                                <Image src={EventsDisc} alt="" />
                                <span className="d-block text">Mia</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className="bottom-preview-sec d-flex align-items-center gap-2 justify-content-md-between justify-content-center flex-md-nowrap flex-wrap pt-5">
            <div className="left-preview-box text-md-start text-center w-100">
                <h6 className="m-0 p-0">Sharing with Public <span className="d-block w-100">(everyone in the community can see the thread)</span></h6>
            </div>
            <div className="right-preview-box min-w-320 pt-md-0 pt-3 w-100">
                <ul className="d-flex align-items-center gap-2 list-unstyled m-0 p-0 justify-content-md-end justify-content-center">
                    <li>
                        <Link href="" className="btn btn-primary">Upload</Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default RightTabsDetails