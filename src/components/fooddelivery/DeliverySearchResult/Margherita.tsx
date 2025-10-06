"use client";
import Image from "next/image";

import RatedNearYou01 from '../../../../public/images/rated-near-you-01.png'
import RatedNearYou02 from '../../../../public/images/rated-near-you-02.png'

import ImagesOffter1 from '../../../../public/images/offer-img-1.jpg'

import Link from "next/link";   
import React from 'react'
import Recommended from "./Recommended";
import AllRestaurants from "./AllRestaurants";

const Margherita = () => {
    return (
        <div>
            <Recommended/>
            <AllRestaurants/>
        </div>
    )
}

export default Margherita
