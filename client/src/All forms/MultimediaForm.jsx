import React from "react";
import "./MultimediaForm.css";

export default function MultimediaForm() {
  return (
    <section className="multimedia-form-page">
      <div className="form-container">
        <h1>Add Multimedia</h1>
        <form>
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" placeholder="Enter multimedia title" required />
          </div>

          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <input type="text" id="category" placeholder="Enter category" required />
          </div>

          {/* URL */}
          <div className="form-group">
            <label htmlFor="url">URL</label>
            <input type="url" id="url" placeholder="Enter video or audio URL" required />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label htmlFor="tags">Tags</label>
            <input type="text" id="tags" placeholder="Enter tags (comma separated)" />
          </div>

          {/* Transcript */}
          <div className="form-group">
            <label htmlFor="transcript">Transcript</label>
            <textarea id="transcript" rows="4" placeholder="Enter transcript text"></textarea>
          </div>

          {/* Rating Avg */}
          <div className="form-group">
            <label htmlFor="rating_avg">Rating Average</label>
            <input type="number" id="rating_avg" step="0.1" placeholder="e.g. 4.5" min="0" max="5" />
          </div>

          {/* Rating Count */}
          <div className="form-group">
            <label htmlFor="rating_count">Rating Count</label>
            <input type="number" id="rating_count" placeholder="e.g. 120" min="0" />
          </div>

          <button type="submit" className="cta-btn">Add Multimedia</button>
        </form>
      </div>
    </section>
  );
}
