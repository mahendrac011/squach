"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from 'react'
import ImageSearch from "../../../public/images/icon-search.svg";
import ImageMicro from "../../../public/images/icon-microphone.svg";
import VoiceModals from "./VoiceModals";


const SearchBar = () => {
    const [showPromoChange, setShowPromoChange] = useState(false);
    return (
            <div className='searchbar'>
                 <div className="container">
                 <div className="px-md-4 px-3 purple-flate">
                <div className="position-relative">
                <input type="email" className="form-control" placeholder="Search “Item Category”" />
                <div className="position-absolute">
                    <button className="icon-button icon-search">
                        <Image src={ImageSearch} alt="" />
                    </button>
                    <button className="icon-button icon-micro"  onClick={() => setShowPromoChange(true)}>
                        <Image src={ImageMicro} alt="" />
                    </button>
                </div>
                </div>
                </div>
                </div>
                <VoiceModals show={showPromoChange} handleClose={() => setShowPromoChange(false)} />
            </div>
    )
}

export default SearchBar
