"use client";
import Image from "next/image";
import Link from "next/link";

import React from 'react'

import ImageSearch from "../../../public/images/icon-search.svg";
import ImageMicro from "../../../public/images/icon-microphone.svg";


const SearchBar = () => {
    return (
        <div className="search-box d-flex align-items-center gap-3 ">
            <div className='searchbar w-100'>
                <div className="position-relative">
                    <button className="icon-button icon-search position-absolute start-0">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.58268 17.4998C13.9549 17.4998 17.4993 13.9554 17.4993 9.58317C17.4993 5.21092 13.9549 1.6665 9.58268 1.6665C5.21043 1.6665 1.66602 5.21092 1.66602 9.58317C1.66602 13.9554 5.21043 17.4998 9.58268 17.4998Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3327 18.3332L16.666 16.6665" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                    <input type="email" className="form-control ps-5" placeholder="Find vehicle, furniture and more..." />
                    
                    <div className="position-absolute">
                        <button className="icon-button icon-micro">
                            <Image src={ImageMicro} alt="" />
                        </button>
                    </div>
                </div>
            </div>
            <div className="right-filter position-relative ">
                <button className="btn btn-pink-btn d-flex align-items-center justify-content-center gap-2 w-100">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z" fill="white"/><path d="M16 12.75H8C7.59 12.75 7.25 12.41 7.25 12C7.25 11.59 7.59 11.25 8 11.25H16C16.41 11.25 16.75 11.59 16.75 12C16.75 12.41 16.41 12.75 16 12.75Z" fill="white"/><path d="M12 16.75C11.59 16.75 11.25 16.41 11.25 16V8C11.25 7.59 11.59 7.25 12 7.25C12.41 7.25 12.75 7.59 12.75 8V16C12.75 16.41 12.41 16.75 12 16.75Z" fill="white"/></svg>
                   Post Your Ad
                </button>
            </div>
        </div>
    )
}

export default SearchBar
