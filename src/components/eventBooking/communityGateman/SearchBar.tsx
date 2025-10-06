"use client";
import Image from "next/image";
import Link from "next/link";

import React from 'react'

import ImageSearch from "../../../public/images/icon-search.svg";
import ImageMicro from "../../../public/images/icon-microphone.svg";


const SearchBar = () => {
    return (
        <div className="search-box w-100 gap-3 ">
            <div className='searchbar w-100 d-flex align-items-center gap-2'>
                <div className="position-relative w-100">
                    <button className="icon-button icon-search position-absolute start-0">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.58268 17.4998C13.9549 17.4998 17.4993 13.9554 17.4993 9.58317C17.4993 5.21092 13.9549 1.6665 9.58268 1.6665C5.21043 1.6665 1.66602 5.21092 1.66602 9.58317C1.66602 13.9554 5.21043 17.4998 9.58268 17.4998Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3327 18.3332L16.666 16.6665" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </button>
                    <input type="email" className="form-control ps-5 w-100 pe-2" placeholder="Search  for people, group or event..." />
                </div>
                 <Link href="" className='btn btn-back-btn p-0 m-0 d-flex border-0 align-items-center gap-2'>
                    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="42" height="42" rx="21" fill="white"/><rect width="42" height="42" rx="21" stroke="#E7E7E7"/><rect width="24" height="24" transform="translate(9 9)" fill="white"/><path d="M27.4698 25.83L27.8598 28.99C27.9598 29.82 27.0698 30.4 26.3598 29.97L22.1698 27.48C21.7098 27.48 21.2599 27.45 20.8199 27.39C21.5599 26.52 21.9998 25.42 21.9998 24.23C21.9998 21.39 19.5398 19.09 16.4998 19.09C15.3398 19.09 14.2699 19.42 13.3799 20C13.3499 19.75 13.3398 19.5 13.3398 19.24C13.3398 14.69 17.2898 11 22.1698 11C27.0498 11 30.9998 14.69 30.9998 19.24C30.9998 21.94 29.6098 24.33 27.4698 25.83Z" fill="white" stroke="#78297F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 24.2298C22 25.4198 21.56 26.5198 20.82 27.3898C19.83 28.5898 18.26 29.3598 16.5 29.3598L13.89 30.9098C13.45 31.1798 12.89 30.8098 12.95 30.2998L13.2 28.3298C11.86 27.3998 11 25.9098 11 24.2298C11 22.4698 11.94 20.9198 13.38 19.9998C14.27 19.4198 15.34 19.0898 16.5 19.0898C19.54 19.0898 22 21.3898 22 24.2298Z" fill="white" stroke="#78297F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </Link>
            </div>
        </div>
    )
}

export default SearchBar
