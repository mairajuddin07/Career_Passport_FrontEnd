import React from "react";
import "./UsersForm.css";

export default function UsersForm() {
  return (
    <section className="users-form-page">
      <div className="form-container">
        <h1>Add User</h1>
        <form>
          {/* Username */}
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              placeholder="Enter username"
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email (Unique)</label>
            <input
              type="email"
              id="email"
              placeholder="Enter email"
              required
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              required
            />
          </div>

          {/* Role */}
          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select id="role" required>
              <option value="">Select Role</option>
              <option value="student">Student</option>
              <option value="graduate">Graduate</option>
              <option value="professional">Professional</option>
            </select>
          </div>

          <button type="submit" className="cta-btn">
            Create User
          </button>
        </form>
      </div>
    </section>
  );
}
