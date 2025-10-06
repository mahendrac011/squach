import React from 'react'

const SelectOfferToProceed = () => {
    return (
        <div className="cardwhite cardshadow mb-24">
            <div className="block-header">
                <h3 className="heading02 font-14 m-0">Select offer to proceed</h3>
            </div>
            <div className='d-flex align-item-center total-bill'>
                <div className='icon-radio'>
                    <label className="radio-round">
                        <input type="radio" name="radio" checked />
                        <span className="check-mark-radio"></span>
                    </label>
                </div>
                <div className='flex-grow-1'>
                    <h3 className='ttl-bill'>Flat 15% Off on  Total Bill</h3>
                    <p>Booking Fee: Free</p>
                    <small className='seats-green'>100 Seats Left Now</small>
                </div>
            </div>
        </div>
    )
}

export default SelectOfferToProceed
