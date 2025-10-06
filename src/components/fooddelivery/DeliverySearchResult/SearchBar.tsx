"use client";
import Image from "next/image";
import Link from "next/link";

import React from 'react'

// import ImageSearch from "../../../../public/images/icon-search.svg";
import CloseSquare from "../../../../public/images/close-square.svg";

import ImageMicro from "../../../../public/images/icon-microphone.svg";


const SearchBar = () => {
    return (
            <div className='searchbar'>
                <div className="position-relative">
                <input type="email" className="form-control" placeholder="Fresh Fruits”" />
                <div className="position-absolute">
                    <button className="icon-button icon-search">
                        <Image src={CloseSquare} alt="" />
                    </button>
                    <button className="icon-button icon-micro">
                        <Image src={ImageMicro} alt="" />
                    </button>
                </div>
                </div>
            </div>
    )
}

export default SearchBar
