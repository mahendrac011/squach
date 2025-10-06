"use client";
import React, { useState } from 'react'
import Image from "next/image";
import WalletImage from "../../../public/images/wallet.png";
import SendMoney from '../../../public/images/send-money.png';
import Request from '../../../public/images/request.png';
import Mypayout from '../../../public/images/mypayout.png';
import SendmoneyModal from './Sendmoneymodal';
import RequestmoneyModal from './Requestmoneymodal';
import Recenttransactionslider from './Recenttransactionslider';

const walletleftCard = () => {
    const [showSendmoneyModal, setShowSendmoneyModal] = useState(false);
    const [showRequestmoneyModal, setShowRequestmoneyModal] = useState(false);
  return (
    <div>
        <div className='d-flex justify-content-between'>
                      <div className='walletBalance_details'>
                        <h5> Wallet Balance </h5>
                        <h2 className='mb-0'> $300 </h2>
                      </div>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.25 10.125H3.75C3.45163 10.125 3.16548 10.0065 2.9545 9.79553C2.74353 9.58455 2.625 9.29841 2.625 9.00004V4.50004C2.625 4.20167 2.74353 3.91552 2.9545 3.70454C3.16548 3.49356 3.45163 3.37504 3.75 3.37504C4.04837 3.37504 4.33452 3.49356 4.5455 3.70454C4.75647 3.91552 4.875 4.20167 4.875 4.50004V6.28129L5.60625 5.55004C7.34974 3.79956 9.71689 2.8129 12.1875 2.80691H12.24C14.6894 2.80097 17.0426 3.75984 18.7903 5.47597C18.8959 5.57927 18.9802 5.70235 19.0383 5.83821C19.0963 5.97406 19.1271 6.12002 19.1287 6.26775C19.1304 6.41549 19.1029 6.5621 19.0479 6.69922C18.9929 6.83634 18.9114 6.96128 18.8081 7.06691C18.7048 7.17254 18.5817 7.2568 18.4459 7.31486C18.31 7.37292 18.1641 7.40366 18.0163 7.40531C17.8686 7.40697 17.722 7.37951 17.5849 7.3245C17.4478 7.26949 17.3228 7.18802 17.2172 7.08472C15.8757 5.77463 14.072 5.04612 12.1969 5.05717C10.3219 5.06823 8.52683 5.81796 7.20094 7.14379L6.46875 7.87504H8.25C8.54837 7.87504 8.83452 7.99356 9.0455 8.20454C9.25647 8.41552 9.375 8.70167 9.375 9.00004C9.375 9.29841 9.25647 9.58455 9.0455 9.79553C8.83452 10.0065 8.54837 10.125 8.25 10.125ZM20.25 13.875H15.75C15.4516 13.875 15.1655 13.9936 14.9545 14.2045C14.7435 14.4155 14.625 14.7017 14.625 15C14.625 15.2984 14.7435 15.5846 14.9545 15.7955C15.1655 16.0065 15.4516 16.125 15.75 16.125H17.5312L16.8 16.8563C15.4761 18.1868 13.6782 18.9373 11.8012 18.9432H11.7609C9.89978 18.948 8.11163 18.2194 6.78375 16.9153C6.57042 16.7067 6.28295 16.5914 5.98459 16.5948C5.68623 16.5981 5.40142 16.7198 5.19281 16.9332C4.9842 17.1465 4.86888 17.434 4.87222 17.7323C4.87557 18.0307 4.99729 18.3155 5.21063 18.5241C6.95833 20.2402 9.31154 21.1991 11.7609 21.1932H11.8125C14.2822 21.1854 16.6479 20.1978 18.39 18.4472L19.125 17.7188V19.5C19.125 19.7984 19.2435 20.0846 19.4545 20.2955C19.6655 20.5065 19.9516 20.625 20.25 20.625C20.5484 20.625 20.8345 20.5065 21.0455 20.2955C21.2565 20.0846 21.375 19.7984 21.375 19.5V15C21.375 14.7017 21.2565 14.4155 21.0455 14.2045C20.8345 13.9936 20.5484 13.875 20.25 13.875Z" fill="#B0B0B0"/>
                      </svg>
                    </div>
                    <div className='walletOption d-flex align-items-cener justify-content-between'>
                        <div className='text-center w-100'>
                            <Image src={WalletImage} alt='' />
                            <h5 className='mt-2 mb-0 text-center'> Top Up </h5>
                        </div>
                        <div className='brdLeft text-center w-100 ms-2'  onClick={() => setShowSendmoneyModal(true)}>
                            <Image src={SendMoney} alt='' />
                            <h5 className='mt-2 mb-0 text-center'> Send </h5>
                        </div>
                        <div className='brdLeft text-center w-100 ms-2' onClick={() => setShowRequestmoneyModal(true)}>
                            <Image src={Request} alt='' />
                            <h5 className='mt-2 mb-0 text-center'> Request </h5>
                        </div>
                        <div className='brdLeft text-center w-100 ms-2'>
                            <Image src={Mypayout} alt='' />
                            <h5 className='mt-2 mb-0 text-center'> My Payouts </h5>
                        </div>
                      
                    </div>
                    <div className='mt-4'>
                        <h4 className='Trnstitle'> Recent Transactions </h4>
                        <Recenttransactionslider />               
                    </div>
                    <SendmoneyModal show={showSendmoneyModal} handleClose={() => setShowSendmoneyModal(false)} />
                    <RequestmoneyModal show={showRequestmoneyModal} handleClose={() => setShowRequestmoneyModal(false)} />
                    
    </div>
  )
}

export default walletleftCard