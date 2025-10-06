import React from 'react'
import DetailsIconsList from './DetailsIconsList'

const Listingcard = () => {
  return (
    <div className='px-40 bg-gray pb-4 pt-4'>
        <div className='ListingcardHeader'>
            <h3 className='mb-1'> What are you offering ? </h3>
            <p className='mb-0'> Choose a category below to post your ad. </p>
        </div>
      <div className='row'>
        <DetailsIconsList />
      </div>
    </div>
  )
}

export default Listingcard
