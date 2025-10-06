"use client";
import React, { useState } from 'react'
import { Button } from 'react-bootstrap'
import WriteYourStoryModal from './WriteYourStoryModal'
import InsertImagesModal from './InsertImagesModal';
import CreatePollModal from './CreatePollModal';
import SetPrivacyModal from './SetPrivacyModal';
import AddLocationModal from './AddLocationModal';
import TagPeoplesModal from './TagPeoplesModal';

const MenuTabs = () => {  
    const [showThread, setShowThread] = useState(false);
    const [showImages, setShowImages] = useState(false);
    const [showCreatePoll, setShowCreatePoll] = useState(false);
    const [showPrivacy, setShowPrivacy] = useState(false);
    const [showLocation, setShowLocation] = useState(false);
    const [showPeoples, setShowPeoples] = useState(false);

    const handleThread = () => {
        setShowThread(true);
    };
    const handleImages = () => {
        setShowImages(true);
    };
    const handleCreatePoll = () => {
        setShowCreatePoll(true);
    };
    const handleLocation = () => {
        setShowLocation(true);
    };
    const handlePrivacy = () => {
        setShowPrivacy(true);
    };
    const handlePeoples = () => {
        setShowPeoples(true);
    };
    
    const handleCloseAll = () => {
        setShowThread(false);
        setShowImages(false);
        setShowCreatePoll(false);
        setShowPrivacy(false);
        setShowLocation(false);
        setShowPeoples(false);
    };



  return (
    <div className='discussion-menu-tabs-sec'>
        <div className='box-card'>
            <p className='m-0 p-0'>Thread Options</p>
            <ul className='p-0 m-0 list-unstyled'>
                <li>
                    <Button type='button' className='btn btn-border d-flex align-items-center justify-content-between gap-2 w-100 bg-transparent' onClick={handleThread} >
                        <span>Write your Thread</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.7594 5.73184L14.268 2.24122C14.1519 2.12511 14.0141 2.03301 13.8624 1.97018C13.7107 1.90734 13.5482 1.875 13.384 1.875C13.2198 1.875 13.0572 1.90734 12.9056 1.97018C12.7539 2.03301 12.6161 2.12511 12.5 2.24122L2.86641 11.8748C2.74983 11.9905 2.65741 12.1281 2.59451 12.2798C2.5316 12.4315 2.49948 12.5942 2.50001 12.7584V16.2498C2.50001 16.5813 2.6317 16.8993 2.86612 17.1337C3.10054 17.3681 3.41849 17.4998 3.75001 17.4998H16.875C17.0408 17.4998 17.1997 17.434 17.3169 17.3168C17.4342 17.1995 17.5 17.0406 17.5 16.8748C17.5 16.7091 17.4342 16.5501 17.3169 16.4329C17.1997 16.3157 17.0408 16.2498 16.875 16.2498H9.00938L17.7594 7.49981C17.8755 7.38373 17.9676 7.24592 18.0304 7.09425C18.0933 6.94257 18.1256 6.78 18.1256 6.61583C18.1256 6.45165 18.0933 6.28908 18.0304 6.13741C17.9676 5.98573 17.8755 5.84792 17.7594 5.73184ZM10.625 5.8834L11.9289 7.18731L5.31251 13.8037L4.0086 12.4998L10.625 5.8834ZM3.75001 16.2498V14.0084L5.99141 16.2498H3.75001ZM7.50001 15.9912L6.19688 14.6873L12.8125 8.0709L14.1164 9.37481L7.50001 15.9912ZM15 8.49122L11.5094 4.99981L13.3844 3.12481L16.875 6.61622L15 8.49122Z" fill="#262626"/></svg>
                    </Button>
                </li>
                <li>
                    <Button type='button' className='btn btn-border d-flex align-items-center justify-content-between gap-2 w-100 bg-transparent'  onClick={handleImages} >
                        <span>Insert Images</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.875 3.125H3.125C2.79348 3.125 2.47554 3.2567 2.24112 3.49112C2.0067 3.72554 1.875 4.04348 1.875 4.375V15.625C1.875 15.9565 2.0067 16.2745 2.24112 16.5089C2.47554 16.7433 2.79348 16.875 3.125 16.875H16.875C17.2065 16.875 17.5245 16.7433 17.7589 16.5089C17.9933 16.2745 18.125 15.9565 18.125 15.625V4.375C18.125 4.04348 17.9933 3.72554 17.7589 3.49112C17.5245 3.2567 17.2065 3.125 16.875 3.125ZM16.875 4.375V12.4023L14.8383 10.3664C14.7222 10.2503 14.5844 10.1582 14.4327 10.0954C14.281 10.0325 14.1185 10.0002 13.9543 10.0002C13.7901 10.0002 13.6276 10.0325 13.4759 10.0954C13.3242 10.1582 13.1864 10.2503 13.0703 10.3664L11.5078 11.9289L8.07031 8.49141C7.83592 8.25716 7.5181 8.12558 7.18672 8.12558C6.85534 8.12558 6.53752 8.25716 6.30312 8.49141L3.125 11.6695V4.375H16.875ZM3.125 13.4375L7.1875 9.375L13.4375 15.625H3.125V13.4375ZM16.875 15.625H15.2055L12.393 12.8125L13.9555 11.25L16.875 14.1703V15.625ZM11.25 7.8125C11.25 7.62708 11.305 7.44582 11.408 7.29165C11.511 7.13748 11.6574 7.01732 11.8287 6.94636C12 6.87541 12.1885 6.85684 12.3704 6.89301C12.5523 6.92919 12.7193 7.01848 12.8504 7.14959C12.9815 7.2807 13.0708 7.44775 13.107 7.6296C13.1432 7.81146 13.1246 7.99996 13.0536 8.17127C12.9827 8.34257 12.8625 8.48899 12.7083 8.592C12.5542 8.69502 12.3729 8.75 12.1875 8.75C11.9389 8.75 11.7004 8.65123 11.5246 8.47541C11.3488 8.2996 11.25 8.06114 11.25 7.8125Z" fill="#262626"/></svg>
                    </Button>
                </li>
                <li>
                    <Button type='button' className='btn btn-border d-flex align-items-center justify-content-between gap-2 w-100 bg-transparent' onClick={handleCreatePoll} >
                        <span>Create A poll</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M17.5 15.625H16.875V3.125C16.875 2.95924 16.8092 2.80027 16.6919 2.68306C16.5747 2.56585 16.4158 2.5 16.25 2.5H11.875C11.7092 2.5 11.5503 2.56585 11.4331 2.68306C11.3158 2.80027 11.25 2.95924 11.25 3.125V6.25H7.5C7.33424 6.25 7.17527 6.31585 7.05806 6.43306C6.94085 6.55027 6.875 6.70924 6.875 6.875V10H3.75C3.58424 10 3.42527 10.0658 3.30806 10.1831C3.19085 10.3003 3.125 10.4592 3.125 10.625V15.625H2.5C2.33424 15.625 2.17527 15.6908 2.05806 15.8081C1.94085 15.9253 1.875 16.0842 1.875 16.25C1.875 16.4158 1.94085 16.5747 2.05806 16.6919C2.17527 16.8092 2.33424 16.875 2.5 16.875H17.5C17.6658 16.875 17.8247 16.8092 17.9419 16.6919C18.0592 16.5747 18.125 16.4158 18.125 16.25C18.125 16.0842 18.0592 15.9253 17.9419 15.8081C17.8247 15.6908 17.6658 15.625 17.5 15.625ZM12.5 3.75H15.625V15.625H12.5V3.75ZM8.125 7.5H11.25V15.625H8.125V7.5ZM4.375 11.25H6.875V15.625H4.375V11.25Z" fill="#262626"/></svg>
                    </Button>
                </li>
                <li>
                    <Button type='button' className='btn btn-border d-flex align-items-center justify-content-between gap-2 w-100 bg-transparent'>
                        <span>Add link</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.4922 14.5832H13.7505C16.2672 14.5832 18.3339 12.5248 18.3339 9.99984C18.3339 7.48317 16.2755 5.4165 13.7505 5.4165H12.4922" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5013 5.4165H6.2513C3.7263 5.4165 1.66797 7.47484 1.66797 9.99984C1.66797 12.5165 3.7263 14.5832 6.2513 14.5832H7.5013" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.66797 10H13.3346" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </Button>
                </li>
                <li>
                    <Button type='button' className='btn btn-border d-flex align-items-center justify-content-between gap-2 w-100 bg-transparent' onClick={handleLocation}>
                        <span>Add location</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.99844 11.1917C11.4344 11.1917 12.5984 10.0276 12.5984 8.5917C12.5984 7.15576 11.4344 5.9917 9.99844 5.9917C8.5625 5.9917 7.39844 7.15576 7.39844 8.5917C7.39844 10.0276 8.5625 11.1917 9.99844 11.1917Z" stroke="#3D3D3D" stroke-width="1.5"/><path d="M3.0148 7.07484C4.65646 -0.141827 15.3481 -0.133494 16.9815 7.08317C17.9398 11.3165 15.3065 14.8998 12.9981 17.1165C11.3231 18.7332 8.67313 18.7332 6.9898 17.1165C4.6898 14.8998 2.05646 11.3082 3.0148 7.07484Z" stroke="#3D3D3D" stroke-width="1.5"/></svg>
                    </Button>
                </li>
                <li>
                    <Button type='button' className='btn btn-border d-flex align-items-center justify-content-between gap-2 w-100 bg-transparent' onClick={handlePeoples}>
                        <span>Tag people</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_15955_122809)"><path d="M3.94119 13.4475C2.65369 12.1592 2.00952 11.5159 1.77036 10.68C1.53036 9.84421 1.73536 8.95671 2.14536 7.18254L2.38119 6.15921C2.72536 4.66588 2.89786 3.91921 3.40869 3.40754C3.91952 2.89588 4.66702 2.72421 6.16036 2.38004L7.18369 2.14338C8.95869 1.73421 9.84536 1.52921 10.6812 1.76838C11.517 2.00838 12.1604 2.65254 13.4479 3.94004L14.9729 5.46504C17.2154 7.70671 18.3345 8.82671 18.3345 10.2184C18.3345 11.6109 17.2145 12.7309 14.9737 14.9717C12.732 17.2134 11.612 18.3334 10.2195 18.3334C8.82786 18.3334 7.70702 17.2134 5.46619 14.9725L3.94119 13.4475Z" stroke="#3D3D3D" stroke-width="1.5"/><path d="M8.35194 8.57792C9.00281 7.92705 9.00281 6.87178 8.35194 6.2209C7.70107 5.57003 6.64579 5.57003 5.99492 6.2209C5.34404 6.87178 5.34404 7.92705 5.99492 8.57793C6.64579 9.2288 7.70107 9.2288 8.35194 8.57792Z" stroke="#3D3D3D" stroke-width="1.5"/><path d="M9.62109 15.4168L15.4369 9.6001" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round"/></g><defs><clipPath id="clip0_15955_122809"><rect width="20" height="20" fill="white"/></clipPath></defs></svg>
                    </Button>
                </li>
                <li>
                    <Button type='button' className='btn btn-border d-flex align-items-center justify-content-between gap-2 w-100 bg-transparent'  onClick={handlePrivacy} >
                        <span>Privacy Setting</span>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.9987 14.1665C10.2348 14.1665 10.4329 14.0865 10.5929 13.9265C10.7529 13.7665 10.8326 13.5687 10.832 13.3332V9.99984C10.832 9.76373 10.752 9.56595 10.592 9.4065C10.432 9.24706 10.2343 9.16706 9.9987 9.1665C9.76314 9.16595 9.56536 9.24595 9.40536 9.4065C9.24536 9.56706 9.16536 9.76484 9.16536 9.99984V13.3332C9.16536 13.5693 9.24536 13.7673 9.40536 13.9273C9.56536 14.0873 9.76314 14.1671 9.9987 14.1665ZM9.9987 7.49984C10.2348 7.49984 10.4329 7.41984 10.5929 7.25984C10.7529 7.09984 10.8326 6.90206 10.832 6.6665C10.8315 6.43095 10.7515 6.23317 10.592 6.07317C10.4326 5.91317 10.2348 5.83317 9.9987 5.83317C9.76259 5.83317 9.56481 5.91317 9.40536 6.07317C9.24592 6.23317 9.16592 6.43095 9.16536 6.6665C9.16481 6.90206 9.24481 7.10012 9.40536 7.26067C9.56592 7.42123 9.7637 7.50095 9.9987 7.49984ZM9.9987 18.2498C9.90148 18.2498 9.8112 18.2429 9.72786 18.229C9.64453 18.2151 9.5612 18.1943 9.47786 18.1665C7.60286 17.5415 6.10981 16.3851 4.9987 14.6973C3.88759 13.0096 3.33203 11.1937 3.33203 9.24984V5.31234C3.33203 4.96512 3.43286 4.65262 3.63453 4.37484C3.8362 4.09706 4.09648 3.89567 4.41536 3.77067L9.41536 1.89567C9.60981 1.82623 9.80425 1.7915 9.9987 1.7915C10.1931 1.7915 10.3876 1.82623 10.582 1.89567L15.582 3.77067C15.9015 3.89567 16.162 4.09706 16.3637 4.37484C16.5654 4.65262 16.6659 4.96512 16.6654 5.31234V9.24984C16.6654 11.1943 16.1098 13.0104 14.9987 14.6982C13.8876 16.386 12.3945 17.5421 10.5195 18.1665C10.4362 18.1943 10.3529 18.2151 10.2695 18.229C10.1862 18.2429 10.0959 18.2498 9.9987 18.2498ZM9.9987 16.5832C11.4431 16.1248 12.6376 15.2082 13.582 13.8332C14.5265 12.4582 14.9987 10.9304 14.9987 9.24984V5.31234L9.9987 3.43734L4.9987 5.31234V9.24984C4.9987 10.9304 5.47092 12.4582 6.41536 13.8332C7.35981 15.2082 8.55425 16.1248 9.9987 16.5832Z" fill="#3D3D3D"/></svg>
                    </Button>
                </li>
            </ul>
        </div>
        <WriteYourStoryModal show={showThread} handleClose={handleCloseAll} />
        <InsertImagesModal show={showImages} handleClose={handleCloseAll} />
        <CreatePollModal show={showCreatePoll} handleClose={handleCloseAll} />
        <SetPrivacyModal show={showPrivacy} handleClose={handleCloseAll} />
        <AddLocationModal show={showLocation} handleClose={handleCloseAll} />
        <TagPeoplesModal show={showPeoples} handleClose={handleCloseAll} />
    </div>
  )
}

export default MenuTabs