import Link from 'next/link'
import React from 'react'
import EventHosts from './EventHosts'
import CollectionSettings from './CollectionSettings'
import SettlementAlertBox from './SettlementAlertBox'
import MaintenanceRequest from './MaintenanceRequest'

const DetailsElectronicsRight = () => {
  return (
    <div className='details-electronic-sec'>
      <div className="ven">
        <EventHosts />
      </div>
      <div className='box-card address-box mt-4 p-16'>  
        <div className='events-booking-sec'>
          <MaintenanceRequest />
        </div>
      </div>
      <div className='box-card address-box mt-4 p-16'>  
        <div className='events-booking-sec'>
          <SettlementAlertBox />
        </div>
      </div>
      <div className='box-card address-box mt-4 p-16'>  
        <div className='events-booking-sec'>
          <CollectionSettings />
        </div>
      </div>
    </div>
  )
}

export default DetailsElectronicsRight