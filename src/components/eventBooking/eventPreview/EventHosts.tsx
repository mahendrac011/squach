"use client";
import Image from "next/image";
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import { Button } from "react-bootstrap";
import HostList from "./HostList";
import { useState } from "react";

const EventHosts = () => {
    const [showHostList, setShowHostList] = useState(false);
  return (
    <div className='event-hosts-sec'>
        <div className='box-card mb-4 p-24'> 
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2">
                <h6 className="mb-0">Event Hosts</h6>
                <Button onClick={() => setShowHostList(true)} type="button" className='btn-edit border-0 bg-transparent p-0 m-0'>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="white"/><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#E7E7E7"/><path d="M23.7586 11.7326L20.268 8.24122C20.1519 8.12511 20.0141 8.03301 19.8624 7.97018C19.7107 7.90734 19.5482 7.875 19.384 7.875C19.2198 7.875 19.0572 7.90734 18.9056 7.97018C18.7539 8.03301 18.6161 8.12511 18.5 8.24122L8.86641 17.8756C8.74983 17.9912 8.65741 18.1289 8.59451 18.2806C8.5316 18.4323 8.49948 18.595 8.50001 18.7592V22.2506C8.50001 22.5821 8.6317 22.9001 8.86612 23.1345C9.10054 23.3689 9.41849 23.5006 9.75001 23.5006H13.2414C13.4056 23.5011 13.5683 23.469 13.72 23.4061C13.8717 23.3432 14.0094 23.2508 14.125 23.1342L23.7586 13.5006C23.8747 13.3845 23.9668 13.2467 24.0296 13.095C24.0925 12.9434 24.1248 12.7808 24.1248 12.6166C24.1248 12.4524 24.0925 12.2899 24.0296 12.1382C23.9668 11.9865 23.8747 11.8487 23.7586 11.7326ZM13.2414 22.2506H9.75001V18.7592L16.625 11.8842L20.1164 15.3756L13.2414 22.2506ZM21 14.4912L17.5086 11.0006L19.3836 9.12559L22.875 12.6162L21 14.4912Z" fill="#78297F"/></svg>
                </Button>
            </div>
            <div className='event-hosts-details mt-3'>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                    <div className='left-img-box d-flex align-items-center gap-2'>
                        <div className='img'>
                            <Image src={EventsRecommended01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <h6>John Doe</h6>
                            <p>Unity Social Networks <span className='text-green d-block'> #Host</span></p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end">
                        <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                        <p className="m-0 p-0">2345 reviews</p>
                    </div>
                </div>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                    <div className='left-img-box d-flex align-items-center gap-2'>
                        <div className='img'>
                            <Image src={EventsRecommended01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <h6>John Doe</h6>
                            <p>Unity Social Networks <span className='text-blue d-block'> #Co-Host</span></p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end">
                        <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                        <p className="m-0 p-0">2345 reviews</p>
                    </div>
                </div>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                    <div className='left-img-box d-flex align-items-center gap-2'>
                        <div className='img'>
                            <Image src={EventsRecommended01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <h6>John Doe</h6>
                            <p>Unity Social Networks <span className='text-blue d-block'> #Co-Host</span></p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end">
                        <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                        <p className="m-0 p-0">2345 reviews</p>
                    </div>
                </div>
            </div>
        </div>
        <HostList show={showHostList} handleClose={() => setShowHostList(false)} />
    </div>
  )
}

export default EventHosts