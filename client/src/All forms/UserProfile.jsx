import React from "react";
import "./UserProfile.css";

export default function UserProfile() {
  return (
    <section className="user-profile-page">
      <div className="form-container">
        <h1>User Profile</h1>
        <form>
          {/* User ID */}
          <div className="form-group">
            <label htmlFor="user_id">User ID</label>
            <input
              type="text"
              id="user_id"
              placeholder="Enter user ID"
              required
            />
          </div>

          {/* Education Level */}
          <div className="form-group">
            <label htmlFor="education_level">Education Level</label>
            <input
              type="text"
              id="education_level"
              placeholder="e.g. Bachelor's, Master's"
              required
            />
          </div>

          {/* Interest */}
          <div className="form-group">
            <label htmlFor="interest">Interest</label>
            <input
              type="text"
              id="interest"
              placeholder="Enter user's interest"
              required
            />
          </div>

          {/* Profile Image */}
          <div className="form-group">
            <label htmlFor="profile_image">Profile Image URL</label>
            <input
              type="url"
              id="profile_image"
              placeholder="Enter profile image link"
            />
          </div>

          {/* Updated At */}
          <div className="form-group">
            <label htmlFor="updated_at">Updated At</label>
            <input type="datetime-local" id="updated_at" required />
          </div>

          <button type="submit" className="cta-btn">
            Save Profile
          </button>
        </form>
      </div>
    </section>
  );
}
