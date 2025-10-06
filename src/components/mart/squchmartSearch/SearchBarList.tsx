"use client";
import Image from "next/image";
import Link from "next/link";

import React from 'react'
import Mango from "../../../../public/images/mango-small.png"
import Apple from "../../../../public/images/apple-small.png"




const SearchBarList = () => {
    return (
        <div className="search-bar-list-wrap">
            <h5 className="mb-3">Your Recent Search</h5> 
            <ul className="my-3 search-bar-list list-unstyled">
                <li>
                    <div className="d-flex align-items-center">
                        <div className="left-avatar prod-thumb">
                            <Image src={Mango}  alt="" />
                        </div>
                        <div className="right-avatar-detail align-self-start">
                            <h5 className="m-0">Mango</h5>
                            <p className="m-0 small text-muted">Fresh Fruits</p>
                        </div>
                        <button className="btn-close ms-auto"></button>
                    </div>
                </li>
                <li>
                    <div className="d-flex align-items-center">
                        <div className="left-avatar prod-thumb">
                            <Image src={Apple}  alt="" />
                        </div>
                        <div className="right-avatar-detail align-self-start">
                            <h5 className="m-0">Apple</h5>
                            <p className="m-0 small text-muted">Fresh Fruits</p>
                        </div>
                        <button className="btn-close ms-auto"></button>
                    </div>
                </li>
            </ul>
            <h5 className="my-3">What’s on your mind</h5> 
        </div>
       
    )
}

export default SearchBarList