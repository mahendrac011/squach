"use client";
import Link from "next/link";

import React from 'react'
import { Dropdown } from "react-bootstrap";



const SearchBar = () => {
    return (
        <div className="search-box d-flex align-items-center gap-3 pt-4 pb-4">
            <div className="right-filter position-relative d-flex align-items-center justify-content-between gap-2 w-100">
                <div className='left-btn'>
                    <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        <span className="d-block text-purple">Community Dashboard</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default SearchBar
