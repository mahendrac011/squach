"use client";
import Image from "next/image";
import Link from 'next/link';
import Button from 'react-bootstrap/Button';
import UserPic1 from '../../../../public/images/user-pic1.png'
import UserPic2 from '../../../../public/images/user-pic2.png'
import UserPic3 from '../../../../public/images/user-pic3.png'
import GreenChecks from '../../../../public/images/GreenChecks.png'
import { useEffect, useRef, useState } from "react";
import { Accordion, Dropdown } from "react-bootstrap";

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
        {/* <div className='chat-sliders d-lg-none position-relative'>
            <Button className='btn btn-primary' onClick={handleToggle} aria-controls="mobileChatPanel" >
                <svg width="16" height="16" fill="currentColor" className="bi bi-sliders" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z" />
                </svg> Chats
            </Button>
        </div>   */}
        <div className='message-com-sec d-flex flex-lg-nowrap flex-wrap position-relative'>
            <div className='chat-admin-box walletChat'>
                <div className="chat-head-box">
                    <div className='top-heading d-flex align-items-center gap-2'>
                        <Button type='button' className='back-btn bg-transparent p-0 m-0 border-0'>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" ><path d="M9.57 5.92969L3.5 11.9997L9.57 18.0697" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.4999 12H3.66992" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </Button>
                        <h3>My Chats</h3>
                    </div>
                    <div className='search-box-mid'>
                        <div className="search-box d-flex align-items-center gap-2 ">
                            <div className='searchbar w-100'>
                                <div className="position-relative">
                                    <button className="icon-button icon-search position-absolute start-0">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M9.58268 17.4998C13.9549 17.4998 17.4993 13.9554 17.4993 9.58317C17.4993 5.21092 13.9549 1.6665 9.58268 1.6665C5.21043 1.6665 1.66602 5.21092 1.66602 9.58317C1.66602 13.9554 5.21043 17.4998 9.58268 17.4998Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3327 18.3332L16.666 16.6665" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    </button>
                                    <input type="text" className="form-control ps-5" placeholder="Search...." />
                                </div>
                            </div>
                            <div className="right-filter position-relative">
                                <button className="icon-button icon-micro border-0">
                                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" ><rect width="36" height="36" rx="18" fill="white"/><path d="M25.7586 13.7316L22.268 10.2402C22.1519 10.1241 22.0141 10.032 21.8624 9.9692C21.7107 9.90637 21.5482 9.87402 21.384 9.87402C21.2198 9.87402 21.0572 9.90637 20.9056 9.9692C20.7539 10.032 20.6161 10.1241 20.5 10.2402L10.8664 19.8746C10.7498 19.9903 10.6574 20.1279 10.5945 20.2796C10.5316 20.4313 10.4995 20.594 10.5 20.7582V24.2496C10.5 24.5811 10.6317 24.8991 10.8661 25.1335C11.1005 25.3679 11.4185 25.4996 11.75 25.4996H15.2414C15.4056 25.5001 15.5683 25.468 15.72 25.4051C15.8717 25.3422 16.0094 25.2498 16.125 25.1332L25.7586 15.4996C25.8747 15.3835 25.9668 15.2457 26.0296 15.0941C26.0925 14.9424 26.1248 14.7798 26.1248 14.6156C26.1248 14.4515 26.0925 14.2889 26.0296 14.1372C25.9668 13.9855 25.8747 13.8477 25.7586 13.7316ZM15.2414 24.2496H11.75V20.7582L18.625 13.8832L22.1164 17.3746L15.2414 24.2496ZM23 16.4902L19.5086 12.9996L21.3836 11.1246L24.875 14.6152L23 16.4902Z" fill="#78297F"/></svg>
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
                                    <div className='flex-shrink-0 avatar me-2'  onClick={handleToggle} aria-controls="mobileChatPanel" >
                                        <Image className='avatar-img rounded-circle' src={UserPic1} alt='' />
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
                        
                       
                    </ul>
                </div>
                <div className='d-flex align-items-center gap-2 justify-content-center p-16 pt-2 w-100'>
                    <Button type='button' className="btn btn-grey m-0 w-50" > Request</Button>
                    <Button type='button' className='btn btn-primary w-50'> Send Money </Button>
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
                            {/* <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-start'>
                                            <div className='bg-light'>Lorem ipsum dolor sit amet consectetur. Dignissim mauris nulla porta in sed nulla facilisi.😟😧</div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div> */}
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end'>
                                        <div className='bg-primary'>
                                            <span className="sub-text">Your Offer</span>
                                            <div className="text-heading-chat-box d-flex align-items-center gap-2">
                                                <h3 className="m-0 p-0">₦ 3,800</h3>
                                                <div className=" bg-transparent p-0 m-0 border-0" >
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><g opacity="0.2"><path d="M14 14.6667H2C1.72667 14.6667 1.5 14.4401 1.5 14.1667C1.5 13.8934 1.72667 13.6667 2 13.6667H14C14.2733 13.6667 14.5 13.8934 14.5 14.1667C14.5 14.4401 14.2733 14.6667 14 14.6667Z" fill="white"/><path d="M12.6804 2.31994C11.387 1.02661 10.1204 0.993275 8.79371 2.31994L7.98704 3.12661C7.92037 3.19328 7.89371 3.29994 7.92038 3.39328C8.42704 5.15994 9.84038 6.57328 11.607 7.07994C11.6337 7.08661 11.6604 7.09328 11.687 7.09328C11.7604 7.09328 11.827 7.06661 11.8804 7.01328L12.6804 6.20661C13.3404 5.55328 13.6604 4.91994 13.6604 4.27994C13.667 3.61994 13.347 2.97994 12.6804 2.31994Z" fill="white"/><path d="M10.4056 7.68678C10.2122 7.59345 10.0256 7.50011 9.84558 7.39345C9.69891 7.30678 9.55891 7.21345 9.41891 7.11345C9.30558 7.04011 9.17224 6.93345 9.04558 6.82678C9.03224 6.82011 8.98558 6.78011 8.93224 6.72678C8.71224 6.54011 8.46558 6.30011 8.24558 6.03345C8.22558 6.02011 8.19224 5.97345 8.14558 5.91345C8.07891 5.83345 7.96558 5.70011 7.86558 5.54678C7.78558 5.44678 7.69224 5.30011 7.60558 5.15345C7.49891 4.97345 7.40558 4.79345 7.31224 4.60678C7.18987 4.34455 6.8457 4.26666 6.64108 4.47127L2.89224 8.22011C2.80558 8.30678 2.72558 8.47345 2.70558 8.58678L2.34558 11.1401C2.27891 11.5934 2.40558 12.0201 2.68558 12.3068C2.92558 12.5401 3.25891 12.6668 3.61891 12.6668C3.69891 12.6668 3.77891 12.6601 3.85891 12.6468L6.41891 12.2868C6.53891 12.2668 6.70558 12.1868 6.78558 12.1001L10.5406 8.34509C10.7411 8.14456 10.6658 7.79954 10.4056 7.68678Z" fill="white"/></g></svg>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="small my-2">12:52 PM</div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-start'>
                                            <div className='wchatBox bg-reject d-flex align-items-center gap-2'>
                                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                    <path d="M9.38469 7.26965L5.96868 1.33723C5.86973 1.16801 5.72821 1.02766 5.55818 0.930114C5.38816 0.832573 5.19556 0.78125 4.99954 0.78125C4.80352 0.78125 4.61092 0.832573 4.44089 0.930114C4.27086 1.02766 4.12934 1.16801 4.0304 1.33723L0.61438 7.26965C0.518372 7.43386 0.467773 7.62065 0.467773 7.81086C0.467773 8.00107 0.518372 8.18786 0.61438 8.35207C0.712227 8.52213 0.853556 8.66309 1.02387 8.7605C1.19417 8.85791 1.38733 8.90825 1.58352 8.90637H8.41555C8.61161 8.90811 8.80461 8.8577 8.97477 8.7603C9.14493 8.6629 9.28613 8.52201 9.38391 8.35207C9.48004 8.18793 9.53077 8.00118 9.53091 7.81097C9.53105 7.62075 9.48058 7.43393 9.38469 7.26965ZM8.57219 7.88293C8.55631 7.91 8.5334 7.93228 8.5059 7.94741C8.47839 7.96253 8.44731 7.96995 8.41594 7.96887H1.58352C1.55215 7.96995 1.52107 7.96253 1.49357 7.94741C1.46606 7.93228 1.44316 7.91 1.42727 7.88293C1.4138 7.86102 1.40666 7.8358 1.40666 7.81008C1.40666 7.78436 1.4138 7.75914 1.42727 7.73723L4.84329 1.80481C4.8602 1.77877 4.88336 1.75737 4.91064 1.74256C4.93793 1.72775 4.96849 1.71999 4.99954 1.71999C5.03059 1.71999 5.06114 1.72775 5.08843 1.74256C5.11572 1.75737 5.13887 1.77877 5.15579 1.80481L8.57141 7.73723C8.58501 7.75907 8.59227 7.78425 8.59241 7.80997C8.59255 7.83569 8.58555 7.86095 8.57219 7.88293ZM4.53079 5.31262V4.06262C4.53079 3.9383 4.58017 3.81907 4.66808 3.73116C4.75599 3.64325 4.87522 3.59387 4.99954 3.59387C5.12386 3.59387 5.24309 3.64325 5.33099 3.73116C5.4189 3.81907 5.46829 3.9383 5.46829 4.06262V5.31262C5.46829 5.43694 5.4189 5.55617 5.33099 5.64407C5.24309 5.73198 5.12386 5.78137 4.99954 5.78137C4.87522 5.78137 4.75599 5.73198 4.66808 5.64407C4.58017 5.55617 4.53079 5.43694 4.53079 5.31262ZM5.62454 6.87512C5.62454 6.99873 5.58788 7.11957 5.51921 7.22235C5.45053 7.32513 5.35292 7.40524 5.23871 7.45254C5.12451 7.49985 4.99884 7.51223 4.87761 7.48811C4.75637 7.46399 4.645 7.40447 4.5576 7.31706C4.47019 7.22965 4.41066 7.11829 4.38655 6.99705C4.36243 6.87581 4.37481 6.75014 4.42211 6.63594C4.46942 6.52174 4.54952 6.42413 4.65231 6.35545C4.75509 6.28677 4.87592 6.25012 4.99954 6.25012C5.1653 6.25012 5.32427 6.31597 5.44148 6.43318C5.55869 6.55039 5.62454 6.70936 5.62454 6.87512Z" fill="#E03C22"/>
                                                </svg>
                                                <span> Request Rejected! </span>
                                            </div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end'>
                                        <div className='bg-primary mb-2'>
                                            <span className="sub-text">Your Offer</span>
                                            <div className="text-heading-chat-box d-flex align-items-center gap-2">
                                                <h3 className="m-0 p-0">₦ 3,800</h3>
                                                <Button type="button" className=" bg-transparent p-0 m-0 border-0">
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M14 14.6667H2C1.72667 14.6667 1.5 14.4401 1.5 14.1667C1.5 13.8934 1.72667 13.6667 2 13.6667H14C14.2733 13.6667 14.5 13.8934 14.5 14.1667C14.5 14.4401 14.2733 14.6667 14 14.6667Z" fill="white"/><path d="M12.6804 2.31994C11.387 1.02661 10.1204 0.993275 8.79371 2.31994L7.98704 3.12661C7.92037 3.19328 7.89371 3.29994 7.92038 3.39328C8.42704 5.15994 9.84038 6.57328 11.607 7.07994C11.6337 7.08661 11.6604 7.09328 11.687 7.09328C11.7604 7.09328 11.827 7.06661 11.8804 7.01328L12.6804 6.20661C13.3404 5.55328 13.6604 4.91994 13.6604 4.27994C13.667 3.61994 13.347 2.97994 12.6804 2.31994Z" fill="white"/><path d="M10.4056 7.68678C10.2122 7.59345 10.0256 7.50011 9.84558 7.39345C9.69891 7.30678 9.55891 7.21345 9.41891 7.11345C9.30558 7.04011 9.17224 6.93345 9.04558 6.82678C9.03224 6.82011 8.98558 6.78011 8.93224 6.72678C8.71224 6.54011 8.46558 6.30011 8.24558 6.03345C8.22558 6.02011 8.19224 5.97345 8.14558 5.91345C8.07891 5.83345 7.96558 5.70011 7.86558 5.54678C7.78558 5.44678 7.69224 5.30011 7.60558 5.15345C7.49891 4.97345 7.40558 4.79345 7.31224 4.60678C7.18987 4.34455 6.8457 4.26666 6.64108 4.47127L2.89224 8.22011C2.80558 8.30678 2.72558 8.47345 2.70558 8.58678L2.34558 11.1401C2.27891 11.5934 2.40558 12.0201 2.68558 12.3068C2.92558 12.5401 3.25891 12.6668 3.61891 12.6668C3.69891 12.6668 3.77891 12.6601 3.85891 12.6468L6.41891 12.2868C6.53891 12.2668 6.70558 12.1868 6.78558 12.1001L10.5406 8.34509C10.7411 8.14456 10.6658 7.79954 10.4056 7.68678Z" fill="white"/></svg>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                             <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-start'>
                                            <div className='wchatBox bg-transaction'>
                                                <p className="mb-0 textPaid"> Paid You!! </p>
                                                <p className="mb-0 textTranx"> Transection id <span> #12345678907f </span> </p>
                                                <div className="text-heading-chat-box d-flex justify-content-between align-items-center gap-2 mt-2">
                                                    <h3 className="m-0 p-0">₦ 500</h3>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                        <path d="M14.1163 6.42625C13.8806 6.18 13.6369 5.92625 13.545 5.70312C13.46 5.49875 13.455 5.16 13.45 4.83187C13.4406 4.22187 13.4306 3.53062 12.95 3.05C12.4694 2.56937 11.7781 2.55937 11.1681 2.55C10.84 2.545 10.5013 2.54 10.2969 2.455C10.0744 2.36312 9.82 2.11937 9.57375 1.88375C9.1425 1.46937 8.6525 1 8 1C7.3475 1 6.85812 1.46937 6.42625 1.88375C6.18 2.11937 5.92625 2.36312 5.70312 2.455C5.5 2.54 5.16 2.545 4.83187 2.55C4.22187 2.55937 3.53062 2.56937 3.05 3.05C2.56937 3.53062 2.5625 4.22187 2.55 4.83187C2.545 5.16 2.54 5.49875 2.455 5.70312C2.36312 5.92562 2.11937 6.18 1.88375 6.42625C1.46937 6.8575 1 7.3475 1 8C1 8.6525 1.46937 9.14187 1.88375 9.57375C2.11937 9.82 2.36312 10.0737 2.455 10.2969C2.54 10.5013 2.545 10.84 2.55 11.1681C2.55937 11.7781 2.56937 12.4694 3.05 12.95C3.53062 13.4306 4.22187 13.4406 4.83187 13.45C5.16 13.455 5.49875 13.46 5.70312 13.545C5.92562 13.6369 6.18 13.8806 6.42625 14.1163C6.8575 14.5306 7.3475 15 8 15C8.6525 15 9.14187 14.5306 9.57375 14.1163C9.82 13.8806 10.0737 13.6369 10.2969 13.545C10.5013 13.46 10.84 13.455 11.1681 13.45C11.7781 13.4406 12.4694 13.4306 12.95 12.95C13.4306 12.4694 13.4406 11.7781 13.45 11.1681C13.455 10.84 13.46 10.5013 13.545 10.2969C13.6369 10.0744 13.8806 9.82 14.1163 9.57375C14.5306 9.1425 15 8.6525 15 8C15 7.3475 14.5306 6.85812 14.1163 6.42625ZM13.3944 8.88188C13.095 9.19438 12.785 9.5175 12.6206 9.91438C12.4631 10.2956 12.4563 10.7312 12.45 11.1531C12.4437 11.5906 12.4369 12.0487 12.2425 12.2425C12.0481 12.4363 11.5931 12.4437 11.1531 12.45C10.7312 12.4563 10.2956 12.4631 9.91438 12.6206C9.5175 12.785 9.19438 13.095 8.88188 13.3944C8.56938 13.6937 8.25 14 8 14C7.75 14 7.42812 13.6925 7.11812 13.3944C6.80813 13.0962 6.4825 12.785 6.08563 12.6206C5.70438 12.4631 5.26875 12.4563 4.84688 12.45C4.40938 12.4437 3.95125 12.4369 3.7575 12.2425C3.56375 12.0481 3.55625 11.5931 3.55 11.1531C3.54375 10.7312 3.53688 10.2956 3.37937 9.91438C3.215 9.5175 2.905 9.19438 2.60562 8.88188C2.30625 8.56938 2 8.25 2 8C2 7.75 2.3075 7.42812 2.60562 7.11812C2.90375 6.80813 3.215 6.4825 3.37937 6.08563C3.53688 5.70438 3.54375 5.26875 3.55 4.84688C3.55625 4.40938 3.56312 3.95125 3.7575 3.7575C3.95187 3.56375 4.40688 3.55625 4.84688 3.55C5.26875 3.54375 5.70438 3.53688 6.08563 3.37937C6.4825 3.215 6.80562 2.905 7.11812 2.60562C7.43062 2.30625 7.75 2 8 2C8.25 2 8.57188 2.3075 8.88188 2.60562C9.19188 2.90375 9.5175 3.215 9.91438 3.37937C10.2956 3.53688 10.7312 3.54375 11.1531 3.55C11.5906 3.55625 12.0487 3.56312 12.2425 3.7575C12.4363 3.95187 12.4437 4.40688 12.45 4.84688C12.4563 5.26875 12.4631 5.70438 12.6206 6.08563C12.785 6.4825 13.095 6.80562 13.3944 7.11812C13.6937 7.43062 14 7.75 14 8C14 8.25 13.6925 8.57188 13.3944 8.88188ZM10.8538 6.14625C10.9002 6.19269 10.9371 6.24783 10.9623 6.30853C10.9874 6.36923 11.0004 6.43429 11.0004 6.5C11.0004 6.56571 10.9874 6.63077 10.9623 6.69147C10.9371 6.75217 10.9002 6.80731 10.8538 6.85375L7.35375 10.3538C7.30731 10.4002 7.25217 10.4371 7.19147 10.4623C7.13077 10.4874 7.06571 10.5004 7 10.5004C6.93429 10.5004 6.86923 10.4874 6.80853 10.4623C6.74783 10.4371 6.69269 10.4002 6.64625 10.3538L5.14625 8.85375C5.05243 8.75993 4.99972 8.63268 4.99972 8.5C4.99972 8.36732 5.05243 8.24007 5.14625 8.14625C5.24007 8.05243 5.36732 7.99972 5.5 7.99972C5.63268 7.99972 5.75993 8.05243 5.85375 8.14625L7 9.29313L10.1462 6.14625C10.1927 6.09976 10.2478 6.06288 10.3085 6.03772C10.3692 6.01256 10.4343 5.99961 10.5 5.99961C10.5657 5.99961 10.6308 6.01256 10.6915 6.03772C10.7522 6.06288 10.8073 6.09976 10.8538 6.14625Z" fill="#3D3D3D"/>
                                                    </svg> 
                                                </div>
                                            </div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='d-flex mb-1'>
                                <div className='flex-grow-1'>
                                    <div className='w-100'>
                                        <div className='d-flex flex-column align-items-start'>
                                            <div className="d-flex align-items-end btn-with-text-box gap-2 flex-wrap flex-md-nowrap">
                                                <div className='bg-light '>
                                                    <div className="text-box-price-box">
                                                        <span className="sub-text">Your Offer</span>
                                                        <div className="text-heading-chat-box d-flex align-items-center gap-2">
                                                            <h3 className="m-0 p-0">₦ 4,200</h3>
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
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M13.0306 11.9695C13.1715 12.1104 13.2506 12.3015 13.2506 12.5007C13.2506 12.7 13.1715 12.8911 13.0306 13.032C12.8897 13.1729 12.6986 13.252 12.4993 13.252C12.3001 13.252 12.109 13.1729 11.9681 13.032L7.99997 9.06261L4.0306 13.0307C3.8897 13.1716 3.69861 13.2508 3.49935 13.2508C3.30009 13.2508 3.10899 13.1716 2.9681 13.0307C2.8272 12.8898 2.74805 12.6987 2.74805 12.4995C2.74805 12.3002 2.8272 12.1091 2.9681 11.9682L6.93747 8.00011L2.96935 4.03073C2.82845 3.88984 2.7493 3.69874 2.7493 3.49948C2.7493 3.30023 2.82845 3.10913 2.96935 2.96823C3.11024 2.82734 3.30134 2.74818 3.5006 2.74818C3.69986 2.74818 3.89095 2.82734 4.03185 2.96823L7.99997 6.93761L11.9693 2.96761C12.1102 2.82671 12.3013 2.74756 12.5006 2.74756C12.6999 2.74756 12.891 2.82671 13.0318 2.96761C13.1727 3.10851 13.2519 3.2996 13.2519 3.49886C13.2519 3.69812 13.1727 3.88921 13.0318 4.03011L9.06247 8.00011L13.0306 11.9695Z" fill="white"/>
                                                            </svg>
                                                            <span>Reject</span>
                                                        </Button>
                                                    </li>
                                               </ul>
                                            </div>
                                            <div className="small my-2">12:54 PM</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='d-flex justify-content-end text-end mb-1'>
                                <div className='w-100'>
                                    <div className='d-flex flex-column align-items-end text-left'>
                                        <div className="sendchatBox bg-transaction mb-2">
                                            <p className="mb-0 textPaid"> Transection Successful! </p>
                                            <p className="mb-0 textTranx"> Transection id <span> #12345678907f </span> </p>
                                            <div className="text-heading-chat-box d-flex justify-content-between align-items-center gap-2 mt-2">
                                                <h3 className="m-0 p-0">₦ 500</h3>
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <path d="M14.1163 6.42625C13.8806 6.18 13.6369 5.92625 13.545 5.70312C13.46 5.49875 13.455 5.16 13.45 4.83187C13.4406 4.22187 13.4306 3.53062 12.95 3.05C12.4694 2.56937 11.7781 2.55937 11.1681 2.55C10.84 2.545 10.5013 2.54 10.2969 2.455C10.0744 2.36312 9.82 2.11937 9.57375 1.88375C9.1425 1.46937 8.6525 1 8 1C7.3475 1 6.85812 1.46937 6.42625 1.88375C6.18 2.11937 5.92625 2.36312 5.70312 2.455C5.5 2.54 5.16 2.545 4.83187 2.55C4.22187 2.55937 3.53062 2.56937 3.05 3.05C2.56937 3.53062 2.5625 4.22187 2.55 4.83187C2.545 5.16 2.54 5.49875 2.455 5.70312C2.36312 5.92562 2.11937 6.18 1.88375 6.42625C1.46937 6.8575 1 7.3475 1 8C1 8.6525 1.46937 9.14187 1.88375 9.57375C2.11937 9.82 2.36312 10.0737 2.455 10.2969C2.54 10.5013 2.545 10.84 2.55 11.1681C2.55937 11.7781 2.56937 12.4694 3.05 12.95C3.53062 13.4306 4.22187 13.4406 4.83187 13.45C5.16 13.455 5.49875 13.46 5.70312 13.545C5.92562 13.6369 6.18 13.8806 6.42625 14.1163C6.8575 14.5306 7.3475 15 8 15C8.6525 15 9.14187 14.5306 9.57375 14.1163C9.82 13.8806 10.0737 13.6369 10.2969 13.545C10.5013 13.46 10.84 13.455 11.1681 13.45C11.7781 13.4406 12.4694 13.4306 12.95 12.95C13.4306 12.4694 13.4406 11.7781 13.45 11.1681C13.455 10.84 13.46 10.5013 13.545 10.2969C13.6369 10.0744 13.8806 9.82 14.1163 9.57375C14.5306 9.1425 15 8.6525 15 8C15 7.3475 14.5306 6.85812 14.1163 6.42625ZM13.3944 8.88188C13.095 9.19438 12.785 9.5175 12.6206 9.91438C12.4631 10.2956 12.4563 10.7312 12.45 11.1531C12.4437 11.5906 12.4369 12.0487 12.2425 12.2425C12.0481 12.4363 11.5931 12.4437 11.1531 12.45C10.7312 12.4563 10.2956 12.4631 9.91438 12.6206C9.5175 12.785 9.19438 13.095 8.88188 13.3944C8.56938 13.6937 8.25 14 8 14C7.75 14 7.42812 13.6925 7.11812 13.3944C6.80813 13.0962 6.4825 12.785 6.08563 12.6206C5.70438 12.4631 5.26875 12.4563 4.84688 12.45C4.40938 12.4437 3.95125 12.4369 3.7575 12.2425C3.56375 12.0481 3.55625 11.5931 3.55 11.1531C3.54375 10.7312 3.53688 10.2956 3.37937 9.91438C3.215 9.5175 2.905 9.19438 2.60562 8.88188C2.30625 8.56938 2 8.25 2 8C2 7.75 2.3075 7.42812 2.60562 7.11812C2.90375 6.80813 3.215 6.4825 3.37937 6.08563C3.53688 5.70438 3.54375 5.26875 3.55 4.84688C3.55625 4.40938 3.56312 3.95125 3.7575 3.7575C3.95187 3.56375 4.40688 3.55625 4.84688 3.55C5.26875 3.54375 5.70438 3.53688 6.08563 3.37937C6.4825 3.215 6.80562 2.905 7.11812 2.60562C7.43062 2.30625 7.75 2 8 2C8.25 2 8.57188 2.3075 8.88188 2.60562C9.19188 2.90375 9.5175 3.215 9.91438 3.37937C10.2956 3.53688 10.7312 3.54375 11.1531 3.55C11.5906 3.55625 12.0487 3.56312 12.2425 3.7575C12.4363 3.95187 12.4437 4.40688 12.45 4.84688C12.4563 5.26875 12.4631 5.70438 12.6206 6.08563C12.785 6.4825 13.095 6.80562 13.3944 7.11812C13.6937 7.43062 14 7.75 14 8C14 8.25 13.6925 8.57188 13.3944 8.88188ZM10.8538 6.14625C10.9002 6.19269 10.9371 6.24783 10.9623 6.30853C10.9874 6.36923 11.0004 6.43429 11.0004 6.5C11.0004 6.56571 10.9874 6.63077 10.9623 6.69147C10.9371 6.75217 10.9002 6.80731 10.8538 6.85375L7.35375 10.3538C7.30731 10.4002 7.25217 10.4371 7.19147 10.4623C7.13077 10.4874 7.06571 10.5004 7 10.5004C6.93429 10.5004 6.86923 10.4874 6.80853 10.4623C6.74783 10.4371 6.69269 10.4002 6.64625 10.3538L5.14625 8.85375C5.05243 8.75993 4.99972 8.63268 4.99972 8.5C4.99972 8.36732 5.05243 8.24007 5.14625 8.14625C5.24007 8.05243 5.36732 7.99972 5.5 7.99972C5.63268 7.99972 5.75993 8.05243 5.85375 8.14625L7 9.29313L10.1462 6.14625C10.1927 6.09976 10.2478 6.06288 10.3085 6.03772C10.3692 6.01256 10.4343 5.99961 10.5 5.99961C10.5657 5.99961 10.6308 6.01256 10.6915 6.03772C10.7522 6.06288 10.8073 6.09976 10.8538 6.14625Z" fill="#3D3D3D"/>
                                                </svg> 
                                            </div>
                                        </div>
                                        <div className='wchatBox bg-primary'>
                                            <h4 className="d-flex align-items-center gap-2"> 
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M7.99844 15.9983C3.59133 15.9983 0 12.4164 0 7.99991C0 3.59279 3.59133 0.00146484 7.99844 0.00146484C12.4149 0.00146484 15.9969 3.59279 15.9969 7.99991C15.9969 12.4164 12.4149 15.9983 7.99844 15.9983Z" fill="#FFDE50"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M7.8125 0.0102539H8.18757V1.9325C8.18757 2.1763 7.8125 2.1763 7.8125 1.9325V0.0102539Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M13.5214 2.21436C13.6152 2.30812 13.6995 2.39252 13.7839 2.48628L12.4243 3.84592C12.2555 4.01471 11.9836 3.76153 12.1617 3.58337L13.5214 2.21436Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M15.9989 7.81201V8.18709H14.0766C13.8234 8.18709 13.8234 7.81201 14.0766 7.81201H15.9989Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M13.7851 13.5224C13.7007 13.6161 13.6163 13.7005 13.5226 13.7849L12.1629 12.4253C11.9848 12.2565 12.2473 11.9846 12.4255 12.1627L13.7851 13.5224Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M8.00004 15.9979C7.94378 15.9979 7.87814 15.9979 7.8125 15.9979V14.0756C7.8125 13.8224 8.18757 13.8224 8.18757 14.0756V15.9979C8.13131 15.9979 8.06567 15.9979 8.00004 15.9979Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M2.48677 13.7846C2.393 13.7002 2.30861 13.6158 2.21484 13.5221L3.57448 12.1624C3.75264 11.9843 4.0152 12.2468 3.84641 12.425L2.48677 13.7846Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M0.0117188 8.18709V7.81201H1.93397C2.17777 7.81201 2.17777 8.18709 1.93397 8.18709H0.0117188Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M2.21484 2.48628L2.48677 2.21436L3.84641 3.58337C4.02457 3.75216 3.75264 4.01471 3.58386 3.84592L2.21484 2.48628Z" fill="#FAA300"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M7.99849 14.2647C4.54781 14.2647 1.74414 11.4516 1.74414 8.00093C1.74414 4.55026 4.54781 1.74658 7.99849 1.74658C11.4492 1.74658 14.2622 4.55026 14.2622 8.00093C14.2622 11.4516 11.4492 14.2647 7.99849 14.2647Z" fill="#FFBD00"/>
                                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M10.4001 11.8916C10.297 11.8916 8.2716 10.7382 7.99967 10.5882L5.69297 11.8634C5.55232 11.9384 5.38353 11.8165 5.41166 11.6665L5.90864 9.06913L3.98638 7.26878C3.87386 7.15626 3.9395 6.96872 4.08953 6.94059L6.71504 6.6124L7.83089 4.23069C7.9059 4.08066 8.10281 4.08066 8.17783 4.23069L9.29367 6.6124L11.9192 6.94059C12.0786 6.96872 12.1349 7.15626 12.0223 7.26878L10.0907 9.06913L10.5877 11.6665C10.6158 11.779 10.522 11.8916 10.4001 11.8916Z" fill="#FFEA94"/>
                                                </svg>    
                                                100
                                            </h4>
                                            <div className="wrewarPoints">
                                                <h5> Reward Points <span> Earned </span> </h5>
                                                <p> You’ve earned Reward Points for this transection. </p>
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