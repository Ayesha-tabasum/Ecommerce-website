import getProfile from "../../services/profile";
import { useState, useEffect } from "react";
import "./Profile.css"
import { FaUserCircle } from "react-icons/fa";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const fetchProfile = async () => {
    const res = await getProfile();
    
    console.log("Response:", res);
    setProfile(res.user);
     console.log("Profile after set:", res.user);
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!profile) {
    return <h2>Loading...</h2>;
  }

  return (
   <div className="profile-container">
    <div className="profile-card">

      <FaUserCircle className="profile-icon" />

      <h2>{profile.name}</h2>

      <div className="info">
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Role:</strong> {profile.role}</p>
      </div>

      <div className="btns">
        <button>Edit Profile</button>
        <button>My Orders</button>
      </div>

    </div>
  </div>
  );
};

export default Profile;
