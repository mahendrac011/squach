import React from 'react'
import Link from 'next/link'

const EnhancementsServices = () => {
  return (
    <div className='EnhancementsServicesSec'>
      <h2 className="heading02 mb-3 mt-4">Enhancements & Services</h2>
        <div className='stayCard mb-2'>
            <div className='cardhead'>
                <h6>Car Rental</h6>
            </div>
            <div className='cart-detail-box d-flex justify-content-between align-items-center'>
                <div className='card-content'>
                    <h6>BMW</h6>
                    <h5 className='dateNumb'>Dates: <span>6</span> <span>7</span> <span>8</span></h5>
                    <div className='date-view'>
                        <ul className='d-flex'>
                            <li><span><strong>Pickup date:</strong> Mon, 06 Jan </span></li>
                            <li><span><strong>Pickup Time:</strong> 10:00 AM </span></li>
                        </ul>
                    </div>
                    {/* <Link href='' className='viewMore'>View more</Link> */}
                </div>
                {/* <div className='AddRemove'>
                    <Link href='' className='editView'>Edit</Link>
                    <Link href='' className='editView removeBtn'>Remove</Link>
                </div> */}
            </div>
        </div>
        <div className='stayCard mb-2'>
            <div className='cardhead'>
                <h6>Tour Experience </h6>
            </div>
            <div className='cart-detail-box d-flex justify-content-between align-items-center'>
                <div className='card-content'>
                    <h6>Local Tour</h6>
                    {/* <h5 className='dateNumb'>Dates: <span>6</span> <span>7</span> <span>8</span></h5> */}
                    <div className='date-view'>
                        <ul className='d-flex'>
                            <li><span><strong>Dates: </strong>Thus, 9 Jan</span></li>
                            <li><span><strong> Time:</strong> Mon, 06 Jan </span></li>
                        </ul>
                    </div>
                    {/* <Link href='' className='viewMore'>View more</Link> */}
                </div>
                {/* <div className='AddRemove'>
                    <Link href='' className='editView'>Edit</Link>
                    <Link href='' className='editView removeBtn'>Remove</Link>
                </div> */}
            </div>
        </div>
        <div className='stayCard'>
            <div className='cardhead'>
                <h6>Cooking Experience</h6>
            </div>
            <div className='cart-detail-box d-flex justify-content-between align-items-center'>
                <div className='card-content'>
                    <h6>Cooking Clasess</h6>
                    <h5 className='dateNumb'>Dates: <span>6</span> <span>7</span></h5>
                    <div className='date-view'>
                        <ul className='d-flex'>
                            {/* <li><span><strong>Pickup date:</strong> Mon, 06 Jan </span></li> */}
                            <li><span><strong>Time: </strong> <span>8:00 PM </span> <span>-</span> <span>9:00 PM</span></span></li>
                        </ul>
                    </div>
                    {/* <Link href='' className='viewMore'>View more</Link> */}
                </div>
                {/* <div className='AddRemove'>
                    <Link href='' className='editView'>Edit</Link>
                    <Link href='' className='editView removeBtn'>Remove</Link>
                </div> */}
            </div>
        </div>
    </div>
  )
}

export default EnhancementsServices
