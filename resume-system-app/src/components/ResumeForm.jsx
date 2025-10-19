import React from "react";
import html2pdf from "html2pdf.js";

const ResumeForm = ({
  data,
  setData,
  addSkill,
  addProject,
  addInternship,
  addCertification,
  addAchievement,
  addEducation,
  addExperience,
}) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSkillChange = (e) => {
    const skills = e.target.value.split(",").map((s) => s.trim()).filter(Boolean);
    setData((prev) => ({ ...prev, skills }));
  };

  const handleDynamicChange = (arrayName, index, key, value) => {
    const newArr = [...data[arrayName]];
    newArr[index][key] = value;
    setData((prev) => ({ ...prev, [arrayName]: newArr }));
  };

  return (
    <div className="form-container">
      <style>{`
        * { box-sizing: border-box; }
        body { background: #f3f4f6; font-family: 'Poppins', sans-serif; }

        .form-container {
          background: #ffffff;
          border-radius: 15px;
          padding: 25px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          overflow-y: auto;
          max-height: 85vh;
          transition: 0.3s ease;
          animation: fadeIn 0.6s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        h2 {
          color: #2563eb;
          font-weight: 600;
          font-size: 1.4rem;
          text-align: center;
          margin-bottom: 15px;
          letter-spacing: 0.5px;
        }

        h3 {
          color: #1e3a8a;
          font-size: 1.1rem;
          margin-bottom: 8px;
          text-transform: capitalize;
        }

        label {
          font-weight: 500;
          font-size: 0.9rem;
          display: block;
          margin-bottom: 4px;
          color: #374151;
        }

        input, textarea {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 0.9rem;
          margin-bottom: 12px;
          transition: 0.2s ease;
        }

        input:focus, textarea:focus {
          border-color: #2563eb;
          box-shadow: 0 0 5px rgba(37,99,235,0.3);
          outline: none;
        }

        textarea { resize: vertical; }

        button {
          border: none;
          border-radius: 6px;
          padding: 10px 14px;
          font-size: 0.9rem;
          color: white;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
          margin-top: 6px;
        }

        button:hover {
          transform: scale(1.05);
          opacity: 0.95;
        }

        .btn-blue { background: #2563eb; }
        .btn-green { background: #16a34a; }
        .btn-purple { background: #9333ea; }
        .btn-red { background: #FF0000 }
        .btn-yellow { background: #ca8a04; }
        .btn-gray { background: #374151; }

        .section {
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 15px;
          margin-top: 18px;
          background: #f9fafb;
          transition: 0.3s ease;
        }

        .section:hover {
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .btn-group {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 15px;
        }

        @media (max-width: 768px) {
          .form-container {
            padding: 16px;
            max-height: none;
          }
          h2 { font-size: 1.2rem; }
          input, textarea { font-size: 0.85rem; }
        }
      `}</style>

      <h2>Resume Details</h2>

      {/* Basic Info */}
      <label>Full Name</label>
      <input name="name" value={data.name} onChange={handleChange} placeholder="Enter your full name" />

      <label>Title</label>
      <input name="title" value={data.title} onChange={handleChange} placeholder="Ex: Frontend Developer / Data Analyst" />

      <label>LinkedIn URL</label>
      <input name="linkedin" value={data.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/username" />

      <label>GitHub URL</label>
      <input name="github" value={data.github} onChange={handleChange} placeholder="https://github.com/username" />

      <label>Email</label>
      <input name="email" value={data.email} onChange={handleChange} placeholder="example@gmail.com" />

      <label>Phone</label>
      <input name="phone" value={data.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />

      <label>Objective</label>
      <textarea name="objective" value={data.objective} onChange={handleChange} placeholder="Briefly describe your career goal" rows={3} />

      {/* Education */}
      <div className="section">
        <h3>Education</h3>
        {data.education.map((edu, i) => (
          <div key={i}>
            <input placeholder="Degree" value={edu.degree} onChange={(e) => handleDynamicChange("education", i, "degree", e.target.value)} />
            <input placeholder="Institute" value={edu.institute} onChange={(e) => handleDynamicChange("education", i, "institute", e.target.value)} />
            <input placeholder="Year" value={edu.year} onChange={(e) => handleDynamicChange("education", i, "year", e.target.value)} />
          </div>
        ))}
        <button onClick={addEducation} className="btn-blue">+ Add Education</button>
      </div>

      {/* Experience */}
      <div className="section">
        <h3>Experience</h3>
        {data.experience.map((exp, i) => (
          <div key={i}>
            <input placeholder="Role" value={exp.role} onChange={(e) => handleDynamicChange("experience", i, "role", e.target.value)} />
            <input placeholder="Organization" value={exp.org} onChange={(e) => handleDynamicChange("experience", i, "org", e.target.value)} />
            <input placeholder="Duration" value={exp.duration} onChange={(e) => handleDynamicChange("experience", i, "duration", e.target.value)} />
          </div>
        ))}
        <button onClick={addExperience} className="btn-green">+ Add Experience</button>
      </div>

      {/* Skills */}
      <label>Skills (comma separated)</label>
      <input defaultValue={data.skills.join(", ")} onChange={handleSkillChange} placeholder="React, JavaScript, HTML, CSS" />

      {/* Projects */}
      <div className="section">
        <h3>Projects</h3>
        {data.projects.map((p, i) => (
          <div key={i}>
            <input placeholder="Project Title" value={p.title} onChange={(e) => handleDynamicChange("projects", i, "title", e.target.value)} />
            <textarea placeholder="Tech Stack / Description" value={p.tech} onChange={(e) => handleDynamicChange("projects", i, "tech", e.target.value)} />
          </div>
        ))}
        <button onClick={addProject} className="btn-purple">+ Add Project</button>
      </div>

      {/* Internships */}
      <div className="section">
        <h3>Internships</h3>
        {data.internships.map((it, i) => (
          <div key={i}>
            <input placeholder="Role" value={it.role} onChange={(e) => handleDynamicChange("internships", i, "role", e.target.value)} />
            <input placeholder="Organization" value={it.org} onChange={(e) => handleDynamicChange("internships", i, "org", e.target.value)} />
            <input placeholder="Duration" value={it.duration} onChange={(e) => handleDynamicChange("internships", i, "duration", e.target.value)} />
          </div>
        ))}
        <button onClick={addInternship} className="btn-red">+ Add Internship</button>
      </div>

      {/* Certifications */}
      <div className="section">
        <h3>Certifications</h3>
        {data.certifications.map((c, i) => (
          <input key={i} value={c} onChange={(e) => {
            const arr = [...data.certifications];
            arr[i] = e.target.value;
            setData((prev) => ({ ...prev, certifications: arr }));
          }} placeholder="Certification Name" />
        ))}
        <button onClick={addCertification} className="btn-green">+ Add Certification</button>
      </div>

      {/* Achievements */}
      <div className="section">
        <h3>Achievements</h3>
        {data.achievements.map((a, i) => (
          <input key={i} value={a} onChange={(e) => {
            const arr = [...data.achievements];
            arr[i] = e.target.value;
            setData((prev) => ({ ...prev, achievements: arr }));
          }} placeholder="Achievement" />
        ))}
        <button onClick={addAchievement} className="btn-yellow">+ Add Achievement</button>
      </div>

      {/* Declaration */}
      <label>Declaration</label>
      <textarea name="declaration" value={data.declaration} onChange={handleChange} placeholder="I hereby declare that the information provided above is true." />

      {/* Buttons */}
      <div className="btn-group">
        <button
          onClick={() => {
            const el = document.getElementById("resume-printable");
            html2pdf().set({
              margin: 0.4,
              filename: "Udhaya_Prabha_Resume.pdf",
              image: { type: "jpeg", quality: 0.98 },
              html2canvas: { scale: 2 },
              jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
            }).from(el).save();
          }}
          className="btn-green"
        >
          ⬇️ Download PDF
        </button>

        <button onClick={() => window.print()} className="btn-gray">
          🖨️ Print
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;
