import React from "react";
import "./FeedBackForm.css";

export default function FeedBackForm() {
  return (
    <section className="feedback-form-page">
      <div className="form-container">
        <h1>User Feedback</h1>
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

          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select id="category" required>
              <option value="">Select Category</option>
              <option value="bug">Bug Report</option>
              <option value="feature">Feature Request</option>
              <option value="general">General Feedback</option>
            </select>
          </div>

          {/* Message */}
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="4"
              placeholder="Enter your feedback"
              required
            ></textarea>
          </div>

          {/* Status */}
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" required>
              <option value="">Select Status</option>
              <option value="pending">Pending</option>
              <option value="reviewed">Reviewed</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>

          {/* Submitted At */}
          <div className="form-group">
            <label htmlFor="submitted_at">Submitted At</label>
            <input type="datetime-local" id="submitted_at" required />
          </div>

          <button type="submit" className="cta-btn">
            Submit Feedback
          </button>
        </form>
      </div>
    </section>
  );
}
