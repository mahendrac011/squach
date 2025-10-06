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
                    <input type="email" className="form-control ps-5" placeholder="Search  for people, group or event..." />
                </div>
            </div>
            <div className="right-filter position-relative">
                <button className="icon-button icon-micro border-0">
                    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="42" height="42" rx="21" fill="white"/><rect width="42" height="42" rx="21" stroke="#E7E7E7"/><rect x="11.375" y="11.375" width="19.25" height="19.25" rx="9.625" fill="white"/><path d="M29.0195 16.5879H24.207" stroke="#78297F" stroke-width="1.47656" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.1888 16.5879H12.9805" stroke="#78297F" stroke-width="1.47656" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.3952 19.3958C20.9456 19.3958 22.2025 18.139 22.2025 16.5885C22.2025 15.0381 20.9456 13.7812 19.3952 13.7812C17.8448 13.7812 16.5879 15.0381 16.5879 16.5885C16.5879 18.139 17.8448 19.3958 19.3952 19.3958Z" stroke="#78297F" stroke-width="1.47656" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M29.0208 25.4121H25.8125" stroke="#78297F" stroke-width="1.47656" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.793 25.4121H12.9805" stroke="#78297F" stroke-width="1.47656" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M22.6042 28.2181C24.1546 28.2181 25.4115 26.9612 25.4115 25.4108C25.4115 23.8604 24.1546 22.6035 22.6042 22.6035C21.0537 22.6035 19.7969 23.8604 19.7969 25.4108C19.7969 26.9612 21.0537 28.2181 22.6042 28.2181Z" stroke="#78297F" stroke-width="1.47656" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
            </div>
        </div>
    )
}

export default SearchBar
