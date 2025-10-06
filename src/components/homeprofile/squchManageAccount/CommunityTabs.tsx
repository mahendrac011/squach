import React, {useState} from 'react';
import Link from "next/link";
import Image from "next/image";
import { Button, Form, Tab, Tabs } from "react-bootstrap";
import '../../../app/flags.css';
import Social1 from "../../../../public/images/001-facebook-app-symbol.svg";
import Social2 from "../../../../public/images/002-instagram.svg";
import Social3 from "../../../../public/images/003-linkedin.svg";
import Social4 from "../../../../public/images/004-social.svg";
import Social5 from "../../../../public/images/008-twitter.svg";
import InterestModal from './InterestModal';
import SelectPlatformModal from './SelectPlatformModal';


const CommunityTabs = () => {
    const socialMedia = [
        { icon: Social1, placeholder: 'http://www.facebook.com' },
        { icon: Social2, placeholder: 'http://www.instagram.com' },
        { icon: Social3, placeholder: 'http://www.youtube.com' },
        { icon: Social4, placeholder: 'http://www.linkedin.com' },
        { icon: Social5, placeholder: 'http://www.x.com' },
    ];
     const [showPromoChange, showaddInterests] = useState(false);
     const [showPlatform, showManagePlatform] = useState(false);
    return (
        <>
            <div className="card-box tabs-booking tabs-community">
                <div className="inner-tabs-booking-box">
                    <div className="container">
                        <div className="col-md-12 mb-3 mb-lg-4">
                            <Form.Group className="mb-4" controlId="profileBio">
                                <Form.Label className="fw-medium mb-2">Profile Bio</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={5}
                                    defaultValue={`As A Passionate Community Builder And Event Organizer, I Create Spaces Where Real Conversations Spark Lasting Relationships. Whether It's A Casual Meetup Or A Curated Networking Event, My Goal Is To Connect Like-Minded People, Foster Collaboration, And Build A Thriving, Inclusive Community.`}
                                    className='bg-transparent' disabled />
                            </Form.Group>
                        </div>
                        <div className='col-md-12'>
                            <div className="form-group mb-24">
                                <Form.Label>Profile Type</Form.Label>
                                <Form.Select aria-label="Default select example">
                                    <option>Organiser</option>
                                    <option value="1">Organiser</option>
                                    <option value="2">Organiser</option>
                                </Form.Select>
                            </div>
                        </div>

                        <div className="col-md-12 mb-3 mb-lg-4">
                            <Form.Group className="mb-4" controlId="profileBio">
                                <Form.Label className="fw-medium mb-2">My Interest</Form.Label>
                                <div className="booking-box">
                                    <div className="booking-bottom">
                                        <ul className="d-flex items-center flex-wrap gap-md-2 gap-1 p-0 m-0">
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#SocialVibes</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#MeetAndMingle</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#SoundOn</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#GoodTimesTogether</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#GameOn</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#LiveBeats</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#LiveVibes</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#MusicMoodOn</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#CommunityFun</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primery d-flex items-center gap-2">
                                                    <span>#FriendsGamesBeats</span>
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href="" className="btn btn-primary btn-light add-more-btn d-flex items-center gap-2" onClick={() => showaddInterests(true)}>
                                                    <span>+ Add More</span>
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </Form.Group>
                        </div>
                        <div className="col-md-12 mb-3 mb-lg-4">
                            <Form.Group className="mb-4" controlId="profileBio">
                                <Form.Label className="fw-medium mb-2">Social Links</Form.Label>
                                <div className="booking-box">

                                    <div className="social-links-section">
                                        {socialMedia.map((item, idx) => (
                                            <div className="d-flex align-items-center border rounded-3 px-3 py-3 mb-3" key={idx}>
                                                <Image src={item.icon} alt="icon" width={20} height={20} className="me-3" />
                                                <Form.Control
                                                    type="text"
                                                    placeholder={item.placeholder}
                                                    className="border-0 shadow-none ps-0"
                                                    disabled />
                                            </div>
                                        ))}
                                        <button className="btn btn-primary btn-light add-more-btn text-purple" onClick={() => showManagePlatform(true)}>
                                            Manage Links
                                        </button>
                                    </div>

                                </div>

                            </Form.Group>
                        </div>
                                    {/* Button */}
                        <div className="footer-step-form d-flex justify-content-end mt-3">
                            <Button className="btn btn-secondary">
                                Save Preference
                            </Button>
                        </div>
                    </div>
                </div>

            </div>
              <InterestModal show={showPromoChange} handleClose={() => showaddInterests(false)} />
                <SelectPlatformModal show={showPlatform} handleClose={() => showManagePlatform(false)} />
        </>
    )

}

export default CommunityTabs