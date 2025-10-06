"use client";
import Image from "next/image";
import UpcomingImg from "../../../../public/images/events-upcoming-img.png"
import UpcomingImg1 from "../../../../public/images/events-events-tabs-01.png"
import UpcomingImg2 from "../../../../public/images/events-events-tabs-02.png"
import UpcomingImg3 from "../../../../public/images/events-events-tabs-03.png"
import UpcomingImg4 from "../../../../public/images/events-events-tabs-04.png"
import UpcomingImg5 from "../../../../public/images/events-events-tabs-05.png"
import UpcomingImg6 from "../../../../public/images/events-events-tabs-06.png"

import EventsHot from "../../../../public/images/Events-Hot.png"
import EventsIntersted01 from "../../../../public/images/events-intersted-person-01.png"
import EventsIntersted02 from "../../../../public/images/events-intersted-person-02.png"
import EventsIntersted03 from "../../../../public/images/events-intersted-person-03.png"
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from "next/link";

const Recommended  = () => {
  return (
    <div className='upcoming-events-sec'> 
        <div className="heading-head">
            <h2 className="mb-0">Recommended for you</h2>
            <hr className="hr-line mt-3 mb-4" />
        </div>
        <div className="filter-top-box-sec mb-2 overflow-auto pb-2">
            <ul className="d-flex align-items-center gap-2 list-unstyled p-0 m-0 ">
                <li>
                    <Link href="" className="btn btn-white d-flex align-items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.22 3.3335C7.08227 2.94315 6.82684 2.60512 6.48893 2.36603C6.15103 2.12693 5.74728 1.99854 5.33333 1.99854C4.91939 1.99854 4.51564 2.12693 4.17773 2.36603C3.83983 2.60512 3.5844 2.94315 3.44667 3.3335H2.66667C2.48986 3.3335 2.32029 3.40374 2.19526 3.52876C2.07024 3.65379 2 3.82336 2 4.00017C2 4.17698 2.07024 4.34655 2.19526 4.47157C2.32029 4.5966 2.48986 4.66684 2.66667 4.66684H3.44667C3.5844 5.05719 3.83983 5.39521 4.17773 5.63431C4.51564 5.87341 4.91939 6.0018 5.33333 6.0018C5.74728 6.0018 6.15103 5.87341 6.48893 5.63431C6.82684 5.39521 7.08227 5.05719 7.22 4.66684H13.3333C13.5101 4.66684 13.6797 4.5966 13.8047 4.47157C13.9298 4.34655 14 4.17698 14 4.00017C14 3.82336 13.9298 3.65379 13.8047 3.52876C13.6797 3.40374 13.5101 3.3335 13.3333 3.3335H7.22ZM2.66667 7.3335H8.78C8.91774 6.94315 9.17316 6.60512 9.51107 6.36603C9.84897 6.12693 10.2527 5.99853 10.6667 5.99853C11.0806 5.99853 11.4844 6.12693 11.8223 6.36603C12.1602 6.60512 12.4156 6.94315 12.5533 7.3335H13.3333C13.5101 7.3335 13.6797 7.40374 13.8047 7.52876C13.9298 7.65379 14 7.82336 14 8.00017C14 8.17698 13.9298 8.34655 13.8047 8.47157C13.6797 8.5966 13.5101 8.66684 13.3333 8.66684H12.5533C12.4156 9.05719 12.1602 9.39521 11.8223 9.63431C11.4844 9.87341 11.0806 10.0018 10.6667 10.0018C10.2527 10.0018 9.84897 9.87341 9.51107 9.63431C9.17316 9.39521 8.91774 9.05719 8.78 8.66684H2.66667C2.48986 8.66684 2.32029 8.5966 2.19526 8.47157C2.07024 8.34655 2 8.17698 2 8.00017C2 7.82336 2.07024 7.65379 2.19526 7.52876C2.32029 7.40374 2.48986 7.3335 2.66667 7.3335ZM3.44667 11.3335H2.66667C2.48986 11.3335 2.32029 11.4037 2.19526 11.5288C2.07024 11.6538 2 11.8234 2 12.0002C2 12.177 2.07024 12.3465 2.19526 12.4716C2.32029 12.5966 2.48986 12.6668 2.66667 12.6668H3.44667C3.5844 13.0572 3.83983 13.3952 4.17773 13.6343C4.51564 13.8734 4.91939 14.0018 5.33333 14.0018C5.74728 14.0018 6.15103 13.8734 6.48893 13.6343C6.82684 13.3952 7.08227 13.0572 7.22 12.6668H13.3333C13.5101 12.6668 13.6797 12.5966 13.8047 12.4716C13.9298 12.3465 14 12.177 14 12.0002C14 11.8234 13.9298 11.6538 13.8047 11.5288C13.6797 11.4037 13.5101 11.3335 13.3333 11.3335H7.22C7.08227 10.9431 6.82684 10.6051 6.48893 10.366C6.15103 10.1269 5.74728 9.99854 5.33333 9.99854C4.91939 9.99854 4.51564 10.1269 4.17773 10.366C3.83983 10.6051 3.5844 10.9431 3.44667 11.3335Z" fill="#3D3D3D"/></svg>
                        <span>Filters (1)</span>
                    </Link>
                </li>
                <li>
                    <Link href="" className="btn btn-white d-flex align-items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.66667 12C2.47778 12 2.31956 11.936 2.192 11.808C2.06445 11.68 2.00045 11.5218 2 11.3333C1.99956 11.1449 2.06356 10.9867 2.192 10.8587C2.32045 10.7307 2.47867 10.6667 2.66667 10.6667H5.33334C5.52222 10.6667 5.68067 10.7307 5.80867 10.8587C5.93667 10.9867 6.00045 11.1449 6 11.3333C5.99956 11.5218 5.93556 11.6802 5.808 11.8087C5.68045 11.9371 5.52222 12.0009 5.33334 12H2.66667ZM2.66667 8.66667C2.47778 8.66667 2.31956 8.60267 2.192 8.47467C2.06445 8.34667 2.00045 8.18844 2 8C1.99956 7.81156 2.06356 7.65333 2.192 7.52533C2.32045 7.39733 2.47867 7.33333 2.66667 7.33333H9.33334C9.52222 7.33333 9.68067 7.39733 9.80867 7.52533C9.93667 7.65333 10.0004 7.81156 10 8C9.99956 8.18844 9.93556 8.34689 9.808 8.47533C9.68045 8.60378 9.52222 8.66756 9.33334 8.66667H2.66667ZM2.66667 5.33333C2.47778 5.33333 2.31956 5.26933 2.192 5.14133C2.06445 5.01333 2.00045 4.85511 2 4.66667C1.99956 4.47822 2.06356 4.32 2.192 4.192C2.32045 4.064 2.47867 4 2.66667 4H13.3333C13.5222 4 13.6807 4.064 13.8087 4.192C13.9367 4.32 14.0004 4.47822 14 4.66667C13.9996 4.85511 13.9356 5.01356 13.808 5.142C13.6804 5.27044 13.5222 5.33422 13.3333 5.33333H2.66667Z" fill="#3D3D3D"/></svg>
                        <span>Sort</span>
                    </Link>
                </li>
                <li>
                    <Link href="" className="btn btn-white d-flex align-items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.66667 12C2.47778 12 2.31956 11.936 2.192 11.808C2.06445 11.68 2.00045 11.5218 2 11.3333C1.99956 11.1449 2.06356 10.9867 2.192 10.8587C2.32045 10.7307 2.47867 10.6667 2.66667 10.6667H5.33334C5.52222 10.6667 5.68067 10.7307 5.80867 10.8587C5.93667 10.9867 6.00045 11.1449 6 11.3333C5.99956 11.5218 5.93556 11.6802 5.808 11.8087C5.68045 11.9371 5.52222 12.0009 5.33334 12H2.66667ZM2.66667 8.66667C2.47778 8.66667 2.31956 8.60267 2.192 8.47467C2.06445 8.34667 2.00045 8.18844 2 8C1.99956 7.81156 2.06356 7.65333 2.192 7.52533C2.32045 7.39733 2.47867 7.33333 2.66667 7.33333H9.33334C9.52222 7.33333 9.68067 7.39733 9.80867 7.52533C9.93667 7.65333 10.0004 7.81156 10 8C9.99956 8.18844 9.93556 8.34689 9.808 8.47533C9.68045 8.60378 9.52222 8.66756 9.33334 8.66667H2.66667ZM2.66667 5.33333C2.47778 5.33333 2.31956 5.26933 2.192 5.14133C2.06445 5.01333 2.00045 4.85511 2 4.66667C1.99956 4.47822 2.06356 4.32 2.192 4.192C2.32045 4.064 2.47867 4 2.66667 4H13.3333C13.5222 4 13.6807 4.064 13.8087 4.192C13.9367 4.32 14.0004 4.47822 14 4.66667C13.9996 4.85511 13.9356 5.01356 13.808 5.142C13.6804 5.27044 13.5222 5.33422 13.3333 5.33333H2.66667Z" fill="#3D3D3D"/></svg>
                        <span>Nearby First</span>
                    </Link>
                </li>
                <li>
                    <Link href="" className="btn btn-white d-flex align-items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.66667 12C2.47778 12 2.31956 11.936 2.192 11.808C2.06445 11.68 2.00045 11.5218 2 11.3333C1.99956 11.1449 2.06356 10.9867 2.192 10.8587C2.32045 10.7307 2.47867 10.6667 2.66667 10.6667H5.33334C5.52222 10.6667 5.68067 10.7307 5.80867 10.8587C5.93667 10.9867 6.00045 11.1449 6 11.3333C5.99956 11.5218 5.93556 11.6802 5.808 11.8087C5.68045 11.9371 5.52222 12.0009 5.33334 12H2.66667ZM2.66667 8.66667C2.47778 8.66667 2.31956 8.60267 2.192 8.47467C2.06445 8.34667 2.00045 8.18844 2 8C1.99956 7.81156 2.06356 7.65333 2.192 7.52533C2.32045 7.39733 2.47867 7.33333 2.66667 7.33333H9.33334C9.52222 7.33333 9.68067 7.39733 9.80867 7.52533C9.93667 7.65333 10.0004 7.81156 10 8C9.99956 8.18844 9.93556 8.34689 9.808 8.47533C9.68045 8.60378 9.52222 8.66756 9.33334 8.66667H2.66667ZM2.66667 5.33333C2.47778 5.33333 2.31956 5.26933 2.192 5.14133C2.06445 5.01333 2.00045 4.85511 2 4.66667C1.99956 4.47822 2.06356 4.32 2.192 4.192C2.32045 4.064 2.47867 4 2.66667 4H13.3333C13.5222 4 13.6807 4.064 13.8087 4.192C13.9367 4.32 14.0004 4.47822 14 4.66667C13.9996 4.85511 13.9356 5.01356 13.808 5.142C13.6804 5.27044 13.5222 5.33422 13.3333 5.33333H2.66667Z" fill="#3D3D3D"/></svg>
                        <span>Verified Only</span>
                    </Link>
                </li>
            </ul>
        </div>
        <div className="row">
            <div className="col-xl-6 col-md-12">
                <div className='box-card mb-4'>
                    <div className="card-box-items">
                        <div className="img-items position-relative">
                            <div className="main-img">
                                <Image src={UpcomingImg1} alt=""></Image> 
                            </div>
                            <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                                <Link href="" className="left-img">
                                    <Image src={EventsHot} alt=""></Image>
                                </Link>
                                <Link href="" className="right-img">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                                </Link>
                            </div>
                        </div>
                        <div className="text-items position-relative">
                            <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                                <div className="date-box">
                                    <h6>10 June</h6>
                                </div>
                                <ul className="listing-btn d-flex align-items-center gap-2">
                                    <li>
                                        <span className="purple-txet-btn">Music</span>
                                    </li>
                                    <li>
                                        <span className="green-txet-btn">Paid</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="txet-box-bottom">
                                <h3>International Band Music</h3>
                                <ul className="d-flex align-items-center gap-1">
                                    <li>Ave Accra, Ghana </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li><span className="text-purple">678</span> Seats Left</li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>From <span className="text-purple">$20</span></li>
                                </ul>
                                <h4>By <span className="text-purple">Clarity Music</span></h4>
                                <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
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
                                    <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Interested</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-6 col-md-12">
                <div className='box-card mb-4'>
                    <div className="card-box-items">
                        <div className="img-items position-relative">
                            <div className="main-img">
                                <Image src={UpcomingImg2} alt=""></Image> 
                            </div>
                            <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                                <Link href="" className="left-img">
                                    <Image src={EventsHot} alt=""></Image>
                                </Link>
                                <Link href="" className="right-img">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                                </Link>
                            </div>
                        </div>
                        <div className="text-items position-relative">
                            <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                                <div className="date-box">
                                    <h6>10 June</h6>
                                </div>
                                <ul className="listing-btn d-flex align-items-center gap-2">
                                    <li>
                                        <span className="purple-txet-btn">Music</span>
                                    </li>
                                    <li>
                                        <span className="green-txet-btn">Paid</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="txet-box-bottom">
                                <h3>International Band Music</h3>
                                <ul className="d-flex align-items-center gap-1">
                                    <li>Ave Accra, Ghana </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li><span className="text-purple">678</span> Seats Left</li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>From <span className="text-purple">$20</span></li>
                                </ul>
                                <h4>By <span className="text-purple">Clarity Music</span></h4>
                                <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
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
                                    <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Interested</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-6 col-md-12">
                <div className='box-card mb-4'>
                    <div className="card-box-items">
                        <div className="img-items position-relative">
                            <div className="main-img">
                                <Image src={UpcomingImg3} alt=""></Image> 
                            </div>
                            <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                                <Link href="" className="left-img">
                                    <Image src={EventsHot} alt=""></Image>
                                </Link>
                                <Link href="" className="right-img">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                                </Link>
                            </div>
                        </div>
                        <div className="text-items position-relative">
                            <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                                <div className="date-box">
                                    <h6>10 June</h6>
                                </div>
                                <ul className="listing-btn d-flex align-items-center gap-2">
                                    <li>
                                        <span className="purple-txet-btn">Music</span>
                                    </li>
                                    <li>
                                        <span className="green-txet-btn">Paid</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="txet-box-bottom">
                                <h3>International Band Music</h3>
                                <ul className="d-flex align-items-center gap-1">
                                    <li>Ave Accra, Ghana </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li><span className="text-purple">678</span> Seats Left</li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>From <span className="text-purple">$20</span></li>
                                </ul>
                                <h4>By <span className="text-purple">Clarity Music</span></h4>
                                <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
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
                                    <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Interested</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-6 col-md-12">
                <div className='box-card mb-4'>
                    <div className="card-box-items">
                        <div className="img-items position-relative">
                            <div className="main-img">
                                <Image src={UpcomingImg4} alt=""></Image> 
                            </div>
                            <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                                <Link href="" className="left-img">
                                    <Image src={EventsHot} alt=""></Image>
                                </Link>
                                <Link href="" className="right-img">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                                </Link>
                            </div>
                        </div>
                        <div className="text-items position-relative">
                            <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                                <div className="date-box">
                                    <h6>10 June</h6>
                                </div>
                                <ul className="listing-btn d-flex align-items-center gap-2">
                                    <li>
                                        <span className="purple-txet-btn">Music</span>
                                    </li>
                                    <li>
                                        <span className="green-txet-btn">Paid</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="txet-box-bottom">
                                <h3>International Band Music</h3>
                                <ul className="d-flex align-items-center gap-1">
                                    <li>Ave Accra, Ghana </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li><span className="text-purple">678</span> Seats Left</li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>From <span className="text-purple">$20</span></li>
                                </ul>
                                <h4>By <span className="text-purple">Clarity Music</span></h4>
                                <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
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
                                    <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Interested</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-6 col-md-12">
                <div className='box-card mb-4'>
                    <div className="card-box-items">
                        <div className="img-items position-relative">
                            <div className="main-img">
                                <Image src={UpcomingImg5} alt=""></Image> 
                            </div>
                            <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                                <Link href="" className="left-img">
                                    <Image src={EventsHot} alt=""></Image>
                                </Link>
                                <Link href="" className="right-img">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                                </Link>
                            </div>
                        </div>
                        <div className="text-items position-relative">
                            <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                                <div className="date-box">
                                    <h6>10 June</h6>
                                </div>
                                <ul className="listing-btn d-flex align-items-center gap-2">
                                    <li>
                                        <span className="purple-txet-btn">Music</span>
                                    </li>
                                    <li>
                                        <span className="green-txet-btn">Paid</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="txet-box-bottom">
                                <h3>International Band Music</h3>
                                <ul className="d-flex align-items-center gap-1">
                                    <li>Ave Accra, Ghana </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li><span className="text-purple">678</span> Seats Left</li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>From <span className="text-purple">$20</span></li>
                                </ul>
                                <h4>By <span className="text-purple">Clarity Music</span></h4>
                                <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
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
                                    <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Interested</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-xl-6 col-md-12">
                <div className='box-card mb-4'>
                    <div className="card-box-items">
                        <div className="img-items position-relative">
                            <div className="main-img">
                                <Image src={UpcomingImg6} alt=""></Image> 
                            </div>
                            <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                                <Link href="" className="left-img">
                                    <Image src={EventsHot} alt=""></Image>
                                </Link>
                                <Link href="" className="right-img">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                                </Link>
                            </div>
                        </div>
                        <div className="text-items position-relative">
                            <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                                <div className="date-box">
                                    <h6>10 June</h6>
                                </div>
                                <ul className="listing-btn d-flex align-items-center gap-2">
                                    <li>
                                        <span className="purple-txet-btn">Music</span>
                                    </li>
                                    <li>
                                        <span className="green-txet-btn">Paid</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="txet-box-bottom">
                                <h3>International Band Music</h3>
                                <ul className="d-flex align-items-center gap-1">
                                    <li>Ave Accra, Ghana </li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li><span className="text-purple">678</span> Seats Left</li>
                                    <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                    <li>From <span className="text-purple">$20</span></li>
                                </ul>
                                <h4>By <span className="text-purple">Clarity Music</span></h4>
                                <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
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
                                    <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Interested</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Recommended 