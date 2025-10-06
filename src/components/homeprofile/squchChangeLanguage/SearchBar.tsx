"use client";
import React from 'react'
import Image from "next/image";
import ImageSearch from "../../../../public/images/icon-search.svg";
import ImageMicro from "../../../../public/images/microphone-icon.png";


const SearchBar = () => {
    return (
            <div className='searchbar mb-4'>
                <div className="position-relative">
                <input type="email" className="form-control fw-medium" placeholder="Search for country or language..." />
                <div className="position-absolute search-icon">
                    <button className="icon-button icon-search">
                        <Image src={ImageSearch} alt="" />
                    </button>
                </div>
                <div className="position-absolute">
                    <button className="icon-button icon-micro">
                        <Image src={ImageMicro} alt="" />
                    </button>
                </div>
                </div>
            </div>
    )
}

export default SearchBar
