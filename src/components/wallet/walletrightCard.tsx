"use client";
import React from 'react'
import Image from "next/image";
import SearchBar from './SearchBar';
import Userimage from '../../../public/images/Wuser-img-01.png';

const walletrightCard = () => {
  return (
    <div>
        <SearchBar/>
        <div className='d-flex align-items-center mt-4'>
            <Image src={Userimage} alt=""/>
            <div className='WalletName w-100 ps-2'>
                <h5> (You) Top-up </h5>
                <p> 1st Mar, 5:40 pm </p>
            </div>
            <div className='WalletTransaction_Dtails w-100 ps-2 text-end'>
                <h5> <span>+</span> $50 </h5>
                <p className='Credit'> Credit </p>
            </div>
        </div>
        <div className='d-flex align-items-center mt-3'>
            <Image src={Userimage} alt=""/>
            <div className='WalletName w-100 ps-2'>
                <h5> (You) Top-up </h5>
                <p> 1st Mar, 5:40 pm </p>
            </div>
            <div className='WalletTransaction_Dtails w-100 ps-2 text-end'>
                <h5> <span>-</span> $500 </h5>
                <p className='payoutGenrte'> Payout Generated </p>
            </div>
        </div>
        <div className='d-flex align-items-center mt-3'>
            <div className='ImageName'> <h4 className='mb-0 text-white' >DI</h4> </div>
            <div className='WalletName w-100 ps-2'>
                <h5> Danny Immersion </h5>
                <p> 18th Mar, 5:40 pm </p>
            </div>
            <div className='WalletTransaction_Dtails w-100 ps-2 text-end'>
                <h5> <span> + </span> $1000 </h5>
                <p className='Credit'> Credit </p>
            </div>
        </div>
        <div className='d-flex align-items-center mt-3'>
            <Image src={Userimage} alt=""/>
            <div className='WalletName w-100 ps-2'>
                <h5> Mike Johnson </h5>
                <p> 19th Mar, 5:40 pm </p>
            </div>
            <div className='WalletTransaction_Dtails w-100 ps-2 text-end'>
                <h5> <span>-</span> $100 </h5>
                <p className='debit'> Debited </p>
            </div>
        </div>
        <div className='d-flex align-items-center mt-3'>
            <Image src={Userimage} alt=""/>
            <div className='WalletName w-100 ps-2'>
                <h5> Mike Johnson </h5>
                <p> 19th Mar, 5:40 pm </p>
            </div>
            <div className='WalletTransaction_Dtails w-100 ps-2 text-end'>
                <h5> <span>-</span> $100 </h5>
                <p className='debit'> Debited </p>
            </div>
        </div>
        <div className='d-flex align-items-center mt-3'>
            <Image src={Userimage} alt=""/>
            <div className='WalletName w-100 ps-2'>
                <h5> Mike Johnson </h5>
                <p> 19th Mar, 5:40 pm </p>
            </div>
            <div className='WalletTransaction_Dtails w-100 ps-2 text-end'>
                <h5><span> - </span> $100</h5>
                <p className='debit'> Debited </p>
            </div>
        </div>
    </div>
  )
}

export default walletrightCard