import React, { use, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";

const Profile = () => {
  const { user, updateUser, setUser } = use(AuthContext);
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  // const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setPhoto(user.photoURL || "");
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Profile updated successfully!");
      })
      .catch((err) => {
        toast.error("Update failed: " + err.message);
      });
  };

  return (
    <div>
      <Helmet>,
            <title>Profile</title>
      </Helmet>
      <div className="max-w-md mx-auto p-6 bg-white border-2 my-10 border-pink-700 shadow-lg mt-10 rounded">
      <h2 className="text-2xl font-semibold text-center mb-5 text-blue-600">My Profile</h2>
      <div className="text-center mb-4">
        <img src={user.photoURL} alt="Profile" className="w-24 h-24 rounded-full mx-auto" />
        <p className="text-xl mt-2 font-bold">{user.displayName}</p>
        <p className="text-sm text-gray-500">{user.email}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          className="input input-bordered w-full"
          placeholder="Photo URL"
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary w-full">Update Profile</button>
      </form>
    </div>
    </div>
  );
};

export default Profile;
