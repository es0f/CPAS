import { useState } from 'react';

const ProfilePicture = () => {
  const [picture, setPicture] = useState(
    localStorage.getItem('profilePicture') || '',
  );
  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem('profilePicture', reader.result);
      setPicture(reader.result);
    };
    reader.readAsDataURL(file);
  };
return (
  <label className="profile-upload">
    {picture ? (
      <img src={picture} alt="Profile" />
    ) : (
      <span>+</span>
    )}
    <input type="file" accept="image/*" onChange={handleUpload} />
  </label>
);  
};

export default ProfilePicture;