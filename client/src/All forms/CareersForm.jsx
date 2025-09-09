import React from "react";
import "./CareersForm.css";

export default function CareersForm() {
  return (
    <section className="careers-form-page">
      <div className="form-container">
        <h1>Add Career</h1>
        <form>
          {/* Title */}
          <div className="form-group">
            <label htmlFor="title">Career Title</label>
            <input type="text" id="title" placeholder="Enter career title" required />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" rows="4" placeholder="Enter career description" required></textarea>
          </div>

          {/* Domain */}
          <div className="form-group">
            <label htmlFor="domain">Domain</label>
            <input type="text" id="domain" placeholder="e.g. Technology, Healthcare" required />
          </div>

          {/* Required Skills */}
          <div className="form-group">
            <label htmlFor="skills">Required Skills</label>
            <textarea id="skills" rows="3" placeholder="List required skills" required></textarea>
          </div>

          {/* Education Path */}
          <div className="form-group">
            <label htmlFor="education">Education Path</label>
            <input type="text" id="education" placeholder="e.g. Bachelor's in Computer Science" required />
          </div>

          {/* Expected Salary */}
          <div className="form-group">
            <label htmlFor="salary">Expected Salary</label>
            <input type="text" id="salary" placeholder="e.g. $60,000 - $80,000 per year" required />
          </div>

          <button type="submit" className="cta-btn">Add Career</button>
        </form>
      </div>
    </section>
  );
}
