"use client";
import Image from "next/image";
import EventsIntersted01 from "../../../../public/images/events-intersted-person-01.png"
import EventsIntersted02 from "../../../../public/images/events-intersted-person-02.png"
import EventsIntersted03 from "../../../../public/images/events-intersted-person-03.png"
import EventsLogoSocial from "../../../../public/images/events-logo-social.png"

const Community = () => {
  return (
   
    <div className='box-card mb-4 p-24 event-Community-sec'>
        <div className="heading-head">
            <h6 className="mb-0">Community</h6>
        </div>
        <div className="upcoming-events-bottom-sec mt-3">    
                <div className="card-box-items new-cardbox-item">
                    <div className="text-items position-relative">
                        <div className="d-flex align-items-center gap-2 p-0">
                            <div className="logo-box">
                                <Image src={EventsLogoSocial} alt=""></Image> 
                            </div>
                            <div className="text-box">
                                <div className="tp-heading-img-top mb-2 m-0 p-0 position-static">
                                    <h5><strong>Unity Social Network</strong></h5>
                                    <h3><span>#Music</span> <span>#Paid</span> <span>#Public</span> <span>By</span>John Doe</h3>
                                </div>
                            </div>
                        </div>
                        <div className="txet-box-bottom position-relative p-0 pt-3">
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2 mt-3">
                                <ul className="d-flex align-items-center position-relative">
                                    <li>
                                        <Image src={EventsIntersted01} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted02} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted03} alt=""></Image>
                                    </li>
                                    <li>
                                        +50 Interested
                                    </li>
                                </ul>
                                <h4 className="m-0 p-0"><span className="text-purple">12</span> Events</h4>
                                <h4 className="m-0 p-0"><span className="text-purple">4.5</span> Ratings</h4>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
    </div> 

  )
}

export default Community