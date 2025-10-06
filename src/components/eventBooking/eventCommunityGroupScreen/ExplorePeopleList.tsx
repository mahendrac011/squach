"use client";
import Image from "next/image";
import EventExploreAdmin from "../../../../public/images/Event-explore-admin.png"

const ExplorePeopleList = () => {
  return (
    <div className='explore-peopleList-sec'>
        <div className='row'>
            <div className='col-lg-6 col-md-12'>
                <div className='explore-list-box box-card position-relative mb-4'>
                    <div className='top-explore d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventExploreAdmin} alt="" ></Image>
                        </div>
                        <div className='text-box'>
                            <h4>Akosua Adiva</h4>
                            <p>Mike, Joana & 15 more mutual friends...</p>
                        </div>
                        <div className='review-box d-flex align-items-center gap-1'>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(4.66406 4.66797)" fill="#DB8AE8"/><path d="M10.7656 6.22798L11.5478 7.79242C11.6545 8.0102 11.9389 8.21909 12.1789 8.25909L13.5967 8.49464C14.5034 8.64575 14.7167 9.30353 14.0634 9.95242L12.9611 11.0546C12.7745 11.2413 12.6723 11.6013 12.73 11.8591L13.0456 13.2235C13.2945 14.3035 12.7211 14.7213 11.7656 14.1569L10.4367 13.3702C10.1967 13.228 9.80115 13.228 9.5567 13.3702L8.22782 14.1569C7.2767 14.7213 6.69893 14.2991 6.94782 13.2235L7.26337 11.8591C7.32115 11.6013 7.21893 11.2413 7.03226 11.0546L5.93004 9.95242C5.28115 9.30353 5.49004 8.64575 6.3967 8.49464L7.81448 8.25909C8.05004 8.21909 8.33448 8.0102 8.44115 7.79242L9.22337 6.22798C9.65004 5.37909 10.3434 5.37909 10.7656 6.22798Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                    </div>
                    <div className="bottom-explore d-flex align-items-center justify-content-between gap-3">
                        <ul className="d-flex align-items-center flex-md-nowrap  gap-2 justify-content-between w-100 list-unstyled m-0 p-0">
                            <li className="text-center">
                                <span className="top-number w-100 d-block">678</span>
                                <span className="text">Followers</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">101</span>
                                <span className="text">Events</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">13</span>
                                <span className="text">Groups</span>
                            </li>
                        </ul>
                        <div className="btn-box ps-4">
                            <a href="#" className="btn btn-follow">Following</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-lg-6 col-md-12'>
                <div className='explore-list-box box-card position-relative mb-4'>
                    <div className='top-explore d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventExploreAdmin} alt="" ></Image>
                        </div>
                        <div className='text-box'>
                            <h4>Akosua Adiva</h4>
                            <p>Mike, Joana & 15 more mutual friends...</p>
                        </div>
                        <div className='review-box d-flex align-items-center gap-1'>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(4.66406 4.66797)" fill="#DB8AE8"/><path d="M10.7656 6.22798L11.5478 7.79242C11.6545 8.0102 11.9389 8.21909 12.1789 8.25909L13.5967 8.49464C14.5034 8.64575 14.7167 9.30353 14.0634 9.95242L12.9611 11.0546C12.7745 11.2413 12.6723 11.6013 12.73 11.8591L13.0456 13.2235C13.2945 14.3035 12.7211 14.7213 11.7656 14.1569L10.4367 13.3702C10.1967 13.228 9.80115 13.228 9.5567 13.3702L8.22782 14.1569C7.2767 14.7213 6.69893 14.2991 6.94782 13.2235L7.26337 11.8591C7.32115 11.6013 7.21893 11.2413 7.03226 11.0546L5.93004 9.95242C5.28115 9.30353 5.49004 8.64575 6.3967 8.49464L7.81448 8.25909C8.05004 8.21909 8.33448 8.0102 8.44115 7.79242L9.22337 6.22798C9.65004 5.37909 10.3434 5.37909 10.7656 6.22798Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                    </div>
                    <div className="bottom-explore d-flex align-items-center justify-content-between gap-3">
                        <ul className="d-flex align-items-center flex-md-nowrap  gap-2 justify-content-between w-100 list-unstyled m-0 p-0">
                            <li className="text-center">
                                <span className="top-number w-100 d-block">678</span>
                                <span className="text">Followers</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">101</span>
                                <span className="text">Events</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">13</span>
                                <span className="text">Groups</span>
                            </li>
                        </ul>
                        <div className="btn-box ps-4">
                            <a href="#" className="btn btn-follow">Following</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-lg-6 col-md-12'>
                <div className='explore-list-box box-card position-relative mb-4'>
                    <div className='top-explore d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventExploreAdmin} alt="" ></Image>
                        </div>
                        <div className='text-box'>
                            <h4>Akosua Adiva</h4>
                            <p>Mike, Joana & 15 more mutual friends...</p>
                        </div>
                        <div className='review-box d-flex align-items-center gap-1'>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(4.66406 4.66797)" fill="#DB8AE8"/><path d="M10.7656 6.22798L11.5478 7.79242C11.6545 8.0102 11.9389 8.21909 12.1789 8.25909L13.5967 8.49464C14.5034 8.64575 14.7167 9.30353 14.0634 9.95242L12.9611 11.0546C12.7745 11.2413 12.6723 11.6013 12.73 11.8591L13.0456 13.2235C13.2945 14.3035 12.7211 14.7213 11.7656 14.1569L10.4367 13.3702C10.1967 13.228 9.80115 13.228 9.5567 13.3702L8.22782 14.1569C7.2767 14.7213 6.69893 14.2991 6.94782 13.2235L7.26337 11.8591C7.32115 11.6013 7.21893 11.2413 7.03226 11.0546L5.93004 9.95242C5.28115 9.30353 5.49004 8.64575 6.3967 8.49464L7.81448 8.25909C8.05004 8.21909 8.33448 8.0102 8.44115 7.79242L9.22337 6.22798C9.65004 5.37909 10.3434 5.37909 10.7656 6.22798Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                    </div>
                    <div className="bottom-explore d-flex align-items-center justify-content-between gap-3">
                        <ul className="d-flex align-items-center flex-md-nowrap gap-2 justify-content-between w-100 list-unstyled m-0 p-0">
                            <li className="text-center">
                                <span className="top-number w-100 d-block">678</span>
                                <span className="text">Followers</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">101</span>
                                <span className="text">Events</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">13</span>
                                <span className="text">Groups</span>
                            </li>
                        </ul>
                        <div className="btn-box ps-4">
                            <a href="#" className="btn btn-follow">Following</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-lg-6 col-md-12'>
                <div className='explore-list-box box-card position-relative mb-4'>
                    <div className='top-explore d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventExploreAdmin} alt="" ></Image>
                        </div>
                        <div className='text-box'>
                            <h4>Akosua Adiva</h4>
                            <p>Mike, Joana & 15 more mutual friends...</p>
                        </div>
                        <div className='review-box d-flex align-items-center gap-1'>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(4.66406 4.66797)" fill="#DB8AE8"/><path d="M10.7656 6.22798L11.5478 7.79242C11.6545 8.0102 11.9389 8.21909 12.1789 8.25909L13.5967 8.49464C14.5034 8.64575 14.7167 9.30353 14.0634 9.95242L12.9611 11.0546C12.7745 11.2413 12.6723 11.6013 12.73 11.8591L13.0456 13.2235C13.2945 14.3035 12.7211 14.7213 11.7656 14.1569L10.4367 13.3702C10.1967 13.228 9.80115 13.228 9.5567 13.3702L8.22782 14.1569C7.2767 14.7213 6.69893 14.2991 6.94782 13.2235L7.26337 11.8591C7.32115 11.6013 7.21893 11.2413 7.03226 11.0546L5.93004 9.95242C5.28115 9.30353 5.49004 8.64575 6.3967 8.49464L7.81448 8.25909C8.05004 8.21909 8.33448 8.0102 8.44115 7.79242L9.22337 6.22798C9.65004 5.37909 10.3434 5.37909 10.7656 6.22798Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                    </div>
                    <div className="bottom-explore d-flex align-items-center justify-content-between gap-3">
                        <ul className="d-flex align-items-center flex-md-nowrap gap-2 justify-content-between w-100 list-unstyled m-0 p-0">
                            <li className="text-center">
                                <span className="top-number w-100 d-block">678</span>
                                <span className="text">Followers</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">101</span>
                                <span className="text">Events</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">13</span>
                                <span className="text">Groups</span>
                            </li>
                        </ul>
                        <div className="btn-box ps-4">
                            <a href="#" className="btn btn-follow">Following</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-lg-6 col-md-12'>
                <div className='explore-list-box box-card position-relative mb-4'>
                    <div className='top-explore d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventExploreAdmin} alt="" ></Image>
                        </div>
                        <div className='text-box'>
                            <h4>Akosua Adiva</h4>
                            <p>Mike, Joana & 15 more mutual friends...</p>
                        </div>
                        <div className='review-box d-flex align-items-center gap-1'>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(4.66406 4.66797)" fill="#DB8AE8"/><path d="M10.7656 6.22798L11.5478 7.79242C11.6545 8.0102 11.9389 8.21909 12.1789 8.25909L13.5967 8.49464C14.5034 8.64575 14.7167 9.30353 14.0634 9.95242L12.9611 11.0546C12.7745 11.2413 12.6723 11.6013 12.73 11.8591L13.0456 13.2235C13.2945 14.3035 12.7211 14.7213 11.7656 14.1569L10.4367 13.3702C10.1967 13.228 9.80115 13.228 9.5567 13.3702L8.22782 14.1569C7.2767 14.7213 6.69893 14.2991 6.94782 13.2235L7.26337 11.8591C7.32115 11.6013 7.21893 11.2413 7.03226 11.0546L5.93004 9.95242C5.28115 9.30353 5.49004 8.64575 6.3967 8.49464L7.81448 8.25909C8.05004 8.21909 8.33448 8.0102 8.44115 7.79242L9.22337 6.22798C9.65004 5.37909 10.3434 5.37909 10.7656 6.22798Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                    </div>
                    <div className="bottom-explore d-flex align-items-center justify-content-between gap-3">
                        <ul className="d-flex align-items-center flex-md-nowrap gap-2 justify-content-between w-100 list-unstyled m-0 p-0">
                            <li className="text-center">
                                <span className="top-number w-100 d-block">678</span>
                                <span className="text">Followers</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">101</span>
                                <span className="text">Events</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">13</span>
                                <span className="text">Groups</span>
                            </li>
                        </ul>
                        <div className="btn-box ps-4">
                            <a href="#" className="btn btn-follow">Following</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-lg-6 col-md-12'>
                <div className='explore-list-box box-card position-relative mb-4'>
                    <div className='top-explore d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventExploreAdmin} alt="" ></Image>
                        </div>
                        <div className='text-box'>
                            <h4>Akosua Adiva</h4>
                            <p>Mike, Joana & 15 more mutual friends...</p>
                        </div>
                        <div className='review-box d-flex align-items-center gap-1'>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" fill="#DB8AE8" stroke="white" stroke-width="2"/><rect width="10.6667" height="10.6667" transform="translate(4.66406 4.66797)" fill="#DB8AE8"/><path d="M10.7656 6.22798L11.5478 7.79242C11.6545 8.0102 11.9389 8.21909 12.1789 8.25909L13.5967 8.49464C14.5034 8.64575 14.7167 9.30353 14.0634 9.95242L12.9611 11.0546C12.7745 11.2413 12.6723 11.6013 12.73 11.8591L13.0456 13.2235C13.2945 14.3035 12.7211 14.7213 11.7656 14.1569L10.4367 13.3702C10.1967 13.228 9.80115 13.228 9.5567 13.3702L8.22782 14.1569C7.2767 14.7213 6.69893 14.2991 6.94782 13.2235L7.26337 11.8591C7.32115 11.6013 7.21893 11.2413 7.03226 11.0546L5.93004 9.95242C5.28115 9.30353 5.49004 8.64575 6.3967 8.49464L7.81448 8.25909C8.05004 8.21909 8.33448 8.0102 8.44115 7.79242L9.22337 6.22798C9.65004 5.37909 10.3434 5.37909 10.7656 6.22798Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                    </div>
                    <div className="bottom-explore d-flex align-items-center justify-content-between gap-3">
                        <ul className="d-flex align-items-center flex-md-nowrap gap-2 justify-content-between w-100 list-unstyled m-0 p-0">
                            <li className="text-center">
                                <span className="top-number w-100 d-block">678</span>
                                <span className="text">Followers</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">101</span>
                                <span className="text">Events</span>
                            </li>
                            <li className="text-center">
                                <span className="top-number w-100 d-block">13</span>
                                <span className="text">Groups</span>
                            </li>
                        </ul>
                        <div className="btn-box ps-4">
                            <a href="#" className="btn btn-follow">Following</a>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    </div>
  )
}

export default ExplorePeopleList