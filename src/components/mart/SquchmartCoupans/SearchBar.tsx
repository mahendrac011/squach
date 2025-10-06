"use client";
import Image from "next/image";
import Link from "next/link";

import React from 'react'

import ImageSearch from "../../../../public/images/icon-search.svg";
import ImageMicro from "../../../../public/images/icon-microphone.svg";


const SearchBar = () => {
    return (
        <div className='searchbar mb-4'>
            <div className="position-relative">
                <input type="email" className="form-control" placeholder="Have a coupon code? Type here" />
                <button className="btn btn-applay">APPLY</button>
            </div>
        </div>
    )
}

export default SearchBar
