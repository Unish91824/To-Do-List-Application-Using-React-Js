import React, { useState } from "react";
import "./App.css";

export default function App() {
  // Task structure with all fields
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    workTitle: "",
    workDescription: "",
    startingDate: "",
    timeLocationWorkDone: "",
    assignmentChapterNumber: "",
    chapterNameTopic: "",
    contentClassification: "",
    fileLocation: "",
    toolsSoftware: "",
    resourcesReferences: "",
    workStatus: "",
    completionDate: "",
    timeLocationWork: "",
    submittedTo: "",
    submissionDateTimeLocation: "",
    recordedDateInfo: "",
  });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Add a new task
  const handleAddTask = (e) => {
    e.preventDefault();

    if (!formData.workTitle.trim()) {
      alert("Work Title is required");
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      ...formData,
    };

    setTasks((prev) => [...prev, newTask]);

    // Reset form
    setFormData({
      workTitle: "",
      workDescription: "",
      startingDate: "",
      timeLocationWorkDone: "",
      assignmentChapterNumber: "",
      chapterNameTopic: "",
      contentClassification: "",
      fileLocation: "",
      toolsSoftware: "",
      resourcesReferences: "",
      workStatus: "",
      completionDate: "",
      timeLocationWork: "",
      submittedTo: "",
      submissionDateTimeLocation: "",
      recordedDateInfo: "",
    });
  };

  // Delete a task
  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
      <h1>Detailed Todo Table Application</h1>

      <form className="task-form" onSubmit={handleAddTask}>
        <div className="form-row">
          <label>Work Title *</label>
          <input
            name="workTitle"
            value={formData.workTitle}
            onChange={handleChange}
            required
            placeholder="Enter Work Title"
          />
        </div>

        <div className="form-row">
          <label>Work Description</label>
          <textarea
            name="workDescription"
            value={formData.workDescription}
            onChange={handleChange}
            placeholder="Describe the work"
          />
        </div>

        <div className="form-row">
          <label>Starting Date</label>
          <input
            type="date"
            name="startingDate"
            value={formData.startingDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label>Time and Location of Work Being Done</label>
          <input
            name="timeLocationWorkDone"
            value={formData.timeLocationWorkDone}
            onChange={handleChange}
            placeholder="Time & Location"
          />
        </div>

        <div className="form-row">
          <label>Assignment Number & Chapter Number</label>
          <input
            name="assignmentChapterNumber"
            value={formData.assignmentChapterNumber}
            onChange={handleChange}
            placeholder="Assignment & Chapter Number"
          />
        </div>

        <div className="form-row">
          <label>Chapter Name / Topic</label>
          <input
            name="chapterNameTopic"
            value={formData.chapterNameTopic}
            onChange={handleChange}
            placeholder="Chapter Name or Topic"
          />
        </div>

        <div className="form-row">
          <label>Content Classification</label>
          <input
            name="contentClassification"
            value={formData.contentClassification}
            onChange={handleChange}
            placeholder="Content Classification"
          />
        </div>

        <div className="form-row">
          <label>File Location / Directory</label>
          <input
            name="fileLocation"
            value={formData.fileLocation}
            onChange={handleChange}
            placeholder="File Location / Directory"
          />
        </div>

        <div className="form-row">
          <label>Tools / Software Used</label>
          <input
            name="toolsSoftware"
            value={formData.toolsSoftware}
            onChange={handleChange}
            placeholder="Tools / Software"
          />
        </div>

        <div className="form-row">
          <label>Resources / References</label>
          <input
            name="resourcesReferences"
            value={formData.resourcesReferences}
            onChange={handleChange}
            placeholder="Resources / References"
          />
        </div>

        <div className="form-row">
          <label>Work Status</label>
          <input
            name="workStatus"
            value={formData.workStatus}
            onChange={handleChange}
            placeholder="Work Status"
          />
        </div>

        <div className="form-row">
          <label>Completion Date</label>
          <input
            type="date"
            name="completionDate"
            value={formData.completionDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <label>Time and Location of the Work</label>
          <input
            name="timeLocationWork"
            value={formData.timeLocationWork}
            onChange={handleChange}
            placeholder="Time & Location"
          />
        </div>

        <div className="form-row">
          <label>Submitted To</label>
          <input
            name="submittedTo"
            value={formData.submittedTo}
            onChange={handleChange}
            placeholder="Submitted To"
          />
        </div>

        <div className="form-row">
          <label>Submission Date, Time and Location</label>
          <input
            name="submissionDateTimeLocation"
            value={formData.submissionDateTimeLocation}
            onChange={handleChange}
            placeholder="Submission Date, Time & Location"
          />
        </div>

        <div className="form-row">
          <label>Recorded Date of Information</label>
          <input
            type="date"
            name="recordedDateInfo"
            value={formData.recordedDateInfo}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="add-btn">
          Add Task
        </button>
      </form>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Sn</th>
              <th>Work Title</th>
              <th>Work Description</th>
              <th>Starting Date</th>
              <th>Time & Location (Work Done)</th>
              <th>Assignment & Chapter No.</th>
              <th>Chapter Name / Topic</th>
              <th>Content Classification</th>
              <th>File Location / Directory</th>
              <th>Tools / Software</th>
              <th>Resources / References</th>
              <th>Work Status</th>
              <th>Completion Date</th>
              <th>Time & Location (Work)</th>
              <th>Submitted To</th>
              <th>Submission Date, Time & Location</th>
              <th>Recorded Date of Info</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 && (
              <tr>
                <td colSpan="18" style={{ textAlign: "center" }}>
                  No tasks added yet.
                </td>
              </tr>
            )}

            {tasks.map((task, index) => (
              <tr key={task.id}>
                <td>{index + 1}</td>
                <td>{task.workTitle}</td>
                <td>{task.workDescription}</td>
                <td>{task.startingDate}</td>
                <td>{task.timeLocationWorkDone}</td>
                <td>{task.assignmentChapterNumber}</td>
                <td>{task.chapterNameTopic}</td>
                <td>{task.contentClassification}</td>
                <td>{task.fileLocation}</td>
                <td>{task.toolsSoftware}</td>
                <td>{task.resourcesReferences}</td>
                <td>{task.workStatus}</td>
                <td>{task.completionDate}</td>
                <td>{task.timeLocationWork}</td>
                <td>{task.submittedTo}</td>
                <td>{task.submissionDateTimeLocation}</td>
                <td>{task.recordedDateInfo}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(task.id)}
                    title="Delete Task"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
