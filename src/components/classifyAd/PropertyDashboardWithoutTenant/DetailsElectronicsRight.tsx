import Link from 'next/link'
import React from 'react'
import CollectionSettings from './CollectionSettings'
import SettlementAlertBox from './SettlementAlertBox'

const DetailsElectronicsRight = () => {
  return (
    <div className='details-electronic-sec'>
          <SettlementAlertBox />
      <div className='box-card address-box mt-4 p-16'>  
        <div className='events-booking-sec'>
          <CollectionSettings />
        </div>
      </div>
    </div>
  )
}

export default DetailsElectronicsRight