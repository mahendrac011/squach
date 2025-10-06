import React from 'react'

const LiveTracking = () => {
    return (
        <>
            <div className="live-tracking-sec mt-3 mt-lg-0 p-16 bg-white custom-radius">
                <div className="head-details">
                    <h6 className='head-h6'>Live Tracking</h6>
                </div>

                <div className="map-iframe mt-3">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4039564.4004512704!2d-1.808970619497727!3d8.606836244323807!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1023e1c113185419%3A0xfaae5b301ad19360!2sTogo!5e0!3m2!1sen!2sin!4v1739261996851!5m2!1sen!2sin" width="100%" height="151" loading="lazy"></iframe>
                </div>

            </div>
        </>
    )
}

export default LiveTracking