import Link from 'next/link'
import React from 'react'

const TagsCommunity = () => {
  return (
    <div className='your-interests-sec box-card tag-main-sec p-24 mt-4'>
      <div className="heading-head mb-3">
        <h6 className="mb-0">Tags</h6>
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

      </div>
    </div>
  )
}

export default TagsCommunity