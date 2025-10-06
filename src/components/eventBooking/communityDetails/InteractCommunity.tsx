import Link from 'next/link'
import React from 'react'

const InteractCommunity = () => {
  return (
    <div className='interact-community-sec box-card p-24 mb-4'>
        <div className='top-box'>
            <h2>Interact with community</h2>
            <ul className='p-0 m-0 list-unstyled d-flex align-items-center gap-2'>
                <li>
                    <Link href="" className='btn btn-primary btn-black rounded-3 w-100'>Start  a Discussion</Link>
                </li>
                <li>
                    <Link href="" className='btn btn-primary btn-black rounded-3 w-100'>Go Live</Link>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default InteractCommunity