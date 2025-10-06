"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";

import Orgnaigation03 from "../../../../public/images/explore-slider-img.png"
import { Button } from "react-bootstrap";


const ExploreNeaighouring = () => {
  return (
    <div className='top-organizers-sec overview-organizers-sec admins-community box-card p-24 mt-4'>
        <div className="heading-head d-flex justify-content-between align-items-center gap-2 mb-3">
            <h6 className="mb-0">Neighbor activities</h6>
            <Button type="button" className='btn-edit border-0 bg-transparent p-0 m-0'>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="white"/><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#E7E7E7"/><path d="M23.7586 11.7326L20.268 8.24122C20.1519 8.12511 20.0141 8.03301 19.8624 7.97018C19.7107 7.90734 19.5482 7.875 19.384 7.875C19.2198 7.875 19.0572 7.90734 18.9056 7.97018C18.7539 8.03301 18.6161 8.12511 18.5 8.24122L8.86641 17.8756C8.74983 17.9912 8.65741 18.1289 8.59451 18.2806C8.5316 18.4323 8.49948 18.595 8.50001 18.7592V22.2506C8.50001 22.5821 8.6317 22.9001 8.86612 23.1345C9.10054 23.3689 9.41849 23.5006 9.75001 23.5006H13.2414C13.4056 23.5011 13.5683 23.469 13.72 23.4061C13.8717 23.3432 14.0094 23.2508 14.125 23.1342L23.7586 13.5006C23.8747 13.3845 23.9668 13.2467 24.0296 13.095C24.0925 12.9434 24.1248 12.7808 24.1248 12.6166C24.1248 12.4524 24.0925 12.2899 24.0296 12.1382C23.9668 11.9865 23.8747 11.8487 23.7586 11.7326ZM13.2414 22.2506H9.75001V18.7592L16.625 11.8842L20.1164 15.3756L13.2414 22.2506ZM21 14.4912L17.5086 11.0006L19.3836 9.12559L22.875 12.6162L21 14.4912Z" fill="#78297F"/></svg>
            </Button>
        </div>
        <div className="overview-organizers-box-sec">
            <div className='box-card Explore-card mb-3'>
                <div className="card-box-items d-flex align-items-center">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Arrac Central Resort</h6>
                        <p>A Resort with cozy stay and pool for a perfect stay for summer.</p>
                        <ul className="p-0 m-0 list-unstyled d-flex align-items-center gap-2">
                            <li className="link-align d-flex align-items-center gap-1">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6.16797" r="6" fill="#DB8AE8"/><path d="M6.57566 3.34078L7.16233 4.51411C7.24233 4.67745 7.45566 4.83411 7.63566 4.86411L8.69899 5.04078C9.37899 5.15411 9.53899 5.64745 9.04899 6.13411L8.22233 6.96078C8.08233 7.10078 8.00566 7.37078 8.04899 7.56411L8.28566 8.58745C8.47233 9.39745 8.04233 9.71078 7.32566 9.28745L6.32899 8.69745C6.14899 8.59078 5.85233 8.59078 5.66899 8.69745L4.67233 9.28745C3.95899 9.71078 3.52566 9.39411 3.71233 8.58745L3.94899 7.56411C3.99233 7.37078 3.91566 7.10078 3.77566 6.96078L2.94899 6.13411C2.46233 5.64745 2.61899 5.15411 3.29899 5.04078L4.36233 4.86411C4.53899 4.83411 4.75233 4.67745 4.83233 4.51411L5.41899 3.34078C5.73899 2.70411 6.25899 2.70411 6.57566 3.34078Z" fill="white"/></svg>
                                <strong>4.2</strong>
                            </li>
                            <li> <span>Open 24/7</span> </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className='box-card Explore-card mb-3'>
                <div className="card-box-items d-flex align-items-center">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Arrac Central Resort</h6>
                        <p>A Resort with cozy stay and pool for a perfect stay for summer.</p>
                        <ul className="p-0 m-0 list-unstyled d-flex align-items-center gap-2">
                            <li className="link-align d-flex align-items-center gap-1">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6.16797" r="6" fill="#DB8AE8"/><path d="M6.57566 3.34078L7.16233 4.51411C7.24233 4.67745 7.45566 4.83411 7.63566 4.86411L8.69899 5.04078C9.37899 5.15411 9.53899 5.64745 9.04899 6.13411L8.22233 6.96078C8.08233 7.10078 8.00566 7.37078 8.04899 7.56411L8.28566 8.58745C8.47233 9.39745 8.04233 9.71078 7.32566 9.28745L6.32899 8.69745C6.14899 8.59078 5.85233 8.59078 5.66899 8.69745L4.67233 9.28745C3.95899 9.71078 3.52566 9.39411 3.71233 8.58745L3.94899 7.56411C3.99233 7.37078 3.91566 7.10078 3.77566 6.96078L2.94899 6.13411C2.46233 5.64745 2.61899 5.15411 3.29899 5.04078L4.36233 4.86411C4.53899 4.83411 4.75233 4.67745 4.83233 4.51411L5.41899 3.34078C5.73899 2.70411 6.25899 2.70411 6.57566 3.34078Z" fill="white"/></svg>
                                <strong>4.2</strong>
                            </li>
                            <li> <span>Open 24/7</span> </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className='box-card Explore-card mb-0'>
                <div className="card-box-items d-flex align-items-center">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Arrac Central Resort</h6>
                        <p>A Resort with cozy stay and pool for a perfect stay for summer.</p>
                        <ul className="p-0 m-0 list-unstyled d-flex align-items-center gap-2">
                            <li className="link-align d-flex align-items-center gap-1">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6.16797" r="6" fill="#DB8AE8"/><path d="M6.57566 3.34078L7.16233 4.51411C7.24233 4.67745 7.45566 4.83411 7.63566 4.86411L8.69899 5.04078C9.37899 5.15411 9.53899 5.64745 9.04899 6.13411L8.22233 6.96078C8.08233 7.10078 8.00566 7.37078 8.04899 7.56411L8.28566 8.58745C8.47233 9.39745 8.04233 9.71078 7.32566 9.28745L6.32899 8.69745C6.14899 8.59078 5.85233 8.59078 5.66899 8.69745L4.67233 9.28745C3.95899 9.71078 3.52566 9.39411 3.71233 8.58745L3.94899 7.56411C3.99233 7.37078 3.91566 7.10078 3.77566 6.96078L2.94899 6.13411C2.46233 5.64745 2.61899 5.15411 3.29899 5.04078L4.36233 4.86411C4.53899 4.83411 4.75233 4.67745 4.83233 4.51411L5.41899 3.34078C5.73899 2.70411 6.25899 2.70411 6.57566 3.34078Z" fill="white"/></svg>
                                <strong>4.2</strong>
                            </li>
                            <li> <span>Open 24/7</span> </li>
                        </ul>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default ExploreNeaighouring