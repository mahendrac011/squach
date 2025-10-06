"use client";
import Image from "next/image";
import Link from 'next/link';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Button from 'react-bootstrap/Button';
import UserPic1 from '../../../../public/images/user-pic1.png'
import UserPic2 from '../../../../public/images/user-pic2.png'
import UserPic3 from '../../../../public/images/user-pic3.png'
import GreenChecks from '../../../../public/images/GreenChecks.png'
import Classifymassage01 from '../../../../public/images/Classifymassage01.png'
import { useEffect, useRef, useState } from "react";
import { Dropdown } from "react-bootstrap";
import CustomCalendar from "./CustomCalendar";
import MakingAnOfferModal from "./MakingAnOfferModal";
import ChooseAnOptionModal from "./ChooseAnOptionModal";
import PaymentSettlementModal from "./PaymentSettlementModal";

const Message = () => {
  const [showChat, setShowChat] = useState(false);
  const messageSecRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = () => {
    if (window.innerWidth <= 992) {
      setShowChat(true);
    }
  };

  const handleClose = () => {
    setShowChat(false);
  };

  // Close on outside click or escape key (optional)
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);



    const [key, setKey] = useState<string>('Groups');

  const handleTabSelect = (selectedKey: string | null) => {
    if (selectedKey !== null) {
      setKey(selectedKey);
    }
  };

  const renderTitle = (label: string) => (
    <span className="tab-title d-flex align-items-center gap-2 justify-content-center">
      {label}
    </span>
  );


/*****calendar***** */


    const [showCalendar, setShowCalendar] = useState(false);
    const [showAnOffer, setShowAnOffer] = useState(false);
    const [showAnOption, setShowAnOption] = useState(false);
    const [showSettlement, setShowSettlement] = useState(false);

     const handleCalendar = () => {
        setShowCalendar(true);
    }; 
    const handleAnOffer = () => {
        setShowAnOffer(true);
    };
    const handleAnOption = () => {
        setShowAnOption(true);
    };
    const handleSettlement = () => {
        setShowSettlement(true);
    };
    
    const handleCloseAll = () => {
        setShowCalendar(false)
        setShowAnOffer(false)
        setShowAnOption(false)
        setShowSettlement(false)
    };




  return (
    <div className={`massage-sec ${showChat ? "chat-open" : ""}`} ref={messageSecRef}>
           {showChat && (
                <div className="chat-overlay d-lg-none" onClick={handleClose}></div>
            )}
        <div className='message-com-sec chat-box-massage-sec d-flex flex-lg-nowrap flex-wrap position-relative'>
            <div className='chat-admin-box'>
                <div className="chat-head-box">
                    <div className='top-heading d-flex align-items-center gap-2'>
                        <h3>My Chats</h3>
                    </div>
                    <div className='search-box-mid'>
                        <div className="search-box d-flex align-items-center gap-2 ">
                            <div className='searchbar w-100'>
                                <div className="position-relative">
                                    <button className="icon-button icon-search position-absolute start-0">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.58268 17.4998C13.9549 17.4998 17.4993 13.9554 17.4993 9.58317C17.4993 5.21092 13.9549 1.6665 9.58268 1.6665C5.21043 1.6665 1.66602 5.21092 1.66602 9.58317C1.66602 13.9554 5.21043 17.4998 9.58268 17.4998Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3327 18.3332L16.666 16.6665" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    </button>
                                    <input type="text" className="form-control ps-5" placeholder="Search...." />
                                </div>
                            </div>
                            <div className="right-filter position-relative">
                                <button className="icon-button icon-micro border-0">
                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="36" height="36" rx="18" fill="white"/><path d="M25.7586 13.7316L22.268 10.2402C22.1519 10.1241 22.0141 10.032 21.8624 9.9692C21.7107 9.90637 21.5482 9.87402 21.384 9.87402C21.2198 9.87402 21.0572 9.90637 20.9056 9.9692C20.7539 10.032 20.6161 10.1241 20.5 10.2402L10.8664 19.8746C10.7498 19.9903 10.6574 20.1279 10.5945 20.2796C10.5316 20.4313 10.4995 20.594 10.5 20.7582V24.2496C10.5 24.5811 10.6317 24.8991 10.8661 25.1335C11.1005 25.3679 11.4185 25.4996 11.75 25.4996H15.2414C15.4056 25.5001 15.5683 25.468 15.72 25.4051C15.8717 25.3422 16.0094 25.2498 16.125 25.1332L25.7586 15.4996C25.8747 15.3835 25.9668 15.2457 26.0296 15.0941C26.0925 14.9424 26.1248 14.7798 26.1248 14.6156C26.1248 14.4515 26.0925 14.2889 26.0296 14.1372C25.9668 13.9855 25.8747 13.8477 25.7586 13.7316ZM15.2414 24.2496H11.75V20.7582L18.625 13.8832L22.1164 17.3746L15.2414 24.2496ZM23 16.4902L19.5086 12.9996L21.3836 11.1246L24.875 14.6152L23 16.4902Z" fill="#78297F"/></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='chat-sidebar-body overflow-auto tabs-com-sec position-relative'>
                    <Tabs activeKey={key} onSelect={handleTabSelect} className="tabs-nav-box align-items-center text-center flex-nowrap overflow-hidden d-flex gap-0">
                        <Tab eventKey="Groups" title={renderTitle('Buying')}>
                            <div className="tabs-inner">
                                <div className="inner-tabs-box">
                                    <ul className='flex-column nav-chat-menu scrollbar-scroll'>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative  fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1 d-flex gap-2 justify-content-between'>
                                                        <div className="txet-left-box w-100"  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                            <div className="user-chat-name">Jenni</div>
                                                            <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                        </div>
                                                        <div className="left-chat-date-box d-flex align-items-center gap-2">
                                                            <div className="date-box text-end">
                                                                <span className='chat-status'>Yesterday</span>
                                                                <span className="chat-total">2</span>
                                                            </div>
                                                            <div className="drop-down-chat">
                                                                <Dropdown className="cust-dropdown-box  icons-chat-dropdown">
                                                                    <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="28" rx="14" fill="#F8EBFC"/><path d="M15.75 14C15.75 14.3461 15.6474 14.6845 15.4551 14.9722C15.2628 15.26 14.9895 15.4843 14.6697 15.6168C14.3499 15.7492 13.9981 15.7839 13.6586 15.7164C13.3191 15.6489 13.0073 15.4822 12.7626 15.2374C12.5178 14.9927 12.3512 14.6809 12.2836 14.3414C12.2161 14.0019 12.2508 13.6501 12.3832 13.3303C12.5157 13.0105 12.74 12.7372 13.0278 12.5449C13.3155 12.3526 13.6539 12.25 14 12.25C14.4641 12.25 14.9092 12.4344 15.2374 12.7626C15.5656 13.0908 15.75 13.5359 15.75 14ZM14 10.75C14.3461 10.75 14.6845 10.6474 14.9722 10.4551C15.26 10.2628 15.4843 9.98947 15.6168 9.6697C15.7492 9.34993 15.7839 8.99806 15.7164 8.65859C15.6489 8.31913 15.4822 8.00731 15.2374 7.76256C14.9927 7.51782 14.6809 7.35115 14.3414 7.28363C14.0019 7.2161 13.6501 7.25076 13.3303 7.38321C13.0105 7.51566 12.7372 7.73997 12.5449 8.02775C12.3526 8.31554 12.25 8.65388 12.25 9C12.25 9.46413 12.4344 9.90925 12.7626 10.2374C13.0908 10.5656 13.5359 10.75 14 10.75ZM14 17.25C13.6539 17.25 13.3155 17.3526 13.0278 17.5449C12.74 17.7372 12.5157 18.0105 12.3832 18.3303C12.2508 18.6501 12.2161 19.0019 12.2836 19.3414C12.3512 19.6809 12.5178 19.9927 12.7626 20.2374C13.0073 20.4822 13.3191 20.6489 13.6586 20.7164C13.9981 20.7839 14.3499 20.7492 14.6697 20.6168C14.9895 20.4843 15.2628 20.26 15.4551 19.9723C15.6474 19.6845 15.75 19.3461 15.75 19C15.75 18.5359 15.5656 18.0908 15.2374 17.7626C14.9092 17.4344 14.4641 17.25 14 17.25Z" fill="black"/></svg>
                                                                    </Dropdown.Toggle>

                                                                    <Dropdown.Menu align="end">
                                                                        <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.0019 10.8866C6.40857 10.8866 5.11523 9.59328 5.11523 7.99995C5.11523 6.40661 6.40857 5.11328 8.0019 5.11328C9.59523 5.11328 10.8886 6.40661 10.8886 7.99995C10.8886 9.59328 9.59523 10.8866 8.0019 10.8866ZM8.0019 6.11328C6.9619 6.11328 6.11523 6.95995 6.11523 7.99995C6.11523 9.03995 6.9619 9.88661 8.0019 9.88661C9.0419 9.88661 9.88857 9.03995 9.88857 7.99995C9.88857 6.95995 9.0419 6.11328 8.0019 6.11328Z" fill="#262626"/><path d="M7.99875 14.014C5.49208 14.014 3.12542 12.5473 1.49875 10.0006C0.792083 8.90064 0.792083 7.1073 1.49875 6.00064C3.13208 3.45397 5.49875 1.9873 7.99875 1.9873C10.4988 1.9873 12.8654 3.45397 14.4921 6.00064C15.1988 7.10064 15.1988 8.89397 14.4921 10.0006C12.8654 12.5473 10.4988 14.014 7.99875 14.014ZM7.99875 2.9873C5.84542 2.9873 3.78542 4.28064 2.34542 6.54064C1.84542 7.32064 1.84542 8.68064 2.34542 9.46064C3.78542 11.7206 5.84542 13.014 7.99875 13.014C10.1521 13.014 12.2121 11.7206 13.6521 9.46064C14.1521 8.68064 14.1521 7.32064 13.6521 6.54064C12.2121 4.28064 10.1521 2.9873 7.99875 2.9873Z" fill="#262626"/></svg>
                                                                            <span className="text">View Profile</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.36805 2.16358C3.32414 2.11408 3.27084 2.07379 3.21125 2.04505C3.15165 2.0163 3.08695 1.99967 3.02088 1.99611C2.95481 1.99256 2.88869 2.00215 2.82635 2.02434C2.76402 2.04653 2.70671 2.08086 2.65774 2.12536C2.60877 2.16986 2.56913 2.22364 2.5411 2.28357C2.51307 2.34351 2.49721 2.40841 2.49445 2.47452C2.49169 2.54063 2.50208 2.60662 2.52501 2.66869C2.54794 2.73075 2.58296 2.78765 2.62805 2.83608L4.59492 4.99983H1.99805C1.73283 4.99983 1.47848 5.10518 1.29094 5.29272C1.1034 5.48026 0.998047 5.73461 0.998047 5.99983V9.99983C0.998047 10.265 1.1034 10.5194 1.29094 10.7069C1.47848 10.8945 1.73283 10.9998 1.99805 10.9998H4.82617L9.19117 14.3942C9.26504 14.4516 9.35353 14.4872 9.44659 14.4968C9.53966 14.5064 9.63355 14.4897 9.71761 14.4487C9.80166 14.4076 9.87251 14.3437 9.92208 14.2644C9.97166 14.185 9.99798 14.0934 9.99805 13.9998V10.943L12.628 13.8361C12.672 13.8856 12.7253 13.9259 12.7848 13.9546C12.8444 13.9834 12.9091 14 12.9752 14.0035C13.0413 14.0071 13.1074 13.9975 13.1697 13.9753C13.2321 13.9531 13.2894 13.9188 13.3384 13.8743C13.3873 13.8298 13.427 13.776 13.455 13.7161C13.483 13.6561 13.4989 13.5912 13.5016 13.5251C13.5044 13.459 13.494 13.393 13.4711 13.331C13.4482 13.2689 13.4131 13.212 13.368 13.1636L3.36805 2.16358ZM1.99805 5.99983H4.49805V9.99983H1.99805V5.99983ZM8.99805 12.9773L5.49805 10.2555V5.99295L8.99805 9.84295V12.9773ZM11.623 8.9917C11.8642 8.71781 11.9972 8.36539 11.9972 8.00045C11.9972 7.63552 11.8642 7.2831 11.623 7.0092C11.5771 6.96037 11.5415 6.90281 11.5182 6.83992C11.495 6.77704 11.4846 6.71012 11.4878 6.64316C11.4909 6.57619 11.5075 6.51054 11.5365 6.45011C11.5655 6.38968 11.6064 6.3357 11.6567 6.29139C11.707 6.24708 11.7657 6.21333 11.8293 6.19217C11.893 6.171 11.9602 6.16284 12.027 6.16818C12.0938 6.17351 12.1589 6.19223 12.2184 6.22322C12.2778 6.25421 12.3304 6.29684 12.373 6.34858C12.7752 6.80512 12.9971 7.39266 12.9971 8.00108C12.9971 8.60949 12.7752 9.19703 12.373 9.65358C12.3296 9.70282 12.2769 9.74303 12.2179 9.77189C12.1589 9.80076 12.0948 9.81772 12.0292 9.82181C11.9637 9.8259 11.8979 9.81704 11.8358 9.79574C11.7737 9.77443 11.7164 9.7411 11.6671 9.69764C11.6179 9.65418 11.5777 9.60145 11.5488 9.54245C11.5199 9.48345 11.503 9.41935 11.4989 9.3538C11.4948 9.28824 11.5036 9.22253 11.5249 9.1604C11.5463 9.09827 11.5796 9.04095 11.623 8.9917ZM6.61305 4.2417C6.57269 4.18988 6.54294 4.13061 6.52549 4.06728C6.50805 4.00396 6.50325 3.93781 6.51138 3.87263C6.5195 3.80745 6.54039 3.74451 6.57285 3.68741C6.60531 3.6303 6.6487 3.58016 6.70055 3.53983L9.19117 1.60233C9.26525 1.54474 9.35403 1.50916 9.44737 1.49965C9.54072 1.49014 9.63485 1.50708 9.71902 1.54854C9.80318 1.59001 9.87399 1.65432 9.92333 1.73412C9.97267 1.81392 9.99856 1.906 9.99805 1.99983V6.6767C9.99805 6.80931 9.94537 6.93649 9.8516 7.03025C9.75783 7.12402 9.63066 7.1767 9.49805 7.1767C9.36544 7.1767 9.23826 7.12402 9.14449 7.03025C9.05072 6.93649 8.99805 6.80931 8.99805 6.6767V3.02233L7.3143 4.33483C7.20929 4.4158 7.07641 4.45174 6.9449 4.43474C6.8134 4.41774 6.69402 4.34921 6.61305 4.2442V4.2417ZM15.498 7.99983C15.4988 9.22995 15.0454 10.4171 14.2249 11.3336C14.1359 11.43 14.0125 11.4874 13.8814 11.4937C13.7503 11.4999 13.622 11.4543 13.5242 11.3668C13.4265 11.2792 13.367 11.1568 13.3587 11.0258C13.3504 10.8948 13.394 10.7659 13.4799 10.6667C14.1358 9.93335 14.4984 8.984 14.4984 8.00014C14.4984 7.01628 14.1358 6.06693 13.4799 5.33358C13.4349 5.28486 13.4 5.22768 13.3773 5.16536C13.3546 5.10303 13.3445 5.03682 13.3477 4.97056C13.3508 4.90431 13.3671 4.83934 13.3956 4.77944C13.4241 4.71954 13.4642 4.66591 13.5136 4.62167C13.5631 4.57743 13.6208 4.54347 13.6835 4.52176C13.7461 4.50005 13.8125 4.49102 13.8787 4.49522C13.9449 4.49941 14.0096 4.51673 14.069 4.54617C14.1285 4.57561 14.1815 4.61658 14.2249 4.6667C15.0456 5.58284 15.499 6.76984 15.498 7.99983Z" fill="#262626"/></svg>
                                                                            <span className="text">Mute Alerts</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.99805 6.40039V9.06758" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99814 13.0204H4.76551C2.91448 13.0204 2.141 11.6975 3.03717 10.0811L4.7015 7.08323L6.26981 4.26667C7.21933 2.55434 8.77696 2.55434 9.72648 4.26667L11.2948 7.08856L12.9591 10.0865C13.8553 11.7028 13.0765 13.0257 11.2308 13.0257H7.99814V13.0204Z" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99609 10.668H8.00089" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                            <span className="text">Report User</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-4" className="d-flex align-items-center gap-2 text-danger ">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.66602 3.31301L5.81268 2.43967C5.91935 1.80634 5.99935 1.33301 7.12602 1.33301H8.87268C9.99935 1.33301 10.086 1.83301 10.186 2.44634L10.3327 3.31301" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5669 6.09277L12.1336 12.8061C12.0603 13.8528 12.0003 14.6661 10.1403 14.6661H5.86026C4.00026 14.6661 3.94026 13.8528 3.86693 12.8061L3.43359 6.09277" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.88672 11H9.10672" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.33398 8.33301H9.66732" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                            <span className="text">Delete Chat</span>
                                                                        </Dropdown.Item>
                                                                    </Dropdown.Menu>
                                                                </Dropdown>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100 active-chat'>
                                                    <div className='d-flex'><div className='flex-shrink-0 avatar me-2 position-relative  fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic2} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Ana</div>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                    <div className="left-chat-date-box d-flex align-items-center gap-2">
                                                        <div className="date-box text-end">
                                                            <span className='chat-status'>Today</span>
                                                            <span className="chat-total">1</span>
                                                        </div>
                                                        <div className="drop-down-chat">
                                                            <Dropdown className="cust-dropdown-box  icons-chat-dropdown">
                                                                <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="28" rx="14" fill="#F8EBFC"/><path d="M15.75 14C15.75 14.3461 15.6474 14.6845 15.4551 14.9722C15.2628 15.26 14.9895 15.4843 14.6697 15.6168C14.3499 15.7492 13.9981 15.7839 13.6586 15.7164C13.3191 15.6489 13.0073 15.4822 12.7626 15.2374C12.5178 14.9927 12.3512 14.6809 12.2836 14.3414C12.2161 14.0019 12.2508 13.6501 12.3832 13.3303C12.5157 13.0105 12.74 12.7372 13.0278 12.5449C13.3155 12.3526 13.6539 12.25 14 12.25C14.4641 12.25 14.9092 12.4344 15.2374 12.7626C15.5656 13.0908 15.75 13.5359 15.75 14ZM14 10.75C14.3461 10.75 14.6845 10.6474 14.9722 10.4551C15.26 10.2628 15.4843 9.98947 15.6168 9.6697C15.7492 9.34993 15.7839 8.99806 15.7164 8.65859C15.6489 8.31913 15.4822 8.00731 15.2374 7.76256C14.9927 7.51782 14.6809 7.35115 14.3414 7.28363C14.0019 7.2161 13.6501 7.25076 13.3303 7.38321C13.0105 7.51566 12.7372 7.73997 12.5449 8.02775C12.3526 8.31554 12.25 8.65388 12.25 9C12.25 9.46413 12.4344 9.90925 12.7626 10.2374C13.0908 10.5656 13.5359 10.75 14 10.75ZM14 17.25C13.6539 17.25 13.3155 17.3526 13.0278 17.5449C12.74 17.7372 12.5157 18.0105 12.3832 18.3303C12.2508 18.6501 12.2161 19.0019 12.2836 19.3414C12.3512 19.6809 12.5178 19.9927 12.7626 20.2374C13.0073 20.4822 13.3191 20.6489 13.6586 20.7164C13.9981 20.7839 14.3499 20.7492 14.6697 20.6168C14.9895 20.4843 15.2628 20.26 15.4551 19.9723C15.6474 19.6845 15.75 19.3461 15.75 19C15.75 18.5359 15.5656 18.0908 15.2374 17.7626C14.9092 17.4344 14.4641 17.25 14 17.25Z" fill="black"/></svg>
                                                                </Dropdown.Toggle>

                                                                <Dropdown.Menu align="end">
                                                                    <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.0019 10.8866C6.40857 10.8866 5.11523 9.59328 5.11523 7.99995C5.11523 6.40661 6.40857 5.11328 8.0019 5.11328C9.59523 5.11328 10.8886 6.40661 10.8886 7.99995C10.8886 9.59328 9.59523 10.8866 8.0019 10.8866ZM8.0019 6.11328C6.9619 6.11328 6.11523 6.95995 6.11523 7.99995C6.11523 9.03995 6.9619 9.88661 8.0019 9.88661C9.0419 9.88661 9.88857 9.03995 9.88857 7.99995C9.88857 6.95995 9.0419 6.11328 8.0019 6.11328Z" fill="#262626"/><path d="M7.99875 14.014C5.49208 14.014 3.12542 12.5473 1.49875 10.0006C0.792083 8.90064 0.792083 7.1073 1.49875 6.00064C3.13208 3.45397 5.49875 1.9873 7.99875 1.9873C10.4988 1.9873 12.8654 3.45397 14.4921 6.00064C15.1988 7.10064 15.1988 8.89397 14.4921 10.0006C12.8654 12.5473 10.4988 14.014 7.99875 14.014ZM7.99875 2.9873C5.84542 2.9873 3.78542 4.28064 2.34542 6.54064C1.84542 7.32064 1.84542 8.68064 2.34542 9.46064C3.78542 11.7206 5.84542 13.014 7.99875 13.014C10.1521 13.014 12.2121 11.7206 13.6521 9.46064C14.1521 8.68064 14.1521 7.32064 13.6521 6.54064C12.2121 4.28064 10.1521 2.9873 7.99875 2.9873Z" fill="#262626"/></svg>
                                                                        <span className="text">View Profile</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.36805 2.16358C3.32414 2.11408 3.27084 2.07379 3.21125 2.04505C3.15165 2.0163 3.08695 1.99967 3.02088 1.99611C2.95481 1.99256 2.88869 2.00215 2.82635 2.02434C2.76402 2.04653 2.70671 2.08086 2.65774 2.12536C2.60877 2.16986 2.56913 2.22364 2.5411 2.28357C2.51307 2.34351 2.49721 2.40841 2.49445 2.47452C2.49169 2.54063 2.50208 2.60662 2.52501 2.66869C2.54794 2.73075 2.58296 2.78765 2.62805 2.83608L4.59492 4.99983H1.99805C1.73283 4.99983 1.47848 5.10518 1.29094 5.29272C1.1034 5.48026 0.998047 5.73461 0.998047 5.99983V9.99983C0.998047 10.265 1.1034 10.5194 1.29094 10.7069C1.47848 10.8945 1.73283 10.9998 1.99805 10.9998H4.82617L9.19117 14.3942C9.26504 14.4516 9.35353 14.4872 9.44659 14.4968C9.53966 14.5064 9.63355 14.4897 9.71761 14.4487C9.80166 14.4076 9.87251 14.3437 9.92208 14.2644C9.97166 14.185 9.99798 14.0934 9.99805 13.9998V10.943L12.628 13.8361C12.672 13.8856 12.7253 13.9259 12.7848 13.9546C12.8444 13.9834 12.9091 14 12.9752 14.0035C13.0413 14.0071 13.1074 13.9975 13.1697 13.9753C13.2321 13.9531 13.2894 13.9188 13.3384 13.8743C13.3873 13.8298 13.427 13.776 13.455 13.7161C13.483 13.6561 13.4989 13.5912 13.5016 13.5251C13.5044 13.459 13.494 13.393 13.4711 13.331C13.4482 13.2689 13.4131 13.212 13.368 13.1636L3.36805 2.16358ZM1.99805 5.99983H4.49805V9.99983H1.99805V5.99983ZM8.99805 12.9773L5.49805 10.2555V5.99295L8.99805 9.84295V12.9773ZM11.623 8.9917C11.8642 8.71781 11.9972 8.36539 11.9972 8.00045C11.9972 7.63552 11.8642 7.2831 11.623 7.0092C11.5771 6.96037 11.5415 6.90281 11.5182 6.83992C11.495 6.77704 11.4846 6.71012 11.4878 6.64316C11.4909 6.57619 11.5075 6.51054 11.5365 6.45011C11.5655 6.38968 11.6064 6.3357 11.6567 6.29139C11.707 6.24708 11.7657 6.21333 11.8293 6.19217C11.893 6.171 11.9602 6.16284 12.027 6.16818C12.0938 6.17351 12.1589 6.19223 12.2184 6.22322C12.2778 6.25421 12.3304 6.29684 12.373 6.34858C12.7752 6.80512 12.9971 7.39266 12.9971 8.00108C12.9971 8.60949 12.7752 9.19703 12.373 9.65358C12.3296 9.70282 12.2769 9.74303 12.2179 9.77189C12.1589 9.80076 12.0948 9.81772 12.0292 9.82181C11.9637 9.8259 11.8979 9.81704 11.8358 9.79574C11.7737 9.77443 11.7164 9.7411 11.6671 9.69764C11.6179 9.65418 11.5777 9.60145 11.5488 9.54245C11.5199 9.48345 11.503 9.41935 11.4989 9.3538C11.4948 9.28824 11.5036 9.22253 11.5249 9.1604C11.5463 9.09827 11.5796 9.04095 11.623 8.9917ZM6.61305 4.2417C6.57269 4.18988 6.54294 4.13061 6.52549 4.06728C6.50805 4.00396 6.50325 3.93781 6.51138 3.87263C6.5195 3.80745 6.54039 3.74451 6.57285 3.68741C6.60531 3.6303 6.6487 3.58016 6.70055 3.53983L9.19117 1.60233C9.26525 1.54474 9.35403 1.50916 9.44737 1.49965C9.54072 1.49014 9.63485 1.50708 9.71902 1.54854C9.80318 1.59001 9.87399 1.65432 9.92333 1.73412C9.97267 1.81392 9.99856 1.906 9.99805 1.99983V6.6767C9.99805 6.80931 9.94537 6.93649 9.8516 7.03025C9.75783 7.12402 9.63066 7.1767 9.49805 7.1767C9.36544 7.1767 9.23826 7.12402 9.14449 7.03025C9.05072 6.93649 8.99805 6.80931 8.99805 6.6767V3.02233L7.3143 4.33483C7.20929 4.4158 7.07641 4.45174 6.9449 4.43474C6.8134 4.41774 6.69402 4.34921 6.61305 4.2442V4.2417ZM15.498 7.99983C15.4988 9.22995 15.0454 10.4171 14.2249 11.3336C14.1359 11.43 14.0125 11.4874 13.8814 11.4937C13.7503 11.4999 13.622 11.4543 13.5242 11.3668C13.4265 11.2792 13.367 11.1568 13.3587 11.0258C13.3504 10.8948 13.394 10.7659 13.4799 10.6667C14.1358 9.93335 14.4984 8.984 14.4984 8.00014C14.4984 7.01628 14.1358 6.06693 13.4799 5.33358C13.4349 5.28486 13.4 5.22768 13.3773 5.16536C13.3546 5.10303 13.3445 5.03682 13.3477 4.97056C13.3508 4.90431 13.3671 4.83934 13.3956 4.77944C13.4241 4.71954 13.4642 4.66591 13.5136 4.62167C13.5631 4.57743 13.6208 4.54347 13.6835 4.52176C13.7461 4.50005 13.8125 4.49102 13.8787 4.49522C13.9449 4.49941 14.0096 4.51673 14.069 4.54617C14.1285 4.57561 14.1815 4.61658 14.2249 4.6667C15.0456 5.58284 15.499 6.76984 15.498 7.99983Z" fill="#262626"/></svg>
                                                                        <span className="text">Mute Alerts</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.99805 6.40039V9.06758" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99814 13.0204H4.76551C2.91448 13.0204 2.141 11.6975 3.03717 10.0811L4.7015 7.08323L6.26981 4.26667C7.21933 2.55434 8.77696 2.55434 9.72648 4.26667L11.2948 7.08856L12.9591 10.0865C13.8553 11.7028 13.0765 13.0257 11.2308 13.0257H7.99814V13.0204Z" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99609 10.668H8.00089" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                        <span className="text">Report User</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-4" className="d-flex align-items-center gap-2 text-danger ">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.66602 3.31301L5.81268 2.43967C5.91935 1.80634 5.99935 1.33301 7.12602 1.33301H8.87268C9.99935 1.33301 10.086 1.83301 10.186 2.44634L10.3327 3.31301" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5669 6.09277L12.1336 12.8061C12.0603 13.8528 12.0003 14.6661 10.1403 14.6661H5.86026C4.00026 14.6661 3.94026 13.8528 3.86693 12.8061L3.43359 6.09277" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.88672 11H9.10672" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.33398 8.33301H9.66732" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                        <span className="text">Delete Chat</span>
                                                                    </Dropdown.Item>
                                                                </Dropdown.Menu>
                                                            </Dropdown>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                         </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative big-img fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Tab>

                        <Tab eventKey="Selling" title={renderTitle('Selling')}>
                            <div className="tabs-inner">
                                <div className="inner-tabs-box">
                                    <ul className='flex-column nav-chat-menu scrollbar-scroll'>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative  fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1 d-flex gap-2 justify-content-between'>
                                                        <div className="txet-left-box w-100"  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                            <div className="user-chat-name">Jenni</div>
                                                            <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                        </div>
                                                        <div className="left-chat-date-box d-flex align-items-center gap-2">
                                                            <div className="date-box text-end">
                                                                <span className='chat-status'>Yesterday</span>
                                                                <span className="chat-total">2</span>
                                                            </div>
                                                            <div className="drop-down-chat">
                                                                <Dropdown className="cust-dropdown-box  icons-chat-dropdown">
                                                                    <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="28" rx="14" fill="#F8EBFC"/><path d="M15.75 14C15.75 14.3461 15.6474 14.6845 15.4551 14.9722C15.2628 15.26 14.9895 15.4843 14.6697 15.6168C14.3499 15.7492 13.9981 15.7839 13.6586 15.7164C13.3191 15.6489 13.0073 15.4822 12.7626 15.2374C12.5178 14.9927 12.3512 14.6809 12.2836 14.3414C12.2161 14.0019 12.2508 13.6501 12.3832 13.3303C12.5157 13.0105 12.74 12.7372 13.0278 12.5449C13.3155 12.3526 13.6539 12.25 14 12.25C14.4641 12.25 14.9092 12.4344 15.2374 12.7626C15.5656 13.0908 15.75 13.5359 15.75 14ZM14 10.75C14.3461 10.75 14.6845 10.6474 14.9722 10.4551C15.26 10.2628 15.4843 9.98947 15.6168 9.6697C15.7492 9.34993 15.7839 8.99806 15.7164 8.65859C15.6489 8.31913 15.4822 8.00731 15.2374 7.76256C14.9927 7.51782 14.6809 7.35115 14.3414 7.28363C14.0019 7.2161 13.6501 7.25076 13.3303 7.38321C13.0105 7.51566 12.7372 7.73997 12.5449 8.02775C12.3526 8.31554 12.25 8.65388 12.25 9C12.25 9.46413 12.4344 9.90925 12.7626 10.2374C13.0908 10.5656 13.5359 10.75 14 10.75ZM14 17.25C13.6539 17.25 13.3155 17.3526 13.0278 17.5449C12.74 17.7372 12.5157 18.0105 12.3832 18.3303C12.2508 18.6501 12.2161 19.0019 12.2836 19.3414C12.3512 19.6809 12.5178 19.9927 12.7626 20.2374C13.0073 20.4822 13.3191 20.6489 13.6586 20.7164C13.9981 20.7839 14.3499 20.7492 14.6697 20.6168C14.9895 20.4843 15.2628 20.26 15.4551 19.9723C15.6474 19.6845 15.75 19.3461 15.75 19C15.75 18.5359 15.5656 18.0908 15.2374 17.7626C14.9092 17.4344 14.4641 17.25 14 17.25Z" fill="black"/></svg>
                                                                    </Dropdown.Toggle>

                                                                    <Dropdown.Menu align="end">
                                                                        <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.0019 10.8866C6.40857 10.8866 5.11523 9.59328 5.11523 7.99995C5.11523 6.40661 6.40857 5.11328 8.0019 5.11328C9.59523 5.11328 10.8886 6.40661 10.8886 7.99995C10.8886 9.59328 9.59523 10.8866 8.0019 10.8866ZM8.0019 6.11328C6.9619 6.11328 6.11523 6.95995 6.11523 7.99995C6.11523 9.03995 6.9619 9.88661 8.0019 9.88661C9.0419 9.88661 9.88857 9.03995 9.88857 7.99995C9.88857 6.95995 9.0419 6.11328 8.0019 6.11328Z" fill="#262626"/><path d="M7.99875 14.014C5.49208 14.014 3.12542 12.5473 1.49875 10.0006C0.792083 8.90064 0.792083 7.1073 1.49875 6.00064C3.13208 3.45397 5.49875 1.9873 7.99875 1.9873C10.4988 1.9873 12.8654 3.45397 14.4921 6.00064C15.1988 7.10064 15.1988 8.89397 14.4921 10.0006C12.8654 12.5473 10.4988 14.014 7.99875 14.014ZM7.99875 2.9873C5.84542 2.9873 3.78542 4.28064 2.34542 6.54064C1.84542 7.32064 1.84542 8.68064 2.34542 9.46064C3.78542 11.7206 5.84542 13.014 7.99875 13.014C10.1521 13.014 12.2121 11.7206 13.6521 9.46064C14.1521 8.68064 14.1521 7.32064 13.6521 6.54064C12.2121 4.28064 10.1521 2.9873 7.99875 2.9873Z" fill="#262626"/></svg>
                                                                            <span className="text">View Profile</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.36805 2.16358C3.32414 2.11408 3.27084 2.07379 3.21125 2.04505C3.15165 2.0163 3.08695 1.99967 3.02088 1.99611C2.95481 1.99256 2.88869 2.00215 2.82635 2.02434C2.76402 2.04653 2.70671 2.08086 2.65774 2.12536C2.60877 2.16986 2.56913 2.22364 2.5411 2.28357C2.51307 2.34351 2.49721 2.40841 2.49445 2.47452C2.49169 2.54063 2.50208 2.60662 2.52501 2.66869C2.54794 2.73075 2.58296 2.78765 2.62805 2.83608L4.59492 4.99983H1.99805C1.73283 4.99983 1.47848 5.10518 1.29094 5.29272C1.1034 5.48026 0.998047 5.73461 0.998047 5.99983V9.99983C0.998047 10.265 1.1034 10.5194 1.29094 10.7069C1.47848 10.8945 1.73283 10.9998 1.99805 10.9998H4.82617L9.19117 14.3942C9.26504 14.4516 9.35353 14.4872 9.44659 14.4968C9.53966 14.5064 9.63355 14.4897 9.71761 14.4487C9.80166 14.4076 9.87251 14.3437 9.92208 14.2644C9.97166 14.185 9.99798 14.0934 9.99805 13.9998V10.943L12.628 13.8361C12.672 13.8856 12.7253 13.9259 12.7848 13.9546C12.8444 13.9834 12.9091 14 12.9752 14.0035C13.0413 14.0071 13.1074 13.9975 13.1697 13.9753C13.2321 13.9531 13.2894 13.9188 13.3384 13.8743C13.3873 13.8298 13.427 13.776 13.455 13.7161C13.483 13.6561 13.4989 13.5912 13.5016 13.5251C13.5044 13.459 13.494 13.393 13.4711 13.331C13.4482 13.2689 13.4131 13.212 13.368 13.1636L3.36805 2.16358ZM1.99805 5.99983H4.49805V9.99983H1.99805V5.99983ZM8.99805 12.9773L5.49805 10.2555V5.99295L8.99805 9.84295V12.9773ZM11.623 8.9917C11.8642 8.71781 11.9972 8.36539 11.9972 8.00045C11.9972 7.63552 11.8642 7.2831 11.623 7.0092C11.5771 6.96037 11.5415 6.90281 11.5182 6.83992C11.495 6.77704 11.4846 6.71012 11.4878 6.64316C11.4909 6.57619 11.5075 6.51054 11.5365 6.45011C11.5655 6.38968 11.6064 6.3357 11.6567 6.29139C11.707 6.24708 11.7657 6.21333 11.8293 6.19217C11.893 6.171 11.9602 6.16284 12.027 6.16818C12.0938 6.17351 12.1589 6.19223 12.2184 6.22322C12.2778 6.25421 12.3304 6.29684 12.373 6.34858C12.7752 6.80512 12.9971 7.39266 12.9971 8.00108C12.9971 8.60949 12.7752 9.19703 12.373 9.65358C12.3296 9.70282 12.2769 9.74303 12.2179 9.77189C12.1589 9.80076 12.0948 9.81772 12.0292 9.82181C11.9637 9.8259 11.8979 9.81704 11.8358 9.79574C11.7737 9.77443 11.7164 9.7411 11.6671 9.69764C11.6179 9.65418 11.5777 9.60145 11.5488 9.54245C11.5199 9.48345 11.503 9.41935 11.4989 9.3538C11.4948 9.28824 11.5036 9.22253 11.5249 9.1604C11.5463 9.09827 11.5796 9.04095 11.623 8.9917ZM6.61305 4.2417C6.57269 4.18988 6.54294 4.13061 6.52549 4.06728C6.50805 4.00396 6.50325 3.93781 6.51138 3.87263C6.5195 3.80745 6.54039 3.74451 6.57285 3.68741C6.60531 3.6303 6.6487 3.58016 6.70055 3.53983L9.19117 1.60233C9.26525 1.54474 9.35403 1.50916 9.44737 1.49965C9.54072 1.49014 9.63485 1.50708 9.71902 1.54854C9.80318 1.59001 9.87399 1.65432 9.92333 1.73412C9.97267 1.81392 9.99856 1.906 9.99805 1.99983V6.6767C9.99805 6.80931 9.94537 6.93649 9.8516 7.03025C9.75783 7.12402 9.63066 7.1767 9.49805 7.1767C9.36544 7.1767 9.23826 7.12402 9.14449 7.03025C9.05072 6.93649 8.99805 6.80931 8.99805 6.6767V3.02233L7.3143 4.33483C7.20929 4.4158 7.07641 4.45174 6.9449 4.43474C6.8134 4.41774 6.69402 4.34921 6.61305 4.2442V4.2417ZM15.498 7.99983C15.4988 9.22995 15.0454 10.4171 14.2249 11.3336C14.1359 11.43 14.0125 11.4874 13.8814 11.4937C13.7503 11.4999 13.622 11.4543 13.5242 11.3668C13.4265 11.2792 13.367 11.1568 13.3587 11.0258C13.3504 10.8948 13.394 10.7659 13.4799 10.6667C14.1358 9.93335 14.4984 8.984 14.4984 8.00014C14.4984 7.01628 14.1358 6.06693 13.4799 5.33358C13.4349 5.28486 13.4 5.22768 13.3773 5.16536C13.3546 5.10303 13.3445 5.03682 13.3477 4.97056C13.3508 4.90431 13.3671 4.83934 13.3956 4.77944C13.4241 4.71954 13.4642 4.66591 13.5136 4.62167C13.5631 4.57743 13.6208 4.54347 13.6835 4.52176C13.7461 4.50005 13.8125 4.49102 13.8787 4.49522C13.9449 4.49941 14.0096 4.51673 14.069 4.54617C14.1285 4.57561 14.1815 4.61658 14.2249 4.6667C15.0456 5.58284 15.499 6.76984 15.498 7.99983Z" fill="#262626"/></svg>
                                                                            <span className="text">Mute Alerts</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.99805 6.40039V9.06758" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99814 13.0204H4.76551C2.91448 13.0204 2.141 11.6975 3.03717 10.0811L4.7015 7.08323L6.26981 4.26667C7.21933 2.55434 8.77696 2.55434 9.72648 4.26667L11.2948 7.08856L12.9591 10.0865C13.8553 11.7028 13.0765 13.0257 11.2308 13.0257H7.99814V13.0204Z" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99609 10.668H8.00089" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                            <span className="text">Report User</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-4" className="d-flex align-items-center gap-2 text-danger ">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.66602 3.31301L5.81268 2.43967C5.91935 1.80634 5.99935 1.33301 7.12602 1.33301H8.87268C9.99935 1.33301 10.086 1.83301 10.186 2.44634L10.3327 3.31301" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5669 6.09277L12.1336 12.8061C12.0603 13.8528 12.0003 14.6661 10.1403 14.6661H5.86026C4.00026 14.6661 3.94026 13.8528 3.86693 12.8061L3.43359 6.09277" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.88672 11H9.10672" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.33398 8.33301H9.66732" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                            <span className="text">Delete Chat</span>
                                                                        </Dropdown.Item>
                                                                    </Dropdown.Menu>
                                                                </Dropdown>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100 active-chat'>
                                                    <div className='d-flex'><div className='flex-shrink-0 avatar me-2 position-relative  fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic2} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Ana</div>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                    <div className="left-chat-date-box d-flex align-items-center gap-2">
                                                        <div className="date-box text-end">
                                                            <span className='chat-status'>Today</span>
                                                            <span className="chat-total">1</span>
                                                        </div>
                                                        <div className="drop-down-chat">
                                                            <Dropdown className="cust-dropdown-box  icons-chat-dropdown">
                                                                <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="28" rx="14" fill="#F8EBFC"/><path d="M15.75 14C15.75 14.3461 15.6474 14.6845 15.4551 14.9722C15.2628 15.26 14.9895 15.4843 14.6697 15.6168C14.3499 15.7492 13.9981 15.7839 13.6586 15.7164C13.3191 15.6489 13.0073 15.4822 12.7626 15.2374C12.5178 14.9927 12.3512 14.6809 12.2836 14.3414C12.2161 14.0019 12.2508 13.6501 12.3832 13.3303C12.5157 13.0105 12.74 12.7372 13.0278 12.5449C13.3155 12.3526 13.6539 12.25 14 12.25C14.4641 12.25 14.9092 12.4344 15.2374 12.7626C15.5656 13.0908 15.75 13.5359 15.75 14ZM14 10.75C14.3461 10.75 14.6845 10.6474 14.9722 10.4551C15.26 10.2628 15.4843 9.98947 15.6168 9.6697C15.7492 9.34993 15.7839 8.99806 15.7164 8.65859C15.6489 8.31913 15.4822 8.00731 15.2374 7.76256C14.9927 7.51782 14.6809 7.35115 14.3414 7.28363C14.0019 7.2161 13.6501 7.25076 13.3303 7.38321C13.0105 7.51566 12.7372 7.73997 12.5449 8.02775C12.3526 8.31554 12.25 8.65388 12.25 9C12.25 9.46413 12.4344 9.90925 12.7626 10.2374C13.0908 10.5656 13.5359 10.75 14 10.75ZM14 17.25C13.6539 17.25 13.3155 17.3526 13.0278 17.5449C12.74 17.7372 12.5157 18.0105 12.3832 18.3303C12.2508 18.6501 12.2161 19.0019 12.2836 19.3414C12.3512 19.6809 12.5178 19.9927 12.7626 20.2374C13.0073 20.4822 13.3191 20.6489 13.6586 20.7164C13.9981 20.7839 14.3499 20.7492 14.6697 20.6168C14.9895 20.4843 15.2628 20.26 15.4551 19.9723C15.6474 19.6845 15.75 19.3461 15.75 19C15.75 18.5359 15.5656 18.0908 15.2374 17.7626C14.9092 17.4344 14.4641 17.25 14 17.25Z" fill="black"/></svg>
                                                                </Dropdown.Toggle>

                                                                <Dropdown.Menu align="end">
                                                                    <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.0019 10.8866C6.40857 10.8866 5.11523 9.59328 5.11523 7.99995C5.11523 6.40661 6.40857 5.11328 8.0019 5.11328C9.59523 5.11328 10.8886 6.40661 10.8886 7.99995C10.8886 9.59328 9.59523 10.8866 8.0019 10.8866ZM8.0019 6.11328C6.9619 6.11328 6.11523 6.95995 6.11523 7.99995C6.11523 9.03995 6.9619 9.88661 8.0019 9.88661C9.0419 9.88661 9.88857 9.03995 9.88857 7.99995C9.88857 6.95995 9.0419 6.11328 8.0019 6.11328Z" fill="#262626"/><path d="M7.99875 14.014C5.49208 14.014 3.12542 12.5473 1.49875 10.0006C0.792083 8.90064 0.792083 7.1073 1.49875 6.00064C3.13208 3.45397 5.49875 1.9873 7.99875 1.9873C10.4988 1.9873 12.8654 3.45397 14.4921 6.00064C15.1988 7.10064 15.1988 8.89397 14.4921 10.0006C12.8654 12.5473 10.4988 14.014 7.99875 14.014ZM7.99875 2.9873C5.84542 2.9873 3.78542 4.28064 2.34542 6.54064C1.84542 7.32064 1.84542 8.68064 2.34542 9.46064C3.78542 11.7206 5.84542 13.014 7.99875 13.014C10.1521 13.014 12.2121 11.7206 13.6521 9.46064C14.1521 8.68064 14.1521 7.32064 13.6521 6.54064C12.2121 4.28064 10.1521 2.9873 7.99875 2.9873Z" fill="#262626"/></svg>
                                                                        <span className="text">View Profile</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.36805 2.16358C3.32414 2.11408 3.27084 2.07379 3.21125 2.04505C3.15165 2.0163 3.08695 1.99967 3.02088 1.99611C2.95481 1.99256 2.88869 2.00215 2.82635 2.02434C2.76402 2.04653 2.70671 2.08086 2.65774 2.12536C2.60877 2.16986 2.56913 2.22364 2.5411 2.28357C2.51307 2.34351 2.49721 2.40841 2.49445 2.47452C2.49169 2.54063 2.50208 2.60662 2.52501 2.66869C2.54794 2.73075 2.58296 2.78765 2.62805 2.83608L4.59492 4.99983H1.99805C1.73283 4.99983 1.47848 5.10518 1.29094 5.29272C1.1034 5.48026 0.998047 5.73461 0.998047 5.99983V9.99983C0.998047 10.265 1.1034 10.5194 1.29094 10.7069C1.47848 10.8945 1.73283 10.9998 1.99805 10.9998H4.82617L9.19117 14.3942C9.26504 14.4516 9.35353 14.4872 9.44659 14.4968C9.53966 14.5064 9.63355 14.4897 9.71761 14.4487C9.80166 14.4076 9.87251 14.3437 9.92208 14.2644C9.97166 14.185 9.99798 14.0934 9.99805 13.9998V10.943L12.628 13.8361C12.672 13.8856 12.7253 13.9259 12.7848 13.9546C12.8444 13.9834 12.9091 14 12.9752 14.0035C13.0413 14.0071 13.1074 13.9975 13.1697 13.9753C13.2321 13.9531 13.2894 13.9188 13.3384 13.8743C13.3873 13.8298 13.427 13.776 13.455 13.7161C13.483 13.6561 13.4989 13.5912 13.5016 13.5251C13.5044 13.459 13.494 13.393 13.4711 13.331C13.4482 13.2689 13.4131 13.212 13.368 13.1636L3.36805 2.16358ZM1.99805 5.99983H4.49805V9.99983H1.99805V5.99983ZM8.99805 12.9773L5.49805 10.2555V5.99295L8.99805 9.84295V12.9773ZM11.623 8.9917C11.8642 8.71781 11.9972 8.36539 11.9972 8.00045C11.9972 7.63552 11.8642 7.2831 11.623 7.0092C11.5771 6.96037 11.5415 6.90281 11.5182 6.83992C11.495 6.77704 11.4846 6.71012 11.4878 6.64316C11.4909 6.57619 11.5075 6.51054 11.5365 6.45011C11.5655 6.38968 11.6064 6.3357 11.6567 6.29139C11.707 6.24708 11.7657 6.21333 11.8293 6.19217C11.893 6.171 11.9602 6.16284 12.027 6.16818C12.0938 6.17351 12.1589 6.19223 12.2184 6.22322C12.2778 6.25421 12.3304 6.29684 12.373 6.34858C12.7752 6.80512 12.9971 7.39266 12.9971 8.00108C12.9971 8.60949 12.7752 9.19703 12.373 9.65358C12.3296 9.70282 12.2769 9.74303 12.2179 9.77189C12.1589 9.80076 12.0948 9.81772 12.0292 9.82181C11.9637 9.8259 11.8979 9.81704 11.8358 9.79574C11.7737 9.77443 11.7164 9.7411 11.6671 9.69764C11.6179 9.65418 11.5777 9.60145 11.5488 9.54245C11.5199 9.48345 11.503 9.41935 11.4989 9.3538C11.4948 9.28824 11.5036 9.22253 11.5249 9.1604C11.5463 9.09827 11.5796 9.04095 11.623 8.9917ZM6.61305 4.2417C6.57269 4.18988 6.54294 4.13061 6.52549 4.06728C6.50805 4.00396 6.50325 3.93781 6.51138 3.87263C6.5195 3.80745 6.54039 3.74451 6.57285 3.68741C6.60531 3.6303 6.6487 3.58016 6.70055 3.53983L9.19117 1.60233C9.26525 1.54474 9.35403 1.50916 9.44737 1.49965C9.54072 1.49014 9.63485 1.50708 9.71902 1.54854C9.80318 1.59001 9.87399 1.65432 9.92333 1.73412C9.97267 1.81392 9.99856 1.906 9.99805 1.99983V6.6767C9.99805 6.80931 9.94537 6.93649 9.8516 7.03025C9.75783 7.12402 9.63066 7.1767 9.49805 7.1767C9.36544 7.1767 9.23826 7.12402 9.14449 7.03025C9.05072 6.93649 8.99805 6.80931 8.99805 6.6767V3.02233L7.3143 4.33483C7.20929 4.4158 7.07641 4.45174 6.9449 4.43474C6.8134 4.41774 6.69402 4.34921 6.61305 4.2442V4.2417ZM15.498 7.99983C15.4988 9.22995 15.0454 10.4171 14.2249 11.3336C14.1359 11.43 14.0125 11.4874 13.8814 11.4937C13.7503 11.4999 13.622 11.4543 13.5242 11.3668C13.4265 11.2792 13.367 11.1568 13.3587 11.0258C13.3504 10.8948 13.394 10.7659 13.4799 10.6667C14.1358 9.93335 14.4984 8.984 14.4984 8.00014C14.4984 7.01628 14.1358 6.06693 13.4799 5.33358C13.4349 5.28486 13.4 5.22768 13.3773 5.16536C13.3546 5.10303 13.3445 5.03682 13.3477 4.97056C13.3508 4.90431 13.3671 4.83934 13.3956 4.77944C13.4241 4.71954 13.4642 4.66591 13.5136 4.62167C13.5631 4.57743 13.6208 4.54347 13.6835 4.52176C13.7461 4.50005 13.8125 4.49102 13.8787 4.49522C13.9449 4.49941 14.0096 4.51673 14.069 4.54617C14.1285 4.57561 14.1815 4.61658 14.2249 4.6667C15.0456 5.58284 15.499 6.76984 15.498 7.99983Z" fill="#262626"/></svg>
                                                                        <span className="text">Mute Alerts</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.99805 6.40039V9.06758" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99814 13.0204H4.76551C2.91448 13.0204 2.141 11.6975 3.03717 10.0811L4.7015 7.08323L6.26981 4.26667C7.21933 2.55434 8.77696 2.55434 9.72648 4.26667L11.2948 7.08856L12.9591 10.0865C13.8553 11.7028 13.0765 13.0257 11.2308 13.0257H7.99814V13.0204Z" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99609 10.668H8.00089" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                        <span className="text">Report User</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-4" className="d-flex align-items-center gap-2 text-danger ">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.66602 3.31301L5.81268 2.43967C5.91935 1.80634 5.99935 1.33301 7.12602 1.33301H8.87268C9.99935 1.33301 10.086 1.83301 10.186 2.44634L10.3327 3.31301" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5669 6.09277L12.1336 12.8061C12.0603 13.8528 12.0003 14.6661 10.1403 14.6661H5.86026C4.00026 14.6661 3.94026 13.8528 3.86693 12.8061L3.43359 6.09277" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.88672 11H9.10672" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.33398 8.33301H9.66732" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                        <span className="text">Delete Chat</span>
                                                                    </Dropdown.Item>
                                                                </Dropdown.Menu>
                                                            </Dropdown>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                         </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative big-img fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Tab>

                        <Tab eventKey="Renting" title={renderTitle('Renting')}>
                            <div className="tabs-inner">
                                <div className="inner-tabs-box">
                                    <ul className='flex-column nav-chat-menu scrollbar-scroll'>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative  fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1 d-flex gap-2 justify-content-between'>
                                                        <div className="txet-left-box w-100"  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                            <div className="user-chat-name">Jenni</div>
                                                            <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                        </div>
                                                        <div className="left-chat-date-box d-flex align-items-center gap-2">
                                                            <div className="date-box text-end">
                                                                <span className='chat-status'>Yesterday</span>
                                                                <span className="chat-total">2</span>
                                                            </div>
                                                            <div className="drop-down-chat">
                                                                <Dropdown className="cust-dropdown-box  icons-chat-dropdown">
                                                                    <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="28" rx="14" fill="#F8EBFC"/><path d="M15.75 14C15.75 14.3461 15.6474 14.6845 15.4551 14.9722C15.2628 15.26 14.9895 15.4843 14.6697 15.6168C14.3499 15.7492 13.9981 15.7839 13.6586 15.7164C13.3191 15.6489 13.0073 15.4822 12.7626 15.2374C12.5178 14.9927 12.3512 14.6809 12.2836 14.3414C12.2161 14.0019 12.2508 13.6501 12.3832 13.3303C12.5157 13.0105 12.74 12.7372 13.0278 12.5449C13.3155 12.3526 13.6539 12.25 14 12.25C14.4641 12.25 14.9092 12.4344 15.2374 12.7626C15.5656 13.0908 15.75 13.5359 15.75 14ZM14 10.75C14.3461 10.75 14.6845 10.6474 14.9722 10.4551C15.26 10.2628 15.4843 9.98947 15.6168 9.6697C15.7492 9.34993 15.7839 8.99806 15.7164 8.65859C15.6489 8.31913 15.4822 8.00731 15.2374 7.76256C14.9927 7.51782 14.6809 7.35115 14.3414 7.28363C14.0019 7.2161 13.6501 7.25076 13.3303 7.38321C13.0105 7.51566 12.7372 7.73997 12.5449 8.02775C12.3526 8.31554 12.25 8.65388 12.25 9C12.25 9.46413 12.4344 9.90925 12.7626 10.2374C13.0908 10.5656 13.5359 10.75 14 10.75ZM14 17.25C13.6539 17.25 13.3155 17.3526 13.0278 17.5449C12.74 17.7372 12.5157 18.0105 12.3832 18.3303C12.2508 18.6501 12.2161 19.0019 12.2836 19.3414C12.3512 19.6809 12.5178 19.9927 12.7626 20.2374C13.0073 20.4822 13.3191 20.6489 13.6586 20.7164C13.9981 20.7839 14.3499 20.7492 14.6697 20.6168C14.9895 20.4843 15.2628 20.26 15.4551 19.9723C15.6474 19.6845 15.75 19.3461 15.75 19C15.75 18.5359 15.5656 18.0908 15.2374 17.7626C14.9092 17.4344 14.4641 17.25 14 17.25Z" fill="black"/></svg>
                                                                    </Dropdown.Toggle>

                                                                    <Dropdown.Menu align="end">
                                                                        <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.0019 10.8866C6.40857 10.8866 5.11523 9.59328 5.11523 7.99995C5.11523 6.40661 6.40857 5.11328 8.0019 5.11328C9.59523 5.11328 10.8886 6.40661 10.8886 7.99995C10.8886 9.59328 9.59523 10.8866 8.0019 10.8866ZM8.0019 6.11328C6.9619 6.11328 6.11523 6.95995 6.11523 7.99995C6.11523 9.03995 6.9619 9.88661 8.0019 9.88661C9.0419 9.88661 9.88857 9.03995 9.88857 7.99995C9.88857 6.95995 9.0419 6.11328 8.0019 6.11328Z" fill="#262626"/><path d="M7.99875 14.014C5.49208 14.014 3.12542 12.5473 1.49875 10.0006C0.792083 8.90064 0.792083 7.1073 1.49875 6.00064C3.13208 3.45397 5.49875 1.9873 7.99875 1.9873C10.4988 1.9873 12.8654 3.45397 14.4921 6.00064C15.1988 7.10064 15.1988 8.89397 14.4921 10.0006C12.8654 12.5473 10.4988 14.014 7.99875 14.014ZM7.99875 2.9873C5.84542 2.9873 3.78542 4.28064 2.34542 6.54064C1.84542 7.32064 1.84542 8.68064 2.34542 9.46064C3.78542 11.7206 5.84542 13.014 7.99875 13.014C10.1521 13.014 12.2121 11.7206 13.6521 9.46064C14.1521 8.68064 14.1521 7.32064 13.6521 6.54064C12.2121 4.28064 10.1521 2.9873 7.99875 2.9873Z" fill="#262626"/></svg>
                                                                            <span className="text">View Profile</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.36805 2.16358C3.32414 2.11408 3.27084 2.07379 3.21125 2.04505C3.15165 2.0163 3.08695 1.99967 3.02088 1.99611C2.95481 1.99256 2.88869 2.00215 2.82635 2.02434C2.76402 2.04653 2.70671 2.08086 2.65774 2.12536C2.60877 2.16986 2.56913 2.22364 2.5411 2.28357C2.51307 2.34351 2.49721 2.40841 2.49445 2.47452C2.49169 2.54063 2.50208 2.60662 2.52501 2.66869C2.54794 2.73075 2.58296 2.78765 2.62805 2.83608L4.59492 4.99983H1.99805C1.73283 4.99983 1.47848 5.10518 1.29094 5.29272C1.1034 5.48026 0.998047 5.73461 0.998047 5.99983V9.99983C0.998047 10.265 1.1034 10.5194 1.29094 10.7069C1.47848 10.8945 1.73283 10.9998 1.99805 10.9998H4.82617L9.19117 14.3942C9.26504 14.4516 9.35353 14.4872 9.44659 14.4968C9.53966 14.5064 9.63355 14.4897 9.71761 14.4487C9.80166 14.4076 9.87251 14.3437 9.92208 14.2644C9.97166 14.185 9.99798 14.0934 9.99805 13.9998V10.943L12.628 13.8361C12.672 13.8856 12.7253 13.9259 12.7848 13.9546C12.8444 13.9834 12.9091 14 12.9752 14.0035C13.0413 14.0071 13.1074 13.9975 13.1697 13.9753C13.2321 13.9531 13.2894 13.9188 13.3384 13.8743C13.3873 13.8298 13.427 13.776 13.455 13.7161C13.483 13.6561 13.4989 13.5912 13.5016 13.5251C13.5044 13.459 13.494 13.393 13.4711 13.331C13.4482 13.2689 13.4131 13.212 13.368 13.1636L3.36805 2.16358ZM1.99805 5.99983H4.49805V9.99983H1.99805V5.99983ZM8.99805 12.9773L5.49805 10.2555V5.99295L8.99805 9.84295V12.9773ZM11.623 8.9917C11.8642 8.71781 11.9972 8.36539 11.9972 8.00045C11.9972 7.63552 11.8642 7.2831 11.623 7.0092C11.5771 6.96037 11.5415 6.90281 11.5182 6.83992C11.495 6.77704 11.4846 6.71012 11.4878 6.64316C11.4909 6.57619 11.5075 6.51054 11.5365 6.45011C11.5655 6.38968 11.6064 6.3357 11.6567 6.29139C11.707 6.24708 11.7657 6.21333 11.8293 6.19217C11.893 6.171 11.9602 6.16284 12.027 6.16818C12.0938 6.17351 12.1589 6.19223 12.2184 6.22322C12.2778 6.25421 12.3304 6.29684 12.373 6.34858C12.7752 6.80512 12.9971 7.39266 12.9971 8.00108C12.9971 8.60949 12.7752 9.19703 12.373 9.65358C12.3296 9.70282 12.2769 9.74303 12.2179 9.77189C12.1589 9.80076 12.0948 9.81772 12.0292 9.82181C11.9637 9.8259 11.8979 9.81704 11.8358 9.79574C11.7737 9.77443 11.7164 9.7411 11.6671 9.69764C11.6179 9.65418 11.5777 9.60145 11.5488 9.54245C11.5199 9.48345 11.503 9.41935 11.4989 9.3538C11.4948 9.28824 11.5036 9.22253 11.5249 9.1604C11.5463 9.09827 11.5796 9.04095 11.623 8.9917ZM6.61305 4.2417C6.57269 4.18988 6.54294 4.13061 6.52549 4.06728C6.50805 4.00396 6.50325 3.93781 6.51138 3.87263C6.5195 3.80745 6.54039 3.74451 6.57285 3.68741C6.60531 3.6303 6.6487 3.58016 6.70055 3.53983L9.19117 1.60233C9.26525 1.54474 9.35403 1.50916 9.44737 1.49965C9.54072 1.49014 9.63485 1.50708 9.71902 1.54854C9.80318 1.59001 9.87399 1.65432 9.92333 1.73412C9.97267 1.81392 9.99856 1.906 9.99805 1.99983V6.6767C9.99805 6.80931 9.94537 6.93649 9.8516 7.03025C9.75783 7.12402 9.63066 7.1767 9.49805 7.1767C9.36544 7.1767 9.23826 7.12402 9.14449 7.03025C9.05072 6.93649 8.99805 6.80931 8.99805 6.6767V3.02233L7.3143 4.33483C7.20929 4.4158 7.07641 4.45174 6.9449 4.43474C6.8134 4.41774 6.69402 4.34921 6.61305 4.2442V4.2417ZM15.498 7.99983C15.4988 9.22995 15.0454 10.4171 14.2249 11.3336C14.1359 11.43 14.0125 11.4874 13.8814 11.4937C13.7503 11.4999 13.622 11.4543 13.5242 11.3668C13.4265 11.2792 13.367 11.1568 13.3587 11.0258C13.3504 10.8948 13.394 10.7659 13.4799 10.6667C14.1358 9.93335 14.4984 8.984 14.4984 8.00014C14.4984 7.01628 14.1358 6.06693 13.4799 5.33358C13.4349 5.28486 13.4 5.22768 13.3773 5.16536C13.3546 5.10303 13.3445 5.03682 13.3477 4.97056C13.3508 4.90431 13.3671 4.83934 13.3956 4.77944C13.4241 4.71954 13.4642 4.66591 13.5136 4.62167C13.5631 4.57743 13.6208 4.54347 13.6835 4.52176C13.7461 4.50005 13.8125 4.49102 13.8787 4.49522C13.9449 4.49941 14.0096 4.51673 14.069 4.54617C14.1285 4.57561 14.1815 4.61658 14.2249 4.6667C15.0456 5.58284 15.499 6.76984 15.498 7.99983Z" fill="#262626"/></svg>
                                                                            <span className="text">Mute Alerts</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.99805 6.40039V9.06758" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99814 13.0204H4.76551C2.91448 13.0204 2.141 11.6975 3.03717 10.0811L4.7015 7.08323L6.26981 4.26667C7.21933 2.55434 8.77696 2.55434 9.72648 4.26667L11.2948 7.08856L12.9591 10.0865C13.8553 11.7028 13.0765 13.0257 11.2308 13.0257H7.99814V13.0204Z" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99609 10.668H8.00089" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                            <span className="text">Report User</span>
                                                                        </Dropdown.Item>
                                                                        <Dropdown.Item href="#/action-4" className="d-flex align-items-center gap-2 text-danger ">
                                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.66602 3.31301L5.81268 2.43967C5.91935 1.80634 5.99935 1.33301 7.12602 1.33301H8.87268C9.99935 1.33301 10.086 1.83301 10.186 2.44634L10.3327 3.31301" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5669 6.09277L12.1336 12.8061C12.0603 13.8528 12.0003 14.6661 10.1403 14.6661H5.86026C4.00026 14.6661 3.94026 13.8528 3.86693 12.8061L3.43359 6.09277" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.88672 11H9.10672" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.33398 8.33301H9.66732" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                            <span className="text">Delete Chat</span>
                                                                        </Dropdown.Item>
                                                                    </Dropdown.Menu>
                                                                </Dropdown>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100 active-chat'>
                                                    <div className='d-flex'><div className='flex-shrink-0 avatar me-2 position-relative  fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic2} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Ana</div>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                    <div className="left-chat-date-box d-flex align-items-center gap-2">
                                                        <div className="date-box text-end">
                                                            <span className='chat-status'>Today</span>
                                                            <span className="chat-total">1</span>
                                                        </div>
                                                        <div className="drop-down-chat">
                                                            <Dropdown className="cust-dropdown-box  icons-chat-dropdown">
                                                                <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="28" rx="14" fill="#F8EBFC"/><path d="M15.75 14C15.75 14.3461 15.6474 14.6845 15.4551 14.9722C15.2628 15.26 14.9895 15.4843 14.6697 15.6168C14.3499 15.7492 13.9981 15.7839 13.6586 15.7164C13.3191 15.6489 13.0073 15.4822 12.7626 15.2374C12.5178 14.9927 12.3512 14.6809 12.2836 14.3414C12.2161 14.0019 12.2508 13.6501 12.3832 13.3303C12.5157 13.0105 12.74 12.7372 13.0278 12.5449C13.3155 12.3526 13.6539 12.25 14 12.25C14.4641 12.25 14.9092 12.4344 15.2374 12.7626C15.5656 13.0908 15.75 13.5359 15.75 14ZM14 10.75C14.3461 10.75 14.6845 10.6474 14.9722 10.4551C15.26 10.2628 15.4843 9.98947 15.6168 9.6697C15.7492 9.34993 15.7839 8.99806 15.7164 8.65859C15.6489 8.31913 15.4822 8.00731 15.2374 7.76256C14.9927 7.51782 14.6809 7.35115 14.3414 7.28363C14.0019 7.2161 13.6501 7.25076 13.3303 7.38321C13.0105 7.51566 12.7372 7.73997 12.5449 8.02775C12.3526 8.31554 12.25 8.65388 12.25 9C12.25 9.46413 12.4344 9.90925 12.7626 10.2374C13.0908 10.5656 13.5359 10.75 14 10.75ZM14 17.25C13.6539 17.25 13.3155 17.3526 13.0278 17.5449C12.74 17.7372 12.5157 18.0105 12.3832 18.3303C12.2508 18.6501 12.2161 19.0019 12.2836 19.3414C12.3512 19.6809 12.5178 19.9927 12.7626 20.2374C13.0073 20.4822 13.3191 20.6489 13.6586 20.7164C13.9981 20.7839 14.3499 20.7492 14.6697 20.6168C14.9895 20.4843 15.2628 20.26 15.4551 19.9723C15.6474 19.6845 15.75 19.3461 15.75 19C15.75 18.5359 15.5656 18.0908 15.2374 17.7626C14.9092 17.4344 14.4641 17.25 14 17.25Z" fill="black"/></svg>
                                                                </Dropdown.Toggle>

                                                                <Dropdown.Menu align="end">
                                                                    <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.0019 10.8866C6.40857 10.8866 5.11523 9.59328 5.11523 7.99995C5.11523 6.40661 6.40857 5.11328 8.0019 5.11328C9.59523 5.11328 10.8886 6.40661 10.8886 7.99995C10.8886 9.59328 9.59523 10.8866 8.0019 10.8866ZM8.0019 6.11328C6.9619 6.11328 6.11523 6.95995 6.11523 7.99995C6.11523 9.03995 6.9619 9.88661 8.0019 9.88661C9.0419 9.88661 9.88857 9.03995 9.88857 7.99995C9.88857 6.95995 9.0419 6.11328 8.0019 6.11328Z" fill="#262626"/><path d="M7.99875 14.014C5.49208 14.014 3.12542 12.5473 1.49875 10.0006C0.792083 8.90064 0.792083 7.1073 1.49875 6.00064C3.13208 3.45397 5.49875 1.9873 7.99875 1.9873C10.4988 1.9873 12.8654 3.45397 14.4921 6.00064C15.1988 7.10064 15.1988 8.89397 14.4921 10.0006C12.8654 12.5473 10.4988 14.014 7.99875 14.014ZM7.99875 2.9873C5.84542 2.9873 3.78542 4.28064 2.34542 6.54064C1.84542 7.32064 1.84542 8.68064 2.34542 9.46064C3.78542 11.7206 5.84542 13.014 7.99875 13.014C10.1521 13.014 12.2121 11.7206 13.6521 9.46064C14.1521 8.68064 14.1521 7.32064 13.6521 6.54064C12.2121 4.28064 10.1521 2.9873 7.99875 2.9873Z" fill="#262626"/></svg>
                                                                        <span className="text">View Profile</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3.36805 2.16358C3.32414 2.11408 3.27084 2.07379 3.21125 2.04505C3.15165 2.0163 3.08695 1.99967 3.02088 1.99611C2.95481 1.99256 2.88869 2.00215 2.82635 2.02434C2.76402 2.04653 2.70671 2.08086 2.65774 2.12536C2.60877 2.16986 2.56913 2.22364 2.5411 2.28357C2.51307 2.34351 2.49721 2.40841 2.49445 2.47452C2.49169 2.54063 2.50208 2.60662 2.52501 2.66869C2.54794 2.73075 2.58296 2.78765 2.62805 2.83608L4.59492 4.99983H1.99805C1.73283 4.99983 1.47848 5.10518 1.29094 5.29272C1.1034 5.48026 0.998047 5.73461 0.998047 5.99983V9.99983C0.998047 10.265 1.1034 10.5194 1.29094 10.7069C1.47848 10.8945 1.73283 10.9998 1.99805 10.9998H4.82617L9.19117 14.3942C9.26504 14.4516 9.35353 14.4872 9.44659 14.4968C9.53966 14.5064 9.63355 14.4897 9.71761 14.4487C9.80166 14.4076 9.87251 14.3437 9.92208 14.2644C9.97166 14.185 9.99798 14.0934 9.99805 13.9998V10.943L12.628 13.8361C12.672 13.8856 12.7253 13.9259 12.7848 13.9546C12.8444 13.9834 12.9091 14 12.9752 14.0035C13.0413 14.0071 13.1074 13.9975 13.1697 13.9753C13.2321 13.9531 13.2894 13.9188 13.3384 13.8743C13.3873 13.8298 13.427 13.776 13.455 13.7161C13.483 13.6561 13.4989 13.5912 13.5016 13.5251C13.5044 13.459 13.494 13.393 13.4711 13.331C13.4482 13.2689 13.4131 13.212 13.368 13.1636L3.36805 2.16358ZM1.99805 5.99983H4.49805V9.99983H1.99805V5.99983ZM8.99805 12.9773L5.49805 10.2555V5.99295L8.99805 9.84295V12.9773ZM11.623 8.9917C11.8642 8.71781 11.9972 8.36539 11.9972 8.00045C11.9972 7.63552 11.8642 7.2831 11.623 7.0092C11.5771 6.96037 11.5415 6.90281 11.5182 6.83992C11.495 6.77704 11.4846 6.71012 11.4878 6.64316C11.4909 6.57619 11.5075 6.51054 11.5365 6.45011C11.5655 6.38968 11.6064 6.3357 11.6567 6.29139C11.707 6.24708 11.7657 6.21333 11.8293 6.19217C11.893 6.171 11.9602 6.16284 12.027 6.16818C12.0938 6.17351 12.1589 6.19223 12.2184 6.22322C12.2778 6.25421 12.3304 6.29684 12.373 6.34858C12.7752 6.80512 12.9971 7.39266 12.9971 8.00108C12.9971 8.60949 12.7752 9.19703 12.373 9.65358C12.3296 9.70282 12.2769 9.74303 12.2179 9.77189C12.1589 9.80076 12.0948 9.81772 12.0292 9.82181C11.9637 9.8259 11.8979 9.81704 11.8358 9.79574C11.7737 9.77443 11.7164 9.7411 11.6671 9.69764C11.6179 9.65418 11.5777 9.60145 11.5488 9.54245C11.5199 9.48345 11.503 9.41935 11.4989 9.3538C11.4948 9.28824 11.5036 9.22253 11.5249 9.1604C11.5463 9.09827 11.5796 9.04095 11.623 8.9917ZM6.61305 4.2417C6.57269 4.18988 6.54294 4.13061 6.52549 4.06728C6.50805 4.00396 6.50325 3.93781 6.51138 3.87263C6.5195 3.80745 6.54039 3.74451 6.57285 3.68741C6.60531 3.6303 6.6487 3.58016 6.70055 3.53983L9.19117 1.60233C9.26525 1.54474 9.35403 1.50916 9.44737 1.49965C9.54072 1.49014 9.63485 1.50708 9.71902 1.54854C9.80318 1.59001 9.87399 1.65432 9.92333 1.73412C9.97267 1.81392 9.99856 1.906 9.99805 1.99983V6.6767C9.99805 6.80931 9.94537 6.93649 9.8516 7.03025C9.75783 7.12402 9.63066 7.1767 9.49805 7.1767C9.36544 7.1767 9.23826 7.12402 9.14449 7.03025C9.05072 6.93649 8.99805 6.80931 8.99805 6.6767V3.02233L7.3143 4.33483C7.20929 4.4158 7.07641 4.45174 6.9449 4.43474C6.8134 4.41774 6.69402 4.34921 6.61305 4.2442V4.2417ZM15.498 7.99983C15.4988 9.22995 15.0454 10.4171 14.2249 11.3336C14.1359 11.43 14.0125 11.4874 13.8814 11.4937C13.7503 11.4999 13.622 11.4543 13.5242 11.3668C13.4265 11.2792 13.367 11.1568 13.3587 11.0258C13.3504 10.8948 13.394 10.7659 13.4799 10.6667C14.1358 9.93335 14.4984 8.984 14.4984 8.00014C14.4984 7.01628 14.1358 6.06693 13.4799 5.33358C13.4349 5.28486 13.4 5.22768 13.3773 5.16536C13.3546 5.10303 13.3445 5.03682 13.3477 4.97056C13.3508 4.90431 13.3671 4.83934 13.3956 4.77944C13.4241 4.71954 13.4642 4.66591 13.5136 4.62167C13.5631 4.57743 13.6208 4.54347 13.6835 4.52176C13.7461 4.50005 13.8125 4.49102 13.8787 4.49522C13.9449 4.49941 14.0096 4.51673 14.069 4.54617C14.1285 4.57561 14.1815 4.61658 14.2249 4.6667C15.0456 5.58284 15.499 6.76984 15.498 7.99983Z" fill="#262626"/></svg>
                                                                        <span className="text">Mute Alerts</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.99805 6.40039V9.06758" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99814 13.0204H4.76551C2.91448 13.0204 2.141 11.6975 3.03717 10.0811L4.7015 7.08323L6.26981 4.26667C7.21933 2.55434 8.77696 2.55434 9.72648 4.26667L11.2948 7.08856L12.9591 10.0865C13.8553 11.7028 13.0765 13.0257 11.2308 13.0257H7.99814V13.0204Z" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.99609 10.668H8.00089" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                        <span className="text">Report User</span>
                                                                    </Dropdown.Item>
                                                                    <Dropdown.Item href="#/action-4" className="d-flex align-items-center gap-2 text-danger ">
                                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3.98665C11.78 3.76665 9.54667 3.65332 7.32 3.65332C6 3.65332 4.68 3.71999 3.36 3.85332L2 3.98665" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.66602 3.31301L5.81268 2.43967C5.91935 1.80634 5.99935 1.33301 7.12602 1.33301H8.87268C9.99935 1.33301 10.086 1.83301 10.186 2.44634L10.3327 3.31301" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5669 6.09277L12.1336 12.8061C12.0603 13.8528 12.0003 14.6661 10.1403 14.6661H5.86026C4.00026 14.6661 3.94026 13.8528 3.86693 12.8061L3.43359 6.09277" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.88672 11H9.10672" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.33398 8.33301H9.66732" stroke="#E03C22" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                                        <span className="text">Delete Chat</span>
                                                                    </Dropdown.Item>
                                                                </Dropdown.Menu>
                                                            </Dropdown>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                         </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">John</div>
                                                        <span className='chat-status'>Today</span>
                                                        <p className='m-0'>Lorem ipsum dolor sit amet consectetur. Urna velit dignissim diam at scelerisque purus.</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                        <li className='d-flex align-items-center'>
                                            <Link href="" className='w-100'>
                                                <div className='d-flex'>
                                                    <div className='flex-shrink-0 avatar me-2 position-relative big-img fixed-big-img-height'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                                        <div className="big-img-massage">
                                                            <Image className=" rounded-2" src={Classifymassage01} alt="" ></Image>
                                                        </div>
                                                        <div className="bottom-img-massage">
                                                            <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                                        </div>
                                                    </div>
                                                    <div className='d-grid-box flex-grow-1'>
                                                        <div className="user-chat-name">Jenni</div>
                                                        <span className='chat-status'>Yesterday</span>
                                                        <p className='m-0 text-danger'>Missed Call at 02:00PM</p>
                                                    </div>
                                                </div>
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </Tab>

                        <Tab eventKey="" title={renderTitle('')}>
                            <div className="tabs-inner">
                                <div className="inner-tabs-box">
                                    Bookings
                                </div>
                            </div>
                        </Tab>
                        
                    </Tabs> 
                    <div className="tabs-extra-link">
                        <Button type="button" onClick={handleCalendar} className="text-decoration-none bg-transparent border-0 m-0">
                            Bookings
                        </Button>
                    </div>
                </div>
            </div>
            <div className='chat-details-box'>

                <div className='card-chat mobile-chat-change d-flex flex-column flex-grow-1 '>
                    <div className="chat-head-box chat-head-top-sec px-40 pt-3 pb-3 d-block d-lg-none">
                        <div className='top-heading d-flex align-items-center gap-2' onClick={handleClose}>
                            <Button type='button' className='back-btn bg-transparent p-0 m-0 border-0'>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.4999 12H3.66992" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </Button>
                            <h3>My Chats</h3>
                        </div>
                    </div>
                    <div className='card-chat-header'>
                        <div className='d-flex justify-content-between align-items-center'>
                            <div className='d-flex align-items-center mb-2 mb-sm-0'>
                                <div className='flex-shrink-0 avatar me-3'>
                                    <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                    <span className="active"></span>
                                </div>
                                <div className='d-block flex-grow-1'>
                                    <h6 className="mb-0 user-chat-name">John Doe</h6>
                                    <span className="online">Online</span>
                                </div>
                            </div>
                            <div className='header-setting d-flex align-items-center ms-auto gap-2'>
                                <Button className='btn btn-call p-0 m-0 border-0 bg-transparent'>
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M24.4444 24.1667L28 27.5M12 19.1667C12 20.9348 12.7492 22.6305 14.0828 23.8807C15.4164 25.131 17.2251 25.8333 19.1111 25.8333C20.9971 25.8333 22.8058 25.131 24.1394 23.8807C25.473 22.6305 26.2222 20.9348 26.2222 19.1667C26.2222 17.3986 25.473 15.7029 24.1394 14.4526C22.8058 13.2024 20.9971 12.5 19.1111 12.5C17.2251 12.5 15.4164 13.2024 14.0828 14.4526C12.7492 15.7029 12 17.3986 12 19.1667Z" stroke="#3D3D3D" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                </Button>
                                <Button className='btn btn-video-call p-0 m-0 border-0 bg-transparent'>
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M17.307 11.8263C18.1657 11.7079 18.8878 12.2334 19.2295 12.9163L20.0699 14.5967C20.5361 15.5292 20.2682 16.6234 19.5615 17.3117C19.144 17.7179 18.7245 18.1821 18.4811 18.5917C18.4649 18.6209 18.4599 18.6549 18.467 18.6875C18.692 19.9067 19.5182 21.1113 20.2553 21.975C20.2925 22.0161 20.3408 22.0453 20.3945 22.0592C20.4481 22.073 20.5046 22.0709 20.557 22.0529L22.2132 21.5354C22.6594 21.396 23.1384 21.4031 23.5803 21.5558C24.0221 21.7085 24.4033 21.9986 24.6682 22.3838L25.867 24.1275C26.192 24.6005 26.3565 25.2421 26.1074 25.8592C25.8849 26.4104 25.4545 27.2054 24.6715 27.7342C23.859 28.2825 22.7461 28.4909 21.2899 27.9917C19.6628 27.4334 18.1257 26.0334 16.8511 24.2429C15.569 22.4413 14.5136 20.1909 13.8736 17.8442C13.2686 15.6288 13.6336 14.1371 14.4928 13.1767C15.3215 12.25 16.509 11.9359 17.307 11.8263ZM18.2974 13.3821C18.107 13.0017 17.7674 12.8138 17.4486 12.8575C16.7399 12.955 15.8524 13.2188 15.2695 13.8709C14.717 14.4888 14.3345 15.5771 14.8778 17.57C15.4882 19.8067 16.4932 21.9442 17.6995 23.6388C18.9132 25.3442 20.2924 26.5484 21.6274 27.0063C22.817 27.4142 23.5815 27.2125 24.0882 26.8709C24.624 26.5088 24.9536 25.9334 25.1411 25.4692C25.227 25.2567 25.1899 24.9817 25.0082 24.7175L23.8095 22.9742C23.6708 22.7724 23.4711 22.6204 23.2397 22.5404C23.0083 22.4604 22.7573 22.4566 22.5236 22.5296L20.8674 23.0471C20.3724 23.2017 19.8149 23.0638 19.4628 22.6513C18.6957 21.7525 17.7182 20.3742 17.442 18.8763C17.3892 18.5956 17.4401 18.3052 17.5853 18.0592C17.9011 17.5284 18.4011 16.9871 18.834 16.5654C19.257 16.1538 19.377 15.5413 19.1378 15.0625L18.2974 13.3821Z" fill="#3D3D3D"/></svg>
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className='card-chat-body'>
                        <div className="scrollbar-box">
                            <div className="text-center chat-time"><span>24-05-2024</span></div>
                            <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-start'>
                                            <div className='bg-light'>Lorem ipsum dolor sit amet consectetur. Dignissim mauris nulla porta in sed nulla facilisi.😟😧</div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end'>
                                        <div className='bg-primary mb-2'>Okay, looks good! Can you do</div>
                                        <div className='bg-primary'>
                                            <span className="sub-text">Your Offer</span>
                                            <div className="text-heading-chat-box d-flex align-items-center gap-2">
                                                <h3 className="m-0 p-0">₦ 3,800</h3>
                                                <Button type="button" className=" bg-transparent p-0 m-0 border-0" >
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><g opacity="0.2"><path d="M14 14.6667H2C1.72667 14.6667 1.5 14.4401 1.5 14.1667C1.5 13.8934 1.72667 13.6667 2 13.6667H14C14.2733 13.6667 14.5 13.8934 14.5 14.1667C14.5 14.4401 14.2733 14.6667 14 14.6667Z" fill="white"/><path d="M12.6804 2.31994C11.387 1.02661 10.1204 0.993275 8.79371 2.31994L7.98704 3.12661C7.92037 3.19328 7.89371 3.29994 7.92038 3.39328C8.42704 5.15994 9.84038 6.57328 11.607 7.07994C11.6337 7.08661 11.6604 7.09328 11.687 7.09328C11.7604 7.09328 11.827 7.06661 11.8804 7.01328L12.6804 6.20661C13.3404 5.55328 13.6604 4.91994 13.6604 4.27994C13.667 3.61994 13.347 2.97994 12.6804 2.31994Z" fill="white"/><path d="M10.4056 7.68678C10.2122 7.59345 10.0256 7.50011 9.84558 7.39345C9.69891 7.30678 9.55891 7.21345 9.41891 7.11345C9.30558 7.04011 9.17224 6.93345 9.04558 6.82678C9.03224 6.82011 8.98558 6.78011 8.93224 6.72678C8.71224 6.54011 8.46558 6.30011 8.24558 6.03345C8.22558 6.02011 8.19224 5.97345 8.14558 5.91345C8.07891 5.83345 7.96558 5.70011 7.86558 5.54678C7.78558 5.44678 7.69224 5.30011 7.60558 5.15345C7.49891 4.97345 7.40558 4.79345 7.31224 4.60678C7.18987 4.34455 6.8457 4.26666 6.64108 4.47127L2.89224 8.22011C2.80558 8.30678 2.72558 8.47345 2.70558 8.58678L2.34558 11.1401C2.27891 11.5934 2.40558 12.0201 2.68558 12.3068C2.92558 12.5401 3.25891 12.6668 3.61891 12.6668C3.69891 12.6668 3.77891 12.6601 3.85891 12.6468L6.41891 12.2868C6.53891 12.2668 6.70558 12.1868 6.78558 12.1001L10.5406 8.34509C10.7411 8.14456 10.6658 7.79954 10.4056 7.68678Z" fill="white"/></g></svg>
                                                </Button>
                                            </div>
                                        </div>
                                        <div className='d-flex my-2'>
                                            <div className='small text-secondary'>12:54 PM</div>
                                            <div className='small ms-2'>
                                                <Image src={GreenChecks} alt='' />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-start'>
                                            <div className='bg-light mb-2'>That’s quite low for the condition. It's in great shape and has AppleCare+. I can reduce to</div>
                                            <div className="d-flex align-items-end btn-with-text-box gap-2 flex-wrap flex-md-nowrap">
                                                <div className='bg-light '>
                                                    <div className="text-box-price-box">
                                                        <span className="sub-text">Your Offer</span>
                                                        <div className="text-heading-chat-box d-flex align-items-center gap-2">
                                                            <h3 className="m-0 p-0">₦ 3,800</h3>
                                                        </div>
                                                    </div>
                                                </div>
                                               <ul className="p-0 m-0 d-flex align-items-center gap-2 list-unstyled">
                                                    <li>
                                                        <Button type="button" className="btn-green-btn d-flex align-items-center gap-2">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="15" height="15" rx="7.5" stroke="white"/><path d="M4 9.08674L6.17936 11.3333L12 5.33325" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                            <span>Accept</span>
                                                        </Button>
                                                    </li>
                                                    <li>
                                                        <Button type="button" className="btn-blue-btn d-flex align-items-center gap-2">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.8363 10.1817C11.9476 10.1817 12.8485 9.84528 12.8485 9.43023C12.8485 9.01518 11.9476 8.67871 10.8363 8.67871C9.72508 8.67871 8.82422 9.01518 8.82422 9.43023C8.82422 9.84528 9.72508 10.1817 10.8363 10.1817Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.8485 9.43018V13.0423C12.8485 13.4544 11.9515 13.7938 10.8363 13.7938C9.72119 13.7938 8.82422 13.4544 8.82422 13.0423V9.43018C8.82422 9.8423 9.72119 10.1817 10.8363 10.1817C11.9515 10.1817 12.8485 9.8423 12.8485 9.43018Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5143 10.6424C15.5143 11.0545 14.6174 11.3939 13.5022 11.3939C13.2598 11.3939 13.0416 11.3697 12.8477 11.3454V9.93935C13.0658 9.91511 13.284 9.89087 13.5022 9.89087C14.6174 9.89087 15.5143 10.2303 15.5143 10.6424Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5134 10.6423V13.0423C15.5134 13.4545 14.6165 13.7938 13.5013 13.7938C12.9922 13.7938 12.5316 13.7211 12.168 13.5999C12.5801 13.4545 12.8468 13.2605 12.8468 13.0423V11.3454C13.0649 11.3696 13.2831 11.3938 13.5013 11.3938C14.6165 11.3938 15.5134 11.0545 15.5134 10.6423Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.8485 10.6423C12.8485 11.0545 11.9515 11.3938 10.8363 11.3938C9.72119 11.3938 8.82422 11.0545 8.82422 10.6423" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.8485 11.8545C12.8485 12.2666 11.9515 12.606 10.8363 12.606C9.72119 12.606 8.82422 12.2666 8.82422 11.8545" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5135 11.8545C15.5135 12.2666 14.6165 12.606 13.5014 12.606C13.2832 12.606 13.0893 12.5818 12.8711 12.5818" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.8485 9.43023C12.8485 9.01811 11.9515 8.67871 10.8363 8.67871C9.72119 8.67871 8.82422 9.01811 8.82422 9.43023V13.0423C8.82422 13.4545 9.72119 13.7939 10.8363 13.7939C11.3454 13.7939 11.806 13.7211 12.1697 13.5999C12.5333 13.7211 12.9939 13.7939 13.503 13.7939C14.6182 13.7939 15.5151 13.4545 15.5151 13.0423V10.6423C15.5151 10.2302 14.6182 9.89083 13.503 9.89083C13.2848 9.89083 13.0666 9.91507 12.8485 9.93932V9.43023ZM12.8485 9.43023C12.8485 9.5272 12.8 9.59992 12.7272 9.69689C12.8 9.62417 12.8485 9.5272 12.8485 9.43023Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.5135 11.8545C15.5135 12.2666 14.6165 12.606 13.5014 12.606C13.2832 12.606 13.0893 12.5818 12.8711 12.5818" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.60559 7.53933L9.42983 7.99994L5.55104 10.2545L5.45407 10.303L5.33286 10.2787L0.605587 7.53933L0.484375 7.4666L4.46013 5.16357L5.28438 5.62418L8.60559 7.53933Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5198 5.06666L11.2228 6.98181L10.4228 6.49696L7.10159 4.58181L6.27734 4.12121L7.58643 3.36969L9.4531 2.25454L9.55007 2.20605L9.64704 2.27878L14.3743 5.01818L14.5198 5.06666Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.60587 7.53935L5.6483 9.26056C5.50284 9.18783 5.33314 9.18783 5.18769 9.26056L2.59375 7.75753C2.81193 7.63632 2.81193 7.32117 2.59375 7.19995L5.28466 5.64844L8.60587 7.53935Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.3622 5.35755L10.4228 6.49695L7.10156 4.5818L9.35611 3.27271C9.50156 3.34543 9.67126 3.34543 9.81671 3.27271L12.3622 4.75149C12.144 4.89695 12.144 5.23634 12.3622 5.35755Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.2246 6.9817L9.98821 7.70897L9.43064 8.02412L8.60639 7.53928L5.28518 5.62412L4.46094 5.16352L6.27912 4.12109L7.07912 4.5817L10.4246 6.49685L11.2246 6.9817Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.204 4.46065C9.93738 4.3152 9.50102 4.3152 9.25859 4.46065C8.99193 4.60611 8.99193 4.87277 9.25859 5.01823C9.52526 5.16368 9.96162 5.16368 10.204 5.01823C10.4707 4.84853 10.4707 4.60611 10.204 4.46065Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.69624 7.17574C5.42957 7.03029 4.99321 7.03029 4.75078 7.17574C4.48411 7.3212 4.48411 7.58786 4.75078 7.73332C5.01745 7.87877 5.45381 7.87877 5.69624 7.73332C5.93866 7.58786 5.9629 7.3212 5.69624 7.17574Z" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.484375 7.46655V8.63019V8.65443L5.42983 11.515L8.04801 9.98777" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.5859 7.9515L14.5193 6.25453V6.20604V5.06665" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.484375 8.63037V8.65461V9.79401L5.42983 12.6546L8.07225 11.1273" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.8711 8.33939L14.5196 7.39393V6.25454V6.20605" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.484375 9.76978V10.9334L5.42983 13.794L8.0965 12.2667" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.5213 7.34546V8.53334L13.5273 9.11516" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.42969 8.14557V8.02436L11.2236 6.98193V7.97587" stroke="white" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                            <span>Modify Offer</span>
                                                        </Button>
                                                    </li>
                                               </ul>
                                            </div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                             <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-center'>
                                            <div className='bg-light-yellow-sec text-center'>
                                                <h6>Offer Accepted!</h6>
                                                <p>Please Select the payment settlement option whichever suits you the best.</p>
                                                <Button type="button" className="btn btn-yellow-btn" onClick={handleSettlement} >Select an option</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end'>
                                        <div className='bg-primary mb-2'>Let’s settle on</div>
                                        <div className='bg-primary mb-2'>
                                            <span className="sub-text">Your Offer</span>
                                            <div className="text-heading-chat-box d-flex align-items-center gap-2">
                                                <h3 className="m-0 p-0">₦ 3,800</h3>
                                                <Button type="button" className=" bg-transparent p-0 m-0 border-0">
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 14.6667H2C1.72667 14.6667 1.5 14.4401 1.5 14.1667C1.5 13.8934 1.72667 13.6667 2 13.6667H14C14.2733 13.6667 14.5 13.8934 14.5 14.1667C14.5 14.4401 14.2733 14.6667 14 14.6667Z" fill="white"/><path d="M12.6804 2.31994C11.387 1.02661 10.1204 0.993275 8.79371 2.31994L7.98704 3.12661C7.92037 3.19328 7.89371 3.29994 7.92038 3.39328C8.42704 5.15994 9.84038 6.57328 11.607 7.07994C11.6337 7.08661 11.6604 7.09328 11.687 7.09328C11.7604 7.09328 11.827 7.06661 11.8804 7.01328L12.6804 6.20661C13.3404 5.55328 13.6604 4.91994 13.6604 4.27994C13.667 3.61994 13.347 2.97994 12.6804 2.31994Z" fill="white"/><path d="M10.4056 7.68678C10.2122 7.59345 10.0256 7.50011 9.84558 7.39345C9.69891 7.30678 9.55891 7.21345 9.41891 7.11345C9.30558 7.04011 9.17224 6.93345 9.04558 6.82678C9.03224 6.82011 8.98558 6.78011 8.93224 6.72678C8.71224 6.54011 8.46558 6.30011 8.24558 6.03345C8.22558 6.02011 8.19224 5.97345 8.14558 5.91345C8.07891 5.83345 7.96558 5.70011 7.86558 5.54678C7.78558 5.44678 7.69224 5.30011 7.60558 5.15345C7.49891 4.97345 7.40558 4.79345 7.31224 4.60678C7.18987 4.34455 6.8457 4.26666 6.64108 4.47127L2.89224 8.22011C2.80558 8.30678 2.72558 8.47345 2.70558 8.58678L2.34558 11.1401C2.27891 11.5934 2.40558 12.0201 2.68558 12.3068C2.92558 12.5401 3.25891 12.6668 3.61891 12.6668C3.69891 12.6668 3.77891 12.6601 3.85891 12.6468L6.41891 12.2868C6.53891 12.2668 6.70558 12.1868 6.78558 12.1001L10.5406 8.34509C10.7411 8.14456 10.6658 7.79954 10.4056 7.68678Z" fill="white"/></svg>
                                                </Button>
                                            </div>
                                        </div>
                                        <div className='bg-primary mb-2'> That’s my final offer.</div>
                                        <div className='d-flex my-2'>
                                            <div className='small text-secondary'>12:54 PM</div>
                                            <div className='small ms-2'>
                                                <Image src={GreenChecks} alt='' />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                             <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-center'>
                                            <div className='bg-light-yellow-sec text-center'>
                                                <h6>Offer Accepted!</h6>
                                                <p>The seller has accepted your offer! Please review all details carefully before continuing to next step</p>
                                                <Button type="button" className="btn btn-yellow-btn">Generate Declaration</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-center text-center mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-center'>
                                        <div className='bg-txet-center-box bg-grey text-center'>
                                            <p>Acknowledgement Generated</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                             <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-center'>
                                            <div className='bg-light-yellow-sec text-center'>
                                                <h6>Deal Sealed!</h6>
                                                <p>The seller has accepted your offer! Please review all details carefully before continuing to next step</p>
                                                <Button type="button" className="btn btn-yellow-btn">Download</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className='card-chat-footer'>
                        <div className='d-flex align-items-center gap-2'>
                            <div className='position-relative w-100'>
                                <textarea className="form-control" data-autoresize="true" placeholder="Enter message here" ></textarea>
                                <div className='box-camera btn-fill-upload  cursor-pointer' onClick={handleAnOption}>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.3794 9.55805C16.4375 9.6161 16.4836 9.68503 16.5151 9.7609C16.5465 9.83678 16.5627 9.91811 16.5627 10.0002C16.5627 10.0824 16.5465 10.1637 16.5151 10.2396C16.4836 10.3155 16.4375 10.3844 16.3794 10.4424L9.96925 16.8487C9.14863 17.6692 8.03568 18.1301 6.87522 18.13C5.71477 18.13 4.60187 17.6689 3.78136 16.8483C2.96085 16.0277 2.49993 14.9147 2.5 13.7543C2.50007 12.5938 2.96113 11.4809 3.78175 10.6604L11.5364 2.79165C12.1223 2.20517 12.9171 1.87544 13.7461 1.875C14.5751 1.87456 15.3703 2.20345 15.9568 2.78931C16.5432 3.37516 16.873 4.17001 16.8734 4.99898C16.8738 5.82795 16.545 6.62314 15.9591 7.20962L8.20284 15.0784C7.8506 15.4306 7.37286 15.6285 6.87472 15.6285C6.37657 15.6285 5.89883 15.4306 5.54659 15.0784C5.19435 14.7261 4.99647 14.2484 4.99647 13.7502C4.99647 13.2521 5.19435 12.7744 5.54659 12.4221L12.0544 5.81118C12.1114 5.75037 12.18 5.70157 12.2562 5.66766C12.3323 5.63376 12.4145 5.61543 12.4978 5.61375C12.5811 5.61207 12.664 5.62708 12.7414 5.6579C12.8189 5.68871 12.8894 5.73471 12.9488 5.79318C13.0082 5.85165 13.0553 5.92141 13.0874 5.99836C13.1194 6.07531 13.1357 6.1579 13.1354 6.24125C13.135 6.32461 13.118 6.40705 13.0853 6.48373C13.0526 6.56041 13.0049 6.62977 12.945 6.68774L6.43644 13.3057C6.37816 13.3635 6.33185 13.4322 6.30013 13.508C6.26842 13.5837 6.25193 13.6649 6.2516 13.747C6.25127 13.8291 6.26712 13.9104 6.29823 13.9864C6.32934 14.0623 6.37511 14.1314 6.43292 14.1897C6.49073 14.248 6.55946 14.2943 6.63517 14.326C6.71088 14.3577 6.7921 14.3742 6.87419 14.3745C6.95627 14.3749 7.03762 14.359 7.11358 14.3279C7.18954 14.2968 7.25863 14.251 7.31691 14.1932L15.0724 6.32837C15.4246 5.97685 15.6228 5.49981 15.6233 5.00218C15.6238 4.50455 15.4266 4.02709 15.0751 3.67485C14.7236 3.32261 14.2465 3.12444 13.7489 3.12392C13.2513 3.12341 12.7738 3.3206 12.4216 3.67212L4.66847 11.5377C4.37802 11.8277 4.14754 12.1721 3.99017 12.5511C3.8328 12.9302 3.75164 13.3365 3.75131 13.747C3.75099 14.1574 3.8315 14.5639 3.98827 14.9432C4.14503 15.3225 4.37497 15.6672 4.66495 15.9577C4.95494 16.2481 5.29929 16.4786 5.67835 16.636C6.05741 16.7933 6.46376 16.8745 6.87419 16.8748C7.28461 16.8751 7.69109 16.7946 8.0704 16.6379C8.44971 16.4811 8.79443 16.2512 9.08488 15.9612L15.4958 9.55493C15.6134 9.43822 15.7726 9.37299 15.9383 9.37358C16.1039 9.37416 16.2626 9.44052 16.3794 9.55805Z" fill="#838383"/></svg>
                                    {/* <input type="file" /> */}
                                </div>
                                <div className='box-attachment btn-upload cursor-pointer'  onClick={handleAnOffer}>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5464 12.7274C14.9355 12.7274 16.0616 12.3068 16.0616 11.788C16.0616 11.2692 14.9355 10.8486 13.5464 10.8486C12.1573 10.8486 11.0312 11.2692 11.0312 11.788C11.0312 12.3068 12.1573 12.7274 13.5464 12.7274Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.0616 11.7881V16.3032C16.0616 16.8184 14.9403 17.2426 13.5464 17.2426C12.1525 17.2426 11.0312 16.8184 11.0312 16.3032V11.7881C11.0312 12.3032 12.1525 12.7275 13.5464 12.7275C14.9403 12.7275 16.0616 12.3032 16.0616 11.7881Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.3958 13.3032C19.3958 13.8183 18.2746 14.2426 16.8807 14.2426C16.5777 14.2426 16.3049 14.2123 16.0625 14.182V12.4244C16.3352 12.3941 16.608 12.3638 16.8807 12.3638C18.2746 12.3638 19.3958 12.788 19.3958 13.3032Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.3967 13.3032V16.3032C19.3967 16.8184 18.2754 17.2426 16.8815 17.2426C16.2451 17.2426 15.6694 17.1517 15.2148 17.0002C15.73 16.8184 16.0633 16.5759 16.0633 16.3032V14.182C16.3361 14.2123 16.6088 14.2426 16.8815 14.2426C18.2754 14.2426 19.3967 13.8184 19.3967 13.3032Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.0616 13.3032C16.0616 13.8184 14.9403 14.2426 13.5464 14.2426C12.1525 14.2426 11.0312 13.8184 11.0312 13.3032" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.0616 14.8184C16.0616 15.3335 14.9403 15.7578 13.5464 15.7578C12.1525 15.7578 11.0312 15.3335 11.0312 14.8184" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.3968 14.8184C19.3968 15.3335 18.2756 15.7578 16.8816 15.7578C16.6089 15.7578 16.3665 15.7275 16.0938 15.7275" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.0616 11.788C16.0616 11.2729 14.9403 10.8486 13.5464 10.8486C12.1525 10.8486 11.0312 11.2729 11.0312 11.788V16.3032C11.0312 16.8183 12.1525 17.2426 13.5464 17.2426C14.1828 17.2426 14.7585 17.1517 15.2131 17.0001C15.6676 17.1517 16.2434 17.2426 16.8797 17.2426C18.2737 17.2426 19.3949 16.8183 19.3949 16.3032V13.3032C19.3949 12.788 18.2737 12.3638 16.8797 12.3638C16.607 12.3638 16.3343 12.3941 16.0616 12.4244V11.788ZM16.0616 11.788C16.0616 11.9092 16.0009 12.0001 15.91 12.1214C16.0009 12.0305 16.0616 11.9092 16.0616 11.788Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.3929 14.8184C19.3929 15.3335 18.2717 15.7578 16.8777 15.7578C16.605 15.7578 16.3626 15.7275 16.0898 15.7275" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.757 9.42429L11.7873 10L6.9388 12.8182L6.81759 12.8788L6.66608 12.8485L0.756984 9.42429L0.605469 9.33338L5.57517 6.45459L6.60547 7.03035L10.757 9.42429Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.1507 6.33357L14.0295 8.72751L13.0295 8.12145L8.87796 5.72751L7.84766 5.15175L9.48402 4.21236L11.8174 2.81842L11.9386 2.75781L12.0598 2.84872L17.9689 6.27296L18.1507 6.33357Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.7573 9.42467L7.06037 11.5762C6.87855 11.4853 6.66643 11.4853 6.48461 11.5762L3.24219 9.6974C3.51491 9.54588 3.51491 9.15194 3.24219 9.00043L6.60582 7.06104L10.7573 9.42467Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.4547 6.69737L13.0304 8.12161L8.87891 5.72767L11.6971 4.09131C11.8789 4.18222 12.091 4.18222 12.2728 4.09131L15.4547 5.93979C15.1819 6.12161 15.1819 6.54585 15.4547 6.69737Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.0288 8.72761L12.4833 9.6367L11.7863 10.0306L10.756 9.42458L6.60452 7.03064L5.57422 6.45489L7.84695 5.15186L8.84695 5.72761L13.0288 8.12155L14.0288 8.72761Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.756 5.57582C12.4227 5.394 11.8772 5.394 11.5742 5.57582C11.2409 5.75763 11.2409 6.09097 11.5742 6.27279C11.9076 6.45461 12.453 6.45461 12.756 6.27279C13.0894 6.06067 13.0894 5.75763 12.756 5.57582Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.11932 8.96986C6.78598 8.78804 6.24053 8.78804 5.9375 8.96986C5.60417 9.15168 5.60417 9.48501 5.9375 9.66683C6.27083 9.84865 6.81629 9.84865 7.11932 9.66683C7.42235 9.48501 7.45265 9.15168 7.11932 8.96986Z" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.605469 9.3335V10.788V10.8183L6.78729 14.3941L10.06 12.485" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M14.4844 9.93956L18.151 7.81834V7.75774V6.3335" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.605469 10.7881V10.8184V12.2426L6.78729 15.8184L10.0903 13.9093" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.0898 10.4245L18.1505 9.24266V7.81842V7.75781" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.605469 12.2124V13.6669L6.78729 17.2427L10.1206 15.3336" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.1526 9.18213V10.667L16.9102 11.3942" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.7891 10.1821V10.0306L14.0315 8.72754V9.96996" stroke="#838383" stroke-width="0.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <input type="file" />
                                </div>
                            </div>
                            <button className='btn btn-primary btn-send-msg bg-transparent p-0 m-0 border-0'>
                                <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="50" height="50" rx="25" fill="#78297F"/><path d="M33.0781 18.4636C33.0781 18.4636 33.0781 18.4714 33.0781 18.4753L28.5312 33.4706C28.4624 33.7142 28.3207 33.9309 28.1252 34.0916C27.9297 34.2523 27.6897 34.3494 27.4374 34.3698C27.4015 34.373 27.3656 34.3745 27.3296 34.3745C27.0932 34.3753 26.8615 34.3083 26.6619 34.1817C26.4623 34.055 26.3031 33.8739 26.2031 33.6597L23.3593 27.8237C23.3309 27.7653 23.3214 27.6994 23.3321 27.6352C23.3429 27.5711 23.3735 27.5119 23.4195 27.4659L27.9445 22.9409C28.0567 22.8228 28.1184 22.6654 28.1163 22.5024C28.1142 22.3395 28.0485 22.1838 27.9333 22.0685C27.818 21.9533 27.6623 21.8876 27.4994 21.8855C27.3364 21.8834 27.179 21.9451 27.0609 22.0573L22.5335 26.5823C22.4876 26.6284 22.4284 26.6589 22.3642 26.6697C22.3001 26.6804 22.2342 26.6709 22.1757 26.6425L16.3343 23.7995C16.1059 23.6899 15.9162 23.5135 15.7903 23.2937C15.6644 23.0738 15.6082 22.8209 15.6293 22.5684C15.6504 22.316 15.7478 22.0759 15.9084 21.8799C16.069 21.684 16.2854 21.5416 16.5288 21.4714L31.5242 16.9245H31.5359C31.7494 16.8645 31.975 16.8624 32.1896 16.9184C32.4042 16.9744 32.6 17.0865 32.757 17.2432C32.9139 17.3998 33.0264 17.5954 33.0828 17.8099C33.1393 18.0243 33.1376 18.25 33.0781 18.4636Z" fill="white"/></svg>
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <CustomCalendar show={showCalendar} handleClose={handleCloseAll} />
        <MakingAnOfferModal show={showAnOffer} handleClose={handleCloseAll} />
        <ChooseAnOptionModal show={showAnOption} handleClose={handleCloseAll} />
        <PaymentSettlementModal show={showSettlement} handleClose={handleCloseAll} />

    </div>
  )
}

export default Message