"use client";
import Image from "next/image";
import Link from 'next/link';
import Button from 'react-bootstrap/Button';
import UserPic1 from '../../../../public/images/user-pic1.png'
import UserPic2 from '../../../../public/images/user-pic2.png'
import UserPic3 from '../../../../public/images/user-pic3.png'
import GreenChecks from '../../../../public/images/GreenChecks.png'
import { useEffect, useRef, useState } from "react";
import { Dropdown } from "react-bootstrap";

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


  return (
    <div className={`massage-sec ${showChat ? "chat-open" : ""}`} ref={messageSecRef}>
           {showChat && (
                <div className="chat-overlay d-lg-none" onClick={handleClose}></div>
            )}
        <div className='chat-sliders d-lg-none position-relative'>
            <Button className='btn btn-primary' onClick={handleToggle} aria-controls="mobileChatPanel" >
                <svg width="16" height="16" fill="currentColor" className="bi bi-sliders" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z" />
                </svg> Chats
            </Button>
        </div>  
        <div className='message-com-sec d-flex flex-lg-nowrap flex-wrap position-relative'>
            <div className='chat-admin-box'>
                <div className="chat-head-box">
                    <div className='top-heading d-flex align-items-center gap-2'>
                        <Button type='button' className='back-btn bg-transparent p-0 m-0 border-0'>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.4999 12H3.66992" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </Button>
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
                <div className='chat-sidebar-body overflow-auto'>
                    <ul className='flex-column nav-chat-menu scrollbar-scroll'>
                        <li className='d-flex align-items-center'>
                            <Link href="" className='w-100'>
                                <div className='d-flex'>
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
                                    </div>
                                    <div className='d-grid-box flex-grow-1 d-flex gap-2'>
                                        <div className="txet-left-box">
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
                                <div className='d-flex'>
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic2} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic3} alt='' />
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
                                    <div className='flex-shrink-0 avatar me-2'>
                                        <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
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
            <div className='chat-details-box'>

                <div className='card-chat mobile-chat-change d-flex flex-column flex-grow-1'>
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
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path fill-rule="evenodd" clip-rule="evenodd" d="M26.7931 21.4907L21.4898 26.7941C21.2456 27.0374 21.2456 27.4341 21.4898 27.6774C21.7331 27.9216 22.1298 27.9216 22.3731 27.6774L27.6764 22.3741C27.9206 22.1307 27.9206 21.7341 27.6764 21.4907C27.4331 21.2466 27.0364 21.2466 26.7931 21.4907Z" fill="#E03C22"/><path fill-rule="evenodd" clip-rule="evenodd" d="M19.5827 26.8859H12.4577C12.4135 26.8859 12.371 26.8676 12.3402 26.8368C12.3085 26.8051 12.291 26.7634 12.291 26.7193C12.291 26.7184 12.291 25.5109 12.291 25.5109C12.291 24.8184 12.7852 24.2084 13.5468 23.6901C14.9068 22.7618 17.1077 22.1768 19.5827 22.1768C19.9277 22.1768 20.2077 21.8968 20.2077 21.5518C20.2077 21.2076 19.9277 20.9268 19.5827 20.9268C16.8143 20.9268 14.3635 21.6193 12.8418 22.6568C11.681 23.4484 11.041 24.4543 11.041 25.5101V26.7193C11.041 27.0943 11.1902 27.4551 11.456 27.7209C11.7218 27.9859 12.0818 28.1359 12.4577 28.1351C13.7527 28.1359 19.5827 28.1359 19.5827 28.1359C19.9277 28.1351 20.2077 27.8551 20.2077 27.5101C20.2077 27.1659 19.9277 26.8851 19.5827 26.8859Z" fill="#E03C22"/><path fill-rule="evenodd" clip-rule="evenodd" d="M19.5833 11.042C17.0533 11.042 15 13.0953 15 15.6253C15 18.1553 17.0533 20.2087 19.5833 20.2087C22.1133 20.2087 24.1667 18.1553 24.1667 15.6253C24.1667 13.0953 22.1133 11.042 19.5833 11.042ZM19.5833 12.292C21.4233 12.292 22.9167 13.7853 22.9167 15.6253C22.9167 17.4653 21.4233 18.9587 19.5833 18.9587C17.7433 18.9587 16.25 17.4653 16.25 15.6253C16.25 13.7853 17.7433 12.292 19.5833 12.292Z" fill="#E03C22"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24.582 20.209C22.167 20.209 20.207 22.169 20.207 24.584C20.207 26.999 22.167 28.959 24.582 28.959C26.997 28.959 28.957 26.999 28.957 24.584C28.957 22.169 26.997 20.209 24.582 20.209ZM24.582 21.459C26.307 21.459 27.707 22.859 27.707 24.584C27.707 26.309 26.307 27.709 24.582 27.709C22.857 27.709 21.457 26.309 21.457 24.584C21.457 22.859 22.857 21.459 24.582 21.459Z" fill="#E03C22"/></svg>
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
                                        <div className='bg-primary'>Lorem ipsum dolor sit amet consectetur. Dignissim mauris nulla porta in sed nulla facilisi.😭🌈</div>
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
                                            <div className='bg-light'>🏳️‍🌈 Lorem ipsum dolor sit amet consectetur. Curabitur tortor porta egestas nunc elementum. Leo ornare nec euismod sem odio. Morbi est faucibus id non turpis nascetur nibh morbi. Condimentum purus magna arcu id.</div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end'>
                                        <div className='bg-primary'>Lorem ipsum dolor sit amet consectetur. Dignissim mauris nulla porta in sed nulla facilisi.😭🌈</div>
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
                                            <div className='bg-light'>Lorem ipsum dolor sit amet consectetur. Dignissim mauris nulla porta in sed nulla facilisi.😟😧</div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end'>
                                        <div className='bg-primary'>Lorem ipsum dolor sit amet consectetur. Dignissim mauris nulla porta in sed nulla facilisi.😭🌈</div>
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
                                            <div className='bg-light'>🏳️‍🌈 Lorem ipsum dolor sit amet consectetur. Curabitur tortor porta egestas nunc elementum. Leo ornare nec euismod sem odio. Morbi est faucibus id non turpis nascetur nibh morbi. Condimentum purus magna arcu id.</div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end'>
                                        <div className='bg-primary'>Lorem ipsum dolor sit amet consectetur. Dignissim mauris nulla porta in sed nulla facilisi.😭🌈</div>
                                        <div className='d-flex my-2'>
                                            <div className='small text-secondary'>12:54 PM</div>
                                            <div className='small ms-2'>
                                                <Image src={GreenChecks} alt='' />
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
                                <div className='box-camera btn-fill-upload'>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.5 4.875H17.1019L15.9375 3.12563C15.8346 2.97138 15.6952 2.84497 15.5316 2.75763C15.368 2.67029 15.1854 2.62473 15 2.625H9C8.81458 2.62473 8.63197 2.67029 8.46841 2.75763C8.30484 2.84497 8.16541 2.97138 8.0625 3.12563L6.89719 4.875H4.5C3.80381 4.875 3.13613 5.15156 2.64384 5.64385C2.15156 6.13613 1.875 6.80381 1.875 7.5V18C1.875 18.6962 2.15156 19.3639 2.64384 19.8562C3.13613 20.3484 3.80381 20.625 4.5 20.625H19.5C19.8447 20.625 20.1861 20.5571 20.5045 20.4252C20.823 20.2933 21.1124 20.0999 21.3562 19.8562C21.5999 19.6124 21.7933 19.323 21.9252 19.0045C22.0571 18.6861 22.125 18.3447 22.125 18V7.5C22.125 7.15528 22.0571 6.81394 21.9252 6.49546C21.7933 6.17698 21.5999 5.8876 21.3562 5.64385C21.1124 5.40009 20.823 5.20674 20.5045 5.07482C20.1861 4.9429 19.8447 4.875 19.5 4.875ZM19.875 18C19.875 18.0995 19.8355 18.1948 19.7652 18.2652C19.6948 18.3355 19.5995 18.375 19.5 18.375H4.5C4.40054 18.375 4.30516 18.3355 4.23484 18.2652C4.16451 18.1948 4.125 18.0995 4.125 18V7.5C4.125 7.40055 4.16451 7.30516 4.23484 7.23484C4.30516 7.16451 4.40054 7.125 4.5 7.125H7.5C7.68542 7.12528 7.86803 7.07972 8.03159 6.99237C8.19516 6.90503 8.33459 6.77862 8.4375 6.62438L9.60187 4.875H14.3972L15.5625 6.62438C15.6654 6.77862 15.8048 6.90503 15.9684 6.99237C16.132 7.07972 16.3146 7.12528 16.5 7.125H19.5C19.5995 7.125 19.6948 7.16451 19.7652 7.23484C19.8355 7.30516 19.875 7.40055 19.875 7.5V18ZM12 7.875C11.11 7.875 10.24 8.13892 9.49993 8.63339C8.75991 9.12785 8.18314 9.83066 7.84254 10.6529C7.50195 11.4752 7.41283 12.38 7.58647 13.2529C7.7601 14.1258 8.18868 14.9276 8.81802 15.557C9.44736 16.1863 10.2492 16.6149 11.1221 16.7885C11.995 16.9622 12.8998 16.8731 13.7221 16.5325C14.5443 16.1919 15.2471 15.6151 15.7416 14.8751C16.2361 14.135 16.5 13.265 16.5 12.375C16.4988 11.1819 16.0243 10.038 15.1806 9.19439C14.337 8.35075 13.1931 7.87624 12 7.875ZM12 14.625C11.555 14.625 11.12 14.493 10.75 14.2458C10.38 13.9986 10.0916 13.6472 9.92127 13.236C9.75097 12.8249 9.70642 12.3725 9.79323 11.936C9.88005 11.4996 10.0943 11.0987 10.409 10.784C10.7237 10.4693 11.1246 10.2551 11.561 10.1682C11.9975 10.0814 12.4499 10.126 12.861 10.2963C13.2722 10.4666 13.6236 10.755 13.8708 11.125C14.118 11.495 14.25 11.93 14.25 12.375C14.25 12.9717 14.0129 13.544 13.591 13.966C13.169 14.3879 12.5967 14.625 12 14.625Z" fill="#B0B0B0"/></svg>
                                    <input type="file" />
                                </div>
                                <div className='box-attachment btn-fill-upload'>
                                    <svg width="19" height="21" viewBox="0 0 19 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.9213 10.7959L10.2282 18.4834C9.17292 19.5383 7.74187 20.1308 6.24981 20.1305C4.75776 20.1302 3.32692 19.5373 2.27206 18.482C1.2172 17.4268 0.624736 15.9957 0.625 14.5037C0.625264 13.0116 1.21823 11.5808 2.27346 10.5259L11.476 1.34875C12.1795 0.645593 13.1335 0.250713 14.1282 0.250977C14.6207 0.251107 15.1084 0.348244 15.5634 0.536842C16.0183 0.725439 16.4317 1.0018 16.7799 1.35015C17.128 1.69851 17.4042 2.11202 17.5925 2.5671C17.7809 3.02217 17.8778 3.50989 17.8776 4.0024C17.8775 4.49491 17.7804 4.98258 17.5918 5.43755C17.4032 5.89252 17.1268 6.30589 16.7785 6.65406L16.7625 6.66906L7.78128 15.3147C7.67478 15.4171 7.54916 15.4976 7.41157 15.5514C7.27398 15.6053 7.12713 15.6316 6.9794 15.6287C6.83167 15.6258 6.68595 15.5939 6.55056 15.5347C6.41517 15.4755 6.29277 15.3902 6.19034 15.2837C6.08791 15.1773 6.00746 15.0516 5.95358 14.914C5.89969 14.7765 5.87344 14.6296 5.87631 14.4819C5.87919 14.3341 5.91113 14.1884 5.97032 14.053C6.02951 13.9176 6.11478 13.7952 6.22128 13.6928L15.1941 5.05656C15.4746 4.77435 15.6314 4.39229 15.6302 3.99442C15.629 3.59655 15.4697 3.21546 15.1875 2.935C15.0478 2.79613 14.8821 2.68614 14.6998 2.61131C14.5176 2.53648 14.3224 2.49828 14.1254 2.49889C13.7275 2.50012 13.3464 2.65935 13.066 2.94156L3.86346 12.1159C3.23055 12.7491 2.87508 13.6078 2.87526 14.503C2.87534 14.9463 2.96274 15.3852 3.13246 15.7947C3.30218 16.2042 3.55089 16.5763 3.8644 16.8897C4.17791 17.2031 4.55008 17.4516 4.95965 17.6212C5.36923 17.7908 5.80819 17.878 6.25147 17.8779C7.14672 17.8777 8.00524 17.5219 8.63815 16.8887L16.3313 9.20125C16.4359 9.0966 16.5602 9.01359 16.6969 8.95696C16.8336 8.90032 16.9802 8.87117 17.1282 8.87117C17.2761 8.87117 17.4227 8.90032 17.5594 8.95696C17.6961 9.01359 17.8204 9.0966 17.925 9.20125C18.0297 9.3059 18.1127 9.43013 18.1693 9.56686C18.226 9.70358 18.2551 9.85013 18.2551 9.99812C18.2551 10.1461 18.226 10.2927 18.1693 10.4294C18.1127 10.5661 18.0297 10.6904 17.925 10.795L17.9213 10.7959Z" fill="#B0B0B0"/></svg>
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

    </div>
  )
}

export default Message