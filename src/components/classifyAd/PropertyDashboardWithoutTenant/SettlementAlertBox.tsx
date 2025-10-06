import React from 'react'

const SettlementAlertBox = () => {
  return (
    <>
      <div className='box-card address-box mt-md-0 mt-4 p-16'>
        <div className='events-booking-sec'>
          <div className='settlement-alert-sec'>
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
              <h2 className="mb-0">Tenants Details</h2>
            </div>
            <div className='center-box-settlement-box d-flex align-items-center justify-content-center p-4 pb-3'>
              <h5>No tenant records found</h5>
            </div>
          </div>
        </div>
      </div>

      <div className='box-card address-box mt-4 p-16'>
        <div className='events-booking-sec'>
          <div className='settlement-alert-sec'>
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
              <h2 className="mb-0">Maintenance Request</h2>
            </div>
            <div className='center-box-settlement-box d-flex align-items-center justify-content-center p-4 pb-3'>
              <h5>No maintenance activity yet</h5>
            </div>
          </div>
        </div>
      </div>

      <div className='box-card address-box mt-4 p-16'>
        <div className='events-booking-sec'>
          <div className='settlement-alert-sec'>
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
              <h2 className="mb-0">Settlement Alert</h2>
            </div>
            <div className='center-box-settlement-box d-flex align-items-center justify-content-center p-4 pb-3'>
              <h5>No Settlement alert yet</h5>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default SettlementAlertBox