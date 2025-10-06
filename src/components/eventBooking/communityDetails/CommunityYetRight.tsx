import Link from 'next/link'
import React, { useState } from 'react'

const CommunityYetRight = () => {
      const [expanded, setExpanded] = useState(false);

  const toggleText = () => {
    setExpanded(!expanded);
  };

  return (
    <div className='community-yet-right-sec'>
        <div className='top-about-box'>
            <div className='box-card mb-4 p-24'>
                <div className="heading-head">
                    <h6 className="mb-0">About Event</h6>
                </div>
               <div className='about-text mt-3'>
                    <p className={`about-description ${expanded ? 'expanded' : 'clamped'}`}>
                        Welcome to [Your Group Name], a vibrant and welcoming social community where people from all walks of life come together to connect, share, and grow. This group is all about building positive connections, encouraging open and respectful conversations, and creating a space where everyone feels heard and valued. Whether you're here to make new friends, share your thoughts, learn something new, or simply be part of a supportive environment, you're in the right place. We encourage kindness, respect, and meaningful interactions. Please avoid hate speech, bullying, spam, or unrelated self-promotion. Let’s keep this space helpful, fun, and inclusive for all. Say hello, get involved, and enjoy being part of a community that truly cares. Together, we grow stronger!
                    </p>

                    <Link href="#" onClick={(e) => { e.preventDefault(); toggleText(); }} className="text-purple">
                        {expanded ? 'Read Less' : 'Read More'}
                    </Link>
                </div>
            </div>  
        </div>
    </div>
  )
}

export default CommunityYetRight