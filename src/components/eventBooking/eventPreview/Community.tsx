"use client";
import Image from "next/image";
import EventsIntersted01 from "../../../../public/images/events-intersted-person-01.png"
import EventsIntersted02 from "../../../../public/images/events-intersted-person-02.png"
import EventsIntersted03 from "../../../../public/images/events-intersted-person-03.png"
import EventsLogoSocial from "../../../../public/images/events-logo-social.png"
import { Button } from "react-bootstrap";

const Community = () => {
  return (
   
    <div className='box-card mb-4 p-24 event-Community-sec mt-4'>
        <div className="heading-head d-flex justify-content-between  align-items-centergap-2">
            <h6 className="mb-0">Associated Group</h6>
            <Button type="button" className='btn-edit border-0 bg-transparent p-0 m-0'>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="white"/><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#E7E7E7"/><path d="M23.7586 11.7326L20.268 8.24122C20.1519 8.12511 20.0141 8.03301 19.8624 7.97018C19.7107 7.90734 19.5482 7.875 19.384 7.875C19.2198 7.875 19.0572 7.90734 18.9056 7.97018C18.7539 8.03301 18.6161 8.12511 18.5 8.24122L8.86641 17.8756C8.74983 17.9912 8.65741 18.1289 8.59451 18.2806C8.5316 18.4323 8.49948 18.595 8.50001 18.7592V22.2506C8.50001 22.5821 8.6317 22.9001 8.86612 23.1345C9.10054 23.3689 9.41849 23.5006 9.75001 23.5006H13.2414C13.4056 23.5011 13.5683 23.469 13.72 23.4061C13.8717 23.3432 14.0094 23.2508 14.125 23.1342L23.7586 13.5006C23.8747 13.3845 23.9668 13.2467 24.0296 13.095C24.0925 12.9434 24.1248 12.7808 24.1248 12.6166C24.1248 12.4524 24.0925 12.2899 24.0296 12.1382C23.9668 11.9865 23.8747 11.8487 23.7586 11.7326ZM13.2414 22.2506H9.75001V18.7592L16.625 11.8842L20.1164 15.3756L13.2414 22.2506ZM21 14.4912L17.5086 11.0006L19.3836 9.12559L22.875 12.6162L21 14.4912Z" fill="#78297F"/></svg>
            </Button>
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
                                    <h4><strong>Unity Social Network</strong></h4>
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