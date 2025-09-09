import React from "react";
import "./SuccessStoriesForm.css";

export default function SuccessStoriesForm() {
  return (
    <section className="success-stories-form-page">
      <div className="form-container">
        <h1>Add Success Story</h1>
        <form>
          {/* Name */}
          <div className="form-group">
            <label htmlFor="rname">Name</label>
            <input
              type="text"
              id="rname"
              placeholder="Enter person's name"
              required
            />
          </div>

          {/* Domain */}
          <div className="form-group">
            <label htmlFor="domain">Domain</label>
            <input
              type="text"
              id="domain"
              placeholder="e.g. Technology, Healthcare"
              required
            />
          </div>

          {/* Story Text */}
          <div className="form-group">
            <label htmlFor="story_text">Story</label>
            <textarea
              id="story_text"
              rows="5"
              placeholder="Write the success story"
              required
            ></textarea>
          </div>

          {/* Image URL */}
          <div className="form-group">
            <label htmlFor="image_url">Image URL</label>
            <input
              type="url"
              id="image_url"
              placeholder="Enter image link"
            />
          </div>

          {/* Submitted By */}
          <div className="form-group">
            <label htmlFor="submitted_by">Submitted By (User ID)</label>
            <input
              type="text"
              id="submitted_by"
              placeholder="Enter submitter's ID"
              required
            />
          </div>

          {/* Approved By */}
          <div className="form-group">
            <label htmlFor="approved_by">Approved By (Admin ID)</label>
            <input
              type="text"
              id="approved_by"
              placeholder="Enter approver's ID"
            />
          </div>

          {/* Approved At */}
          <div className="form-group">
            <label htmlFor="approved_at">Approved At</label>
            <input type="datetime-local" id="approved_at" />
          </div>

          <button type="submit" className="cta-btn">
            Add Story
          </button>
        </form>
      </div>
    </section>
  );
}
