import React from "react";
import "./QuizQuestionForm.css";

export default function QuizQuestionForm() {
  return (
    <section className="quiz-question-form-page">
      <div className="form-container">
        <h1>Add Quiz Question</h1>
        <form>
          {/* Question Text */}
          <div className="form-group">
            <label htmlFor="question_text">Question</label>
            <textarea
              id="question_text"
              rows="3"
              placeholder="Enter the quiz question"
              required
            ></textarea>
          </div>

          {/* Type */}
          <div className="form-group">
            <label htmlFor="type">Question Type</label>
            <select id="type" required>
              <option value="">Select Type</option>
              <option value="mcq">Multiple Choice</option>
              <option value="true_false">True/False</option>
              <option value="short_answer">Short Answer</option>
            </select>
          </div>

          {/* Options */}
          <div className="form-group">
            <label htmlFor="options">Options</label>
            <input
              type="text"
              id="options"
              placeholder="Enter options (comma separated)"
            />
          </div>

          {/* Correct Answer */}
          <div className="form-group">
            <label htmlFor="correct_answer">Correct Answer</label>
            <input
              type="text"
              id="correct_answer"
              placeholder="Enter correct answer"
              required
            />
          </div>

          {/* Weightage */}
          <div className="form-group">
            <label htmlFor="weightage">Weightage</label>
            <input
              type="number"
              id="weightage"
              placeholder="Enter marks for this question"
              min="1"
              required
            />
          </div>

          <button type="submit" className="cta-btn">
            Save Question
          </button>
        </form>
      </div>
    </section>
  );
}
