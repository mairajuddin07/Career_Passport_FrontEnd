import React from "react";
import "./ResourcesForm.css";

export default function ResourcesForm() {
  return (
    <section className="resources-form-page">
      <div className="form-container">
        <h1>Add Resource</h1>
        <form>
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" placeholder="Enter resource title" required />
          </div>

          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <input type="text" id="category" placeholder="Enter category" required />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" rows="3" placeholder="Enter resource description" required></textarea>
          </div>

          {/* File URL */}
          <div className="form-group">
            <label htmlFor="file_url">File URL</label>
            <input type="url" id="file_url" placeholder="Enter file or resource link" required />
          </div>

          {/* Tag */}
          <div className="form-group">
            <label htmlFor="tag">Tag</label>
            <input type="text" id="tag" placeholder="Enter tags (comma separated)" />
          </div>

          {/* View Count */}
          <div className="form-group">
            <label htmlFor="view_count">View Count</label>
            <input type="number" id="view_count" placeholder="0" min="0" />
          </div>

          {/* Created By */}
          <div className="form-group">
            <label htmlFor="created_by">Created By (User ID)</label>
            <input type="text" id="created_by" placeholder="Enter creator's ID" required />
          </div>

          <button type="submit" className="cta-btn">Add Resource</button>
        </form>
      </div>
    </section>
  );
}
