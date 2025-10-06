"use client";
import Image from "next/image";
import EventsRecommended01 from "../../../../public/images/events-recommended-01.png"
import EventsRecommended02 from "../../../../public/images/events-recommended-02.png"
import EventsRecommended03 from "../../../../public/images/events-recommended-03.png"
import EventsRecommended04 from "../../../../public/images/events-recommended-04.png"
import EventsRecommended05 from "../../../../public/images/events-recommended-04.png"

const RecommendedYou = () => {
  return (
    <div className='recommended-you-sec communities-sec'>
        <div className="heading-head">
            <h6 className="mb-0">Mutual Friends</h6>
            <hr className="hr-line mt-2 mb-3" />
        </div>
        <div className='communities-list'>
            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                <div className='left-box d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsRecommended01} alt="" />
                    </div>
                    <div className='text-box'>
                        <h6>communities-sec</h6>
                        <p><strong>Mavik, John, Mia</strong> & 5 more are also members</p>
                    </div>
                </div>
            </div>

            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                <div className='left-box d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsRecommended02} alt="" />
                    </div>
                    <div className='text-box'>
                        <h6>Local Food Fest</h6>
                        <p><strong>Mavik, John, Mia</strong> & 5 more are also members</p>
                    </div>
                </div>
            </div>

            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                <div className='left-box d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsRecommended03} alt="" />
                    </div>
                    <div className='text-box'>
                        <h6>Better Health</h6>
                        <p><strong>Mavik, John, Mia </strong>& 5 more are also members</p>
                    </div>
                </div>
            </div>

            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                <div className='left-box d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsRecommended04} alt="" />
                    </div>
                    <div className='text-box'>
                        <h6>Better Health</h6>
                        <p><strong>Mavik, John, Mia </strong>& 5 more are also members</p>
                    </div>
                </div>
            </div>

            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                <div className='left-box d-flex align-items-center gap-2'>
                    <div className='img-box'>
                        <Image src={EventsRecommended05} alt="" />
                    </div>
                    <div className='text-box'>
                        <h6>Better Health</h6>
                        <p><strong>Mavik, John, Mia </strong>& 5 more are also members</p>
                    </div>
                </div>
            </div>

            <div className="btn-explore pt-2">
                <button className="btn-text border-0 bg-transparent">
                    Explore People
                </button>
            </div>
        </div>
    </div>
  )
}

export default RecommendedYou