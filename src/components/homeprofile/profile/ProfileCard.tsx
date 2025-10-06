import React from "react";
import Image from "next/image";
import ProfileDp from "../../../../public/images/profile-img.png";
import UserEditIcon from "../../../../public/images/user-edit-icon.svg";

const ProfileCard = () => {
  return (
    <div className="d-flex justify-content-between align-items-center cardwhite cardshadow profile-card">
      <div className="d-flex align-items-center gap-2">
        <Image
          src={ProfileDp}
          alt="Profile Image"
          width={56}
          height={56}
          className="rounded-circle profile-dp"
        />
        <div className="profilecard-info">
          <h4 className="mb-1 fw-bold">Jhon Doe</h4>
          <p className="mb-0">+233-990-166-5798</p>
        </div>
      </div>
    <Image className="profile-edit" src={UserEditIcon} alt="user edit icon"/>
    </div>
  );
};

export default ProfileCard;
