"use client";
import Image from "next/image";
import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import EventsVideoImg from "../../../../public/images/events-video-img.png"
import WantToCreate from "./WantToCreate";
import CreateEvents from "./CreateEvents";
import EventsList from "./EventsList";


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 pt-4'>
                        <div className='position-relative'>
                            <div className=" px-40">
                               <WantToCreate />
                            </div>
                            <div className="mt-4 bg-white create-events-sec px-40">
                                <CreateEvents />
                            </div>
                            <div className="pt-4 bg-gray px-40">
                                <EventsList />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
