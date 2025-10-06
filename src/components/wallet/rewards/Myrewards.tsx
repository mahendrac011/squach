"use client";
import Link from 'next/link';
import React from 'react';
import Image from "next/image";
import Rbus from '../../../../public/images/rbus.svg';
import Rtaxi from '../../../../public/images/rtaxi.svg';
import Rdiningtable from '../../../../public/images/rdiningtable.svg';
import Rfooddelivery from '../../../../public/images/rfooddelivery.svg';
import Rgroceries from '../../../../public/images/rgroceries.svg';
import Rewarimage from '../../../../public/images/rewardimage.png';
import Sharenetwork from '../../../../public/images/sharenetwork.svg';
import { Button, Form } from 'react-bootstrap';
import Accordion from 'react-bootstrap/Accordion';

const Myrewards = () => {
    return (
        <>
            <div className="RewardsSection position-relative">
                <div className="pb-4">
                    <div className='top-back-box d-flex align-items-center'>
                        <div className='left-btn'>
                            <Link href="" className='btn btn-back-btn p-0 m-0'>
                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="10" fill="white" /><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" /><path d="M28.5019 20H11.6719" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </Link>
                        </div>
                        <h5 className='mb-0 ps-3 backlinkHeading'> My Rewards </h5>
                    </div>
                </div>
                <div className='row'>
                    <div className='col-lg-4'>
                        <div className='box-card mb-3 p-0'>
                            <div className='rwcardleft'>
                                <div className='rwcardHeader p-16'>
                                    <div className='d-flex align-items-center gap-2 justify-content-between mb-4'>
                                        <div className='d-flex align-items-center gap-2'>
                                            <svg width="24" height="24" viewBox="0 0 16 16" fill="none">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M7.99844 15.9983C3.59133 15.9983 0 12.4164 0 7.99991C0 3.59279 3.59133 0.00146484 7.99844 0.00146484C12.4149 0.00146484 15.9969 3.59279 15.9969 7.99991C15.9969 12.4164 12.4149 15.9983 7.99844 15.9983Z" fill="#FFDE50" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M7.8125 0.0102539H8.18757V1.9325C8.18757 2.1763 7.8125 2.1763 7.8125 1.9325V0.0102539Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M13.5214 2.21436C13.6152 2.30812 13.6995 2.39252 13.7839 2.48628L12.4243 3.84592C12.2555 4.01471 11.9836 3.76153 12.1617 3.58337L13.5214 2.21436Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M15.9989 7.81201V8.18709H14.0766C13.8234 8.18709 13.8234 7.81201 14.0766 7.81201H15.9989Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M13.7851 13.5224C13.7007 13.6161 13.6163 13.7005 13.5226 13.7849L12.1629 12.4253C11.9848 12.2565 12.2473 11.9846 12.4255 12.1627L13.7851 13.5224Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M8.00004 15.9979C7.94378 15.9979 7.87814 15.9979 7.8125 15.9979V14.0756C7.8125 13.8224 8.18757 13.8224 8.18757 14.0756V15.9979C8.13131 15.9979 8.06567 15.9979 8.00004 15.9979Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M2.48677 13.7846C2.393 13.7002 2.30861 13.6158 2.21484 13.5221L3.57448 12.1624C3.75264 11.9843 4.0152 12.2468 3.84641 12.425L2.48677 13.7846Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M0.0117188 8.18709V7.81201H1.93397C2.17777 7.81201 2.17777 8.18709 1.93397 8.18709H0.0117188Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M2.21484 2.48628L2.48677 2.21436L3.84641 3.58337C4.02457 3.75216 3.75264 4.01471 3.58386 3.84592L2.21484 2.48628Z" fill="#FAA300" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M7.99849 14.2647C4.54781 14.2647 1.74414 11.4516 1.74414 8.00093C1.74414 4.55026 4.54781 1.74658 7.99849 1.74658C11.4492 1.74658 14.2622 4.55026 14.2622 8.00093C14.2622 11.4516 11.4492 14.2647 7.99849 14.2647Z" fill="#FFBD00" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M10.4001 11.8916C10.297 11.8916 8.2716 10.7382 7.99967 10.5882L5.69297 11.8634C5.55232 11.9384 5.38353 11.8165 5.41166 11.6665L5.90864 9.06913L3.98638 7.26878C3.87386 7.15626 3.9395 6.96872 4.08953 6.94059L6.71504 6.6124L7.83089 4.23069C7.9059 4.08066 8.10281 4.08066 8.17783 4.23069L9.29367 6.6124L11.9192 6.94059C12.0786 6.96872 12.1349 7.15626 12.0223 7.26878L10.0907 9.06913L10.5877 11.6665C10.6158 11.779 10.522 11.8916 10.4001 11.8916Z" fill="#FFEA94" />
                                            </svg>
                                            <div className='rwamount'>
                                                <h2 className='mb-0'> $300 </h2>
                                                <p> Reward Coins </p>
                                            </div>
                                        </div>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                            <path d="M21.75 11.0306V8.63994C21.7494 8.0434 21.5121 7.47147 21.0903 7.04965C20.6685 6.62783 20.0966 6.39058 19.5 6.38994H18.75V3.35994C18.7507 2.99215 18.6611 2.62981 18.4892 2.30468C18.3173 1.97956 18.0682 1.70159 17.7638 1.49514C17.4594 1.28868 17.109 1.16006 16.7434 1.12055C16.3777 1.08103 16.0079 1.13183 15.6665 1.26849L12.1865 2.65914C11.2364 1.73428 10.0345 1.11033 8.73147 0.865432C7.42839 0.620535 6.08201 0.765586 4.861 1.28241C3.63998 1.79924 2.59861 2.66487 1.86734 3.77087C1.13606 4.87686 0.747391 6.17405 0.750013 7.49994C0.761081 7.73605 0.784865 7.97139 0.821263 8.20494C0.778616 8.34621 0.754662 8.49245 0.750013 8.63994V20.6399C0.750688 21.2365 0.987958 21.8084 1.40977 22.2302C1.83158 22.652 2.40348 22.8893 3.00001 22.8899H19.5C20.0965 22.8893 20.6684 22.652 21.0903 22.2302C21.5121 21.8084 21.7493 21.2365 21.75 20.6399V18.2549C22.1874 18.1008 22.5665 17.8151 22.835 17.437C23.1036 17.0589 23.2486 16.6069 23.25 16.1431V13.1431C23.2487 12.6792 23.1038 12.2271 22.8352 11.8489C22.5666 11.4706 22.1875 11.1848 21.75 11.0306ZM16.2195 2.66154C16.3336 2.61535 16.4572 2.59796 16.5796 2.61091C16.702 2.62385 16.8193 2.66673 16.9211 2.73577C17.023 2.8048 17.1063 2.89786 17.1636 3.00672C17.221 3.11558 17.2507 3.23689 17.25 3.35994V6.38994H14.1378C13.9909 5.49598 13.6639 4.64119 13.1766 3.87744L16.2195 2.66154ZM7.50001 2.24994C8.53836 2.24994 9.5534 2.55785 10.4168 3.13473C11.2801 3.7116 11.953 4.53154 12.3504 5.49085C12.7477 6.45017 12.8517 7.50577 12.6491 8.52417C12.4466 9.54257 11.9465 10.478 11.2123 11.2123C10.4781 11.9465 9.54264 12.4465 8.52424 12.6491C7.50584 12.8516 6.45024 12.7477 5.49093 12.3503C4.53161 11.953 3.71168 11.28 3.1348 10.4167C2.55792 9.55333 2.25001 8.53829 2.25001 7.49994C2.25168 6.10807 2.80534 4.77368 3.78954 3.78947C4.77375 2.80527 6.10814 2.25161 7.50001 2.24994ZM19.5 21.3899H3.00001C2.80117 21.3897 2.61055 21.3106 2.46995 21.17C2.32935 21.0294 2.25025 20.8388 2.25001 20.6399L2.25871 11.701C3.10329 12.7711 4.25415 13.5581 5.55769 13.957C6.86123 14.3559 8.25543 14.3478 9.55422 13.9336C10.853 13.5195 11.9946 12.7191 12.8266 11.6392C13.6586 10.5593 14.1415 9.2514 14.2107 7.88994H19.5C19.6989 7.89018 19.8895 7.96927 20.0301 8.10988C20.1707 8.25048 20.2498 8.4411 20.25 8.63994V10.8925H18C17.4035 10.8932 16.8316 11.1304 16.4098 11.5522C15.988 11.9741 15.7507 12.546 15.75 13.1425V16.1425C15.7506 16.739 15.9879 17.311 16.4097 17.7328C16.8315 18.1546 17.4035 18.3919 18 18.3925H20.25V20.6399C20.2498 20.8388 20.1707 21.0294 20.0301 21.17C19.8895 21.3106 19.6989 21.3897 19.5 21.3899ZM21.75 16.1428C21.7496 16.3402 21.6714 16.5295 21.5324 16.6696C21.3933 16.8097 21.2046 16.8894 21.0072 16.8913L21 16.8899L20.985 16.8928H18C17.8012 16.8926 17.6105 16.8135 17.4699 16.6729C17.3293 16.5323 17.2503 16.3416 17.25 16.1428V13.1428C17.2503 12.944 17.3293 12.7533 17.4699 12.6127C17.6105 12.4721 17.8012 12.393 18 12.3928H21C21.1989 12.393 21.3895 12.4721 21.5301 12.6127C21.6707 12.7533 21.7498 12.944 21.75 13.1428V16.1428Z" fill="white" />
                                            <path d="M5.25 8.25H6.75V9.75C6.75 9.94891 6.82902 10.1397 6.96967 10.2803C7.11032 10.421 7.30109 10.5 7.5 10.5C7.69891 10.5 7.88968 10.421 8.03033 10.2803C8.17098 10.1397 8.25 9.94891 8.25 9.75V8.25H9.75C9.94891 8.25 10.1397 8.17098 10.2803 8.03033C10.421 7.88968 10.5 7.69891 10.5 7.5C10.5 7.30109 10.421 7.11032 10.2803 6.96967C10.1397 6.82902 9.94891 6.75 9.75 6.75H8.25V5.25C8.25 5.05109 8.17098 4.86032 8.03033 4.71967C7.88968 4.57902 7.69891 4.5 7.5 4.5C7.30109 4.5 7.11032 4.57902 6.96967 4.71967C6.82902 4.86032 6.75 5.05109 6.75 5.25V6.75H5.25C5.05109 6.75 4.86032 6.82902 4.71967 6.96967C4.57902 7.11032 4.5 7.30109 4.5 7.5C4.5 7.69891 4.57902 7.88968 4.71967 8.03033C4.86032 8.17098 5.05109 8.25 5.25 8.25Z" fill="white" />
                                        </svg>
                                    </div>
                                    <div className='rwearningCards d-flex align-items-center justify-content-between gap-2'>
                                        <div className='rwcard w-50'>
                                            <h5> 125 </h5>
                                            <p> Earned this Month </p>
                                        </div>
                                        <div className='rwcard w-50'>
                                            <h5> 350 </h5>
                                            <p> Expiring in days </p>
                                        </div>
                                    </div>
                                </div>
                                <div className='rwcardFooter p-16'>
                                    <p>
                                        Earn Reward Coins every time you pay with your Squch Wallet.
                                        For every 100 coins, you get $1 in wallet balance—automatically added and ready to use on your next purchase.
                                        Spend more, earn more—it’s that simple.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className='d-none d-lg-block'>
                            <Button type='button' className='btn btn-primary m-0 w-100'> Redeem to My Wallet </Button>
                        </div>
                    </div>
                    <div className='col-lg-8'>
                        <div className='box-card p-3'>
                            <h5 className='mb-0'> Recent Transections </h5>
                            <div className='mt-2'>
                                <div className='rscard d-flex align-items-center gap-2 justify-content-between pt-2 pb-3 mb-3'>
                                    <div className='d-flex align-items-center gap-2'>
                                        <Image src={Rbus} alt='bus' />
                                        <div className='rscardDetails'>
                                            <h4> Bus Ticket Booked </h4>
                                            <p> <span> 27 June 2025 </span> <span className='dots'></span> <span>12:00 PM</span> <span className='dots'></span> <span>$120</span> </p>
                                        </div>
                                    </div>
                                    <h5 className='rewardPoint'> + 34 </h5>
                                </div>
                                <div className='rscard d-flex align-items-center gap-2 justify-content-between pt-2 pb-3 mb-3'>
                                    <div className='d-flex align-items-center gap-2'>
                                        <Image src={Rtaxi} alt='taxi' />
                                        <div className='rscardDetails'>
                                            <h4> Ride Booked </h4>
                                            <p> <span> 27 June 2025 </span> <span className='dots'></span> <span>12:00 PM</span> <span className='dots'></span> <span>$120</span> </p>
                                        </div>
                                    </div>
                                    <h5 className='rewardPoint'> + 34 </h5>
                                </div>
                                <div className='rscard d-flex align-items-center gap-2 justify-content-between pt-2 pb-3 mb-3'>
                                    <div className='d-flex align-items-center gap-2'>
                                        <Image src={Rdiningtable} alt='dining' />
                                        <div className='rscardDetails'>
                                            <h4> Table Reserved </h4>
                                            <p> <span> 27 June 2025 </span> <span className='dots'></span> <span>12:00 PM</span> <span className='dots'></span> <span>$120</span> </p>
                                        </div>
                                    </div>
                                    <h5 className='rewardPoint'> + 34 </h5>
                                </div>
                                <div className='rscard d-flex align-items-center gap-2 justify-content-between pt-2 pb-3 mb-3'>
                                    <div className='d-flex align-items-center gap-2'>
                                        <Image src={Rfooddelivery} alt='food' />
                                        <div className='rscardDetails'>
                                            <h4> Food Delivered </h4>
                                            <p> <span> 27 June 2025 </span> <span className='dots'></span> <span>12:00 PM</span> <span className='dots'></span> <span>$120</span> </p>
                                        </div>
                                    </div>
                                    <h5 className='rewardPoint'> + 34 </h5>
                                </div>
                                <div className='rscard d-flex align-items-center gap-2 justify-content-between pt-2 pb-3 mb-3'>
                                    <div className='d-flex align-items-center gap-2'>
                                        <Image src={Rgroceries} alt='grocery' />
                                        <div className='rscardDetails'>
                                            <h4> Groceries Delivered </h4>
                                            <p> <span> 27 June 2025 </span> <span className='dots'></span> <span>12:00 PM</span> <span className='dots'></span> <span>$120</span> </p>
                                        </div>
                                    </div>
                                    <h5 className='rewardPoint'> + 34 </h5>
                                </div>
                            </div>
                            <div className='mt-4'>
                                <div className='position-relative'>
                                    <Image className='w-100 object-fit-fill' src={Rewarimage} alt='rewardimage' />
                                    <div className='referalCar position-relative'>
                                        <h4> Share Your Referral </h4>
                                        <p>
                                            When someone signs up using your referral link, you’ll get 60 Reward Coins as a thank-you.
                                            It’s simple—share, invite, and get rewarded every time a new user joins through you.
                                        </p>
                                        <div className="form-group  refreal_copy d-flex align-items-center justify-content-between gap-2">
                                            <div className='position-relative flex-grow-1'>
                                                <Form.Control type="text" placeholder="https://www.squch.com/referralcode"  aria-label="https://www.squch.com/referralcode" />
                                                <svg className='rwcopyicon' width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M13.5 2.15674H5.5C5.36739 2.15674 5.24021 2.20942 5.14645 2.30318C5.05268 2.39695 5 2.52413 5 2.65674V5.15674H2.5C2.36739 5.15674 2.24021 5.20942 2.14645 5.30318C2.05268 5.39695 2 5.52413 2 5.65674V13.6567C2 13.7893 2.05268 13.9165 2.14645 14.0103C2.24021 14.1041 2.36739 14.1567 2.5 14.1567H10.5C10.6326 14.1567 10.7598 14.1041 10.8536 14.0103C10.9473 13.9165 11 13.7893 11 13.6567V11.1567H13.5C13.6326 11.1567 13.7598 11.1041 13.8536 11.0103C13.9473 10.9165 14 10.7893 14 10.6567V2.65674C14 2.52413 13.9473 2.39695 13.8536 2.30318C13.7598 2.20942 13.6326 2.15674 13.5 2.15674ZM10 13.1567H3V6.15674H10V13.1567ZM13 10.1567H11V5.65674C11 5.52413 10.9473 5.39695 10.8536 5.30318C10.7598 5.20942 10.6326 5.15674 10.5 5.15674H6V3.15674H13V10.1567Z" fill="#B0B0B0"/>
                                                </svg>
                                            </div>
                                            <div className='rwshareBtn-group'>
                                                <Button type='button' className="btn btn-grey m-0 d-flex align-items-center gap-2" > 
                                                    Share
                                                    <svg width="16" height="16" viewBox="0 0 14 15" fill="none">
                                                        <g clip-path="url(#clip0_17287_83284)">
                                                        <path d="M9.62563 8.6879C9.03959 8.68696 8.47356 8.901 8.03477 9.28946L5.80297 7.85665C5.9415 7.40026 5.9415 6.91303 5.80297 6.45665L8.03477 5.02384C8.46918 5.40561 9.02697 5.61745 9.60529 5.6203C10.1836 5.62314 10.7435 5.4168 11.1816 5.03932C11.6197 4.66184 11.9066 4.13868 11.9894 3.5663C12.0721 2.99393 11.9451 2.41094 11.6318 1.92483C11.3185 1.43872 10.84 1.08228 10.2846 0.921232C9.72912 0.760183 9.13418 0.805387 8.60943 1.04851C8.08469 1.29163 7.66555 1.71627 7.42928 2.24413C7.19302 2.772 7.15556 3.36748 7.32383 3.92079L5.09149 5.35196C4.74434 5.04517 4.316 4.84511 3.85793 4.77582C3.39985 4.70653 2.93151 4.77095 2.50915 4.96135C2.0868 5.15175 1.72839 5.46002 1.47696 5.84915C1.22554 6.23828 1.0918 6.69172 1.0918 7.15501C1.0918 7.6183 1.22554 8.07173 1.47696 8.46086C1.72839 8.84999 2.0868 9.15827 2.50915 9.34866C2.93151 9.53906 3.39985 9.60348 3.85793 9.53419C4.316 9.4649 4.74434 9.26485 5.09149 8.95805L7.32329 10.3941C7.17603 10.8784 7.18526 11.3969 7.34965 11.8756C7.51404 12.3544 7.82523 12.7691 8.23893 13.0608C8.65264 13.3524 9.1478 13.5062 9.65395 13.5002C10.1601 13.4942 10.6515 13.3288 11.0582 13.0274C11.4649 12.726 11.7661 12.304 11.9192 11.8215C12.0722 11.339 12.0691 10.8205 11.9104 10.3398C11.7518 9.85916 11.4455 9.44077 11.0353 9.14418C10.6251 8.8476 10.1318 8.68793 9.62563 8.6879ZM9.62563 2.1254C9.84195 2.1254 10.0534 2.18955 10.2333 2.30973C10.4132 2.42991 10.5533 2.60073 10.6361 2.80059C10.7189 3.00044 10.7406 3.22036 10.6984 3.43253C10.6562 3.64469 10.552 3.83958 10.399 3.99255C10.2461 4.14551 10.0512 4.24968 9.83901 4.29188C9.62684 4.33408 9.40693 4.31242 9.20707 4.22964C9.00721 4.14686 8.83639 4.00667 8.71621 3.8268C8.59603 3.64694 8.53188 3.43547 8.53188 3.21915C8.53188 2.92907 8.64711 2.65087 8.85223 2.44575C9.05735 2.24063 9.33555 2.1254 9.62563 2.1254ZM3.50063 8.2504C3.28431 8.2504 3.07284 8.18625 2.89298 8.06607C2.71311 7.94589 2.57292 7.77506 2.49014 7.57521C2.40735 7.37535 2.38569 7.15543 2.4279 6.94327C2.4701 6.7311 2.57427 6.53621 2.72723 6.38325C2.8802 6.23029 3.07508 6.12612 3.28725 6.08391C3.49942 6.04171 3.71933 6.06337 3.91919 6.14615C4.11905 6.22894 4.28987 6.36913 4.41005 6.54899C4.53023 6.72886 4.59438 6.94032 4.59438 7.15665C4.59438 7.44673 4.47915 7.72493 4.27403 7.93005C4.06891 8.13516 3.79071 8.2504 3.50063 8.2504ZM9.62563 12.1879C9.40931 12.1879 9.19784 12.1238 9.01798 12.0036C8.83811 11.8834 8.69792 11.7126 8.61514 11.5127C8.53235 11.3129 8.51069 11.0929 8.5529 10.8808C8.5951 10.6686 8.69927 10.4737 8.85223 10.3208C9.0052 10.1678 9.20008 10.0636 9.41225 10.0214C9.62442 9.97921 9.84433 10.0009 10.0442 10.0837C10.244 10.1664 10.4149 10.3066 10.5351 10.4865C10.6552 10.6664 10.7194 10.8778 10.7194 11.0941C10.7194 11.3842 10.6041 11.6624 10.399 11.8675C10.1939 12.0727 9.91571 12.1879 9.62563 12.1879Z" fill="#262626"/>
                                                        </g>
                                                        <defs>
                                                        <clipPath id="clip0_17287_83284">
                                                        <rect width="14" height="14" fill="white" transform="translate(0 0.156738)"/>
                                                        </clipPath>
                                                        </defs>
                                                    </svg>  
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='walletaccordian mt-3'>
                                <h3> Most Frequent Questions </h3>
                                <div className='Rewardaccordion'>
                                    <Accordion defaultActiveKey="0">
                                        <Accordion.Item eventKey="0">
                                            <Accordion.Header>
                                                How do i earn points?
                                                <svg width="16" height="16" viewBox="0 0 16 17" fill="none" className='accordn-arrow'>
                                                    <path d="M8.53164 8.16611L12.7816 3.91611C13.0754 3.62236 13.0754 3.14736 12.7816 2.85674L12.0754 2.15049C11.7816 1.85674 11.3066 1.85674 11.016 2.15049L8.00352 5.16299L4.99102 2.15049C4.69727 1.85674 4.22227 1.85674 3.93164 2.15049L3.21914 2.85361C2.92539 3.14736 2.92539 3.62236 3.21914 3.91299L7.46914 8.16299C7.76289 8.45986 8.23789 8.45986 8.53164 8.16611ZM7.46914 14.1661L3.21914 9.91611C2.92539 9.62236 2.92539 9.14736 3.21914 8.85674L3.92539 8.15049C4.21914 7.85674 4.69414 7.85674 4.98477 8.15049L8.00039 11.1599L11.0129 8.14736C11.3066 7.85361 11.7816 7.85361 12.0723 8.14736L12.7816 8.85361C13.0754 9.14736 13.0754 9.62236 12.7816 9.91299L8.53164 14.163C8.23789 14.4599 7.76289 14.4599 7.46914 14.1661Z" fill="#6D6D6D"/>
                                                </svg>
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Our affiliate program pays you by referring new customers to us. When someone registers through your referral link you receive a commission
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="1">
                                            <Accordion.Header>
                                                When are points credited?
                                                <svg width="16" height="16" viewBox="0 0 16 17" fill="none" className='accordn-arrow'>
                                                    <path d="M8.53164 8.16611L12.7816 3.91611C13.0754 3.62236 13.0754 3.14736 12.7816 2.85674L12.0754 2.15049C11.7816 1.85674 11.3066 1.85674 11.016 2.15049L8.00352 5.16299L4.99102 2.15049C4.69727 1.85674 4.22227 1.85674 3.93164 2.15049L3.21914 2.85361C2.92539 3.14736 2.92539 3.62236 3.21914 3.91299L7.46914 8.16299C7.76289 8.45986 8.23789 8.45986 8.53164 8.16611ZM7.46914 14.1661L3.21914 9.91611C2.92539 9.62236 2.92539 9.14736 3.21914 8.85674L3.92539 8.15049C4.21914 7.85674 4.69414 7.85674 4.98477 8.15049L8.00039 11.1599L11.0129 8.14736C11.3066 7.85361 11.7816 7.85361 12.0723 8.14736L12.7816 8.85361C13.0754 9.14736 13.0754 9.62236 12.7816 9.91299L8.53164 14.163C8.23789 14.4599 7.76289 14.4599 7.46914 14.1661Z" fill="#6D6D6D"/>
                                                </svg>
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                                                minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                                                aliquip ex ea commodo consequat. Duis aute irure dolor in
                                                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                                                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                                                culpa qui officia deserunt mollit anim id est laborum.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="2">
                                            <Accordion.Header>
                                                Do points expire?
                                                <svg width="16" height="16" viewBox="0 0 16 17" fill="none" className='accordn-arrow'>
                                                    <path d="M8.53164 8.16611L12.7816 3.91611C13.0754 3.62236 13.0754 3.14736 12.7816 2.85674L12.0754 2.15049C11.7816 1.85674 11.3066 1.85674 11.016 2.15049L8.00352 5.16299L4.99102 2.15049C4.69727 1.85674 4.22227 1.85674 3.93164 2.15049L3.21914 2.85361C2.92539 3.14736 2.92539 3.62236 3.21914 3.91299L7.46914 8.16299C7.76289 8.45986 8.23789 8.45986 8.53164 8.16611ZM7.46914 14.1661L3.21914 9.91611C2.92539 9.62236 2.92539 9.14736 3.21914 8.85674L3.92539 8.15049C4.21914 7.85674 4.69414 7.85674 4.98477 8.15049L8.00039 11.1599L11.0129 8.14736C11.3066 7.85361 11.7816 7.85361 12.0723 8.14736L12.7816 8.85361C13.0754 9.14736 13.0754 9.62236 12.7816 9.91299L8.53164 14.163C8.23789 14.4599 7.76289 14.4599 7.46914 14.1661Z" fill="#6D6D6D"/>
                                                </svg>
                                            </Accordion.Header>
                                            <Accordion.Body>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                                                minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                                                aliquip ex ea commodo consequat. Duis aute irure dolor in
                                                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                                                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                                                culpa qui officia deserunt mollit anim id est laborum.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                        <Accordion.Item eventKey="3">
                                            <Accordion.Header>How do i redeem rewards?</Accordion.Header>
                                            <Accordion.Body>
                                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                                                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                                                minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                                                aliquip ex ea commodo consequat. Duis aute irure dolor in
                                                reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                                                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                                                culpa qui officia deserunt mollit anim id est laborum.
                                            </Accordion.Body>
                                        </Accordion.Item>
                                    </Accordion>

                                </div>
                            </div>
                        </div>
                        <div className='d-none d-lg-none'>
                            <Button type='button' className='btn btn-primary m-0 w-100'> Redeem to My Wallet </Button>
                        </div>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Myrewards
