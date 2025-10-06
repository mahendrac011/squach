import Link from 'next/link'
import React, { useRef, useState } from 'react'
import { Form } from 'react-bootstrap'

const BasicInfo = () => {
    
    const inputRef = useRef<HTMLInputElement>(null);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);

    const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) setUploadedFile(file);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file);
    };

    const triggerUpload = () => {
    inputRef.current?.click();
    };

  return (
    <div className='basic-info-sec form-box-sec bg-gray'>
        <div className='inner-info-sec'>
            <Form className='position-relative'>    
                <div className='row'> 
                    <div className='col-md-7'>
                        <div className='left-box row'>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Event Title <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                                    <Form.Control type="text" placeholder="Enter Group name here"  aria-label="Enter Group name here" />
                                </div>
                            </div> 
                            <div className='col-md-6'>
                                <div className="form-group mb-24">
                                    <Form.Label >Event Privacy</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Privet (Only invited can join)</option>
                                        <option value="1">Privet (Only invited can join)</option>
                                        <option value="2">Privet (Only invited can join)</option>
                                    </Form.Select>
                                </div>
                            </div>   
                            <div className='col-md-6'>
                                <div className="form-group mb-24">
                                    <Form.Label>Event Catrgory</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Country Music </option>
                                        <option value="1">Country Music 1</option>
                                        <option value="2">Country Music 2</option>
                                    </Form.Select>
                                </div>
                            </div>
                            <div className='col-lg-4 col-md-6'>  
                                <div className="form-group mb-24 border-box-upload">
                                    <Form.Label className='d-block'>Upload Event Images</Form.Label>
                                    <div onClick={triggerUpload}
                                    onDrop={handleDrop}
                                    onDragOver={(e) => e.preventDefault()}
                                    className="border-upload text-center d-flex align-items-center border-0 justify-content-center"
                                    style={{
                                        height: '120px',
                                        width: '100%',
                                        aspectRatio: '3 / 1',
                                        cursor: 'pointer',
                                    }}
                                    >
                                    <div className="text-muted small">
                                        <div className="fs-4 mb-2">
                                            <svg width="28" height="27" viewBox="0 0 28 27" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.0005 2.34961C11.7819 2.34961 9.61317 3.00749 7.7685 4.24006C5.92383 5.47263 4.48608 7.22453 3.63707 9.27422C2.78806 11.3239 2.56592 13.5793 2.99874 15.7553C3.43157 17.9312 4.49991 19.9299 6.06867 21.4987C7.63743 23.0674 9.63616 24.1358 11.8121 24.5686C13.988 25.0014 16.2435 24.7793 18.2931 23.9303C20.3428 23.0813 22.0947 21.6435 23.3273 19.7989C24.5599 17.9542 25.2177 15.7854 25.2177 13.5669C25.2144 10.5929 24.0316 7.74165 21.9286 5.63872C19.8257 3.53578 16.9745 2.35291 14.0005 2.34961ZM14.0005 22.2914C12.2749 22.2914 10.5881 21.7797 9.15338 20.8211C7.71864 19.8624 6.60039 18.4998 5.94005 16.9056C5.27971 15.3114 5.10694 13.5572 5.44357 11.8648C5.78021 10.1724 6.61114 8.61784 7.83129 7.3977C9.05144 6.17755 10.606 5.34661 12.2984 5.00998C13.9908 4.67334 15.745 4.84611 17.3392 5.50645C18.9334 6.16679 20.296 7.28504 21.2547 8.71978C22.2133 10.1545 22.725 11.8413 22.725 13.5669C22.7225 15.88 21.8026 18.0977 20.1669 19.7333C18.5313 21.369 16.3136 22.2889 14.0005 22.2914ZM19.4014 13.5669C19.4014 13.8974 19.2701 14.2145 19.0363 14.4482C18.8026 14.6819 18.4856 14.8132 18.155 14.8132H15.2468V17.7214C15.2468 18.052 15.1155 18.369 14.8818 18.6027C14.6481 18.8365 14.331 18.9678 14.0005 18.9678C13.6699 18.9678 13.3529 18.8365 13.1192 18.6027C12.8854 18.369 12.7541 18.052 12.7541 17.7214V14.8132H9.84593C9.51538 14.8132 9.19836 14.6819 8.96462 14.4482C8.73088 14.2145 8.59957 13.8974 8.59957 13.5669C8.59957 13.2363 8.73088 12.9193 8.96462 12.6856C9.19836 12.4518 9.51538 12.3205 9.84593 12.3205H12.7541V9.41233C12.7541 9.08178 12.8854 8.76476 13.1192 8.53102C13.3529 8.29728 13.6699 8.16597 14.0005 8.16597C14.331 8.16597 14.6481 8.29728 14.8818 8.53102C15.1155 8.76476 15.2468 9.08178 15.2468 9.41233V12.3205H18.155C18.4856 12.3205 18.8026 12.4518 19.0363 12.6856C19.2701 12.9193 19.4014 13.2363 19.4014 13.5669Z" fill="#838383"/></svg>
                                        </div>
                                        {uploadedFile ? (
                                            uploadedFile.name
                                        ) : (
                                            <>Upload Event Banner</>
                                        )}
                                    </div>
                                    <Form.Control
                                        type="file"
                                        onChange={handleChange}
                                        ref={inputRef}
                                        className="d-none"
                                    />
                                    </div>
                                </div>
                            </div>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label>Group Tags</Form.Label>
                                    <div className='interests-box'>
                                        <ul className='d-flex align-items-center gap-2 flex-wrap list-unstyled p-0 m-0'>
                                            <li>
                                                <Link className='btn btb-white' href="">#SocialVibes</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#MeetAndMingle</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#SoundOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#GoodTimesTogether</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#GameOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#LiveBeats</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#LiveVibes</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#MusicMoodOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#CommunityFun</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#FriendsGamesBeats</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white active-btb light-lavender text-purple' href="">+ Add More</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div> 
                        </div>
                    </div>

                    <div className='col-md-5 mb-0'>
                        <div className="form-group mb-1 h-100">
                            <Form.Label className='d-flex gap-1'>Group Description <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                            <Form.Control as="textarea" placeholder="Write Description here..." className="height-full"/>
                        </div>
                    </div>
                </div>
            </Form>
        </div>
    </div>
  )
}

export default BasicInfo