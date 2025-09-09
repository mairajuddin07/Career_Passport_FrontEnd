import React from "react";
import "./AdminsForm.css";

export default function AdminsForm() {
  return (
    <section className="admins-form-page">
      <div className="form-container">
        <h1>Add Admin</h1>
        <form>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="Enter full name" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" placeholder="Enter email" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter password" required />
          </div>

          <button type="submit" className="cta-btn">Create Admin</button>
        </form>
      </div>
    </section>
  );
}
