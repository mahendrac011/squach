import Link from 'next/link'
import React from 'react'

const YourInterests = () => {
  return (
    <div className='your-interests-sec mt-5'>
      <div className="heading-head">
        <h2 className="mb-0">Your Interests</h2>
        <hr className="hr-line mt-3 mb-4" />
      </div>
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
        </ul>
        
        <div className="btn-explore pt-4">
          <button className="btn-text border-0 bg-transparent" >
            Manage Interests
          </button>
        </div>

      </div>
    </div>
  )
}

export default YourInterests