"use client";
import Image from "next/image";
import Link from "next/link";

import React from 'react'

import ImageMicro from "../../../../public/images/icon-microphone.svg";
import ArrowLeft from "../../../../public/images/arrow-right.svg";


const SearchBar = () => {
    return (
            <div className='searchbar'>
                <div className="position-relative">
                    <Image src={ArrowLeft} alt="" className="position-absolute arrow-left" />                    
                    <input type="email" className="form-control ps-5" placeholder="Search here.." />
                <div className="position-absolute">
                    <button className="btn-close ms-auto"></button>
                    <button className="icon-button icon-micro">
                        <Image src={ImageMicro} alt="" />
                    </button>
                    
                </div>
                </div>
            </div>
    )
}

export default SearchBar
