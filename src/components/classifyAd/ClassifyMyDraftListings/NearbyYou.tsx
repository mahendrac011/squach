"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import { Button, Dropdown } from 'react-bootstrap'
import NearbyYouList from './NearbyYouList';
import NearbyYouGrid from './NearbyYouGrid';

const NearbyYou = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  return (
     <div className='near-you-sec mt-0'>
        <div className='btn-filter-box'>
            <div className='events-create-sec px-40'>
                <div className='inner-events-create d-flex align-items-center gap-2 justify-content-between flex-wrap p-0 m-0 mb-3 pt-4'>
                    <div className="heading-events-head m-0">
                      <h2>My Ads</h2>
                    </div>
                    <div className='btn-dropdown-box'>
                       <ul className='d-flex align-items-center list-unstyled p-0 m-0'>
                          <li>
                           <Button type="button" className={`btn btn-list p-0 m-0 border-0 bg-transparent ${ viewMode === "list" ? "active" : "" }`} onClick={() => setViewMode("list")}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 6H23C23.2652 6 23.5196 5.89464 23.7071 5.70711C23.8946 5.51957 24 5.26522 24 5C24 4.73478 23.8946 4.48043 23.7071 4.29289C23.5196 4.10536 23.2652 4 23 4H7C6.73478 4 6.48043 4.10536 6.29289 4.29289C6.10536 4.48043 6 4.73478 6 5C6 5.26522 6.10536 5.51957 6.29289 5.70711C6.48043 5.89464 6.73478 6 7 6Z" fill="#3D3D3D"/><path d="M23 11H7C6.73478 11 6.48043 11.1054 6.29289 11.2929C6.10536 11.4804 6 11.7348 6 12C6 12.2652 6.10536 12.5196 6.29289 12.7071C6.48043 12.8946 6.73478 13 7 13H23C23.2652 13 23.5196 12.8946 23.7071 12.7071C23.8946 12.5196 24 12.2652 24 12C24 11.7348 23.8946 11.4804 23.7071 11.2929C23.5196 11.1054 23.2652 11 23 11Z" fill="#3D3D3D"/><path d="M23 18H7C6.73478 18 6.48043 18.1054 6.29289 18.2929C6.10536 18.4804 6 18.7348 6 19C6 19.2652 6.10536 19.5196 6.29289 19.7071C6.48043 19.8946 6.73478 20 7 20H23C23.2652 20 23.5196 19.8946 23.7071 19.7071C23.8946 19.5196 24 19.2652 24 19C24 18.7348 23.8946 18.4804 23.7071 18.2929C23.5196 18.1054 23.2652 18 23 18Z" fill="#3D3D3D"/><path d="M2 7C3.10457 7 4 6.10457 4 5C4 3.89543 3.10457 3 2 3C0.89543 3 0 3.89543 0 5C0 6.10457 0.89543 7 2 7Z" fill="#3D3D3D"/><path d="M2 14C3.10457 14 4 13.1046 4 12C4 10.8954 3.10457 10 2 10C0.89543 10 0 10.8954 0 12C0 13.1046 0.89543 14 2 14Z" fill="#3D3D3D"/><path d="M2 21C3.10457 21 4 20.1046 4 19C4 17.8954 3.10457 17 2 17C0.89543 17 0 17.8954 0 19C0 20.1046 0.89543 21 2 21Z" fill="#3D3D3D"/></svg>
                            </Button>
                          </li>
                          <li>
                            <Button type="button" className={`btn btn-grid p-0 m-0 border-0 bg-transparent ${ viewMode === "grid" ? "active" : "" }`} onClick={() => setViewMode("grid")}>
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 8.52V3.98C22 2.57 21.36 2 19.77 2H15.73C14.14 2 13.5 2.57 13.5 3.98V8.51C13.5 9.93 14.14 10.49 15.73 10.49H19.77C21.36 10.5 22 9.93 22 8.52Z" fill="black"/><path d="M22 19.77V15.73C22 14.14 21.36 13.5 19.77 13.5H15.73C14.14 13.5 13.5 14.14 13.5 15.73V19.77C13.5 21.36 14.14 22 15.73 22H19.77C21.36 22 22 21.36 22 19.77Z" fill="black"/><path d="M10.5 8.52V3.98C10.5 2.57 9.86 2 8.27 2H4.23C2.64 2 2 2.57 2 3.98V8.51C2 9.93 2.64 10.49 4.23 10.49H8.27C9.86 10.5 10.5 9.93 10.5 8.52Z" fill="black"/><path d="M10.5 19.77V15.73C10.5 14.14 9.86 13.5 8.27 13.5H4.23C2.64 13.5 2 14.14 2 15.73V19.77C2 21.36 2.64 22 4.23 22H8.27C9.86 22 10.5 21.36 10.5 19.77Z" fill="black"/></svg>
                            </Button>
                          </li>
                       </ul>
                    </div>
                </div>
                <ul className='listing-events list-unstyled p-0 m-0 d-flex align-items-center gap-2 mb-0'>
                        <li>
                            <Link href="" className='btn btn-border bg-white d-flex align-items-center px-3 text-center rounded-5 active-btn'>
                                <span>Draft</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className='btn btn-border bg-white d-flex align-items-center px-3 text-center rounded-5 '>
                                <span>Selling</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className='btn btn-border bg-white d-flex align-items-center px-3 text-center rounded-5 '>
                                <span>Featured</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className='btn btn-border bg-white d-flex align-items-center px-3 text-center rounded-5 '>
                                <span>Expired</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className='btn btn-border bg-white d-flex align-items-center px-3 text-center rounded-5 '>
                                <span>Sold</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="" className='btn btn-border bg-white d-flex align-items-center px-3 text-center rounded-5 '>
                                <span>Renting /Leasing</span>
                            </Link>
                        </li>
                    </ul>
            </div>

             <div className="condition-list-grid-box mt-0 px-40 pb-4 pt-4 ">
              {viewMode === "grid" ? <NearbyYouGrid /> : <NearbyYouList />}
            </div>

        </div>
    </div>
  )
}

export default NearbyYou