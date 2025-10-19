import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";

const App = () => {
  const [data, setData] = useState({
    name: "",
    title: "",
    linkedin: "",
    github: "",
    email: "",
    phone: "",
    objective: "",
    skills: [],
    projects: [{ title: "", tech: "" }],
    internships: [{ role: "", org: "", duration: "" }],
    certifications: [""],
    achievements: [""],
    education: [{ degree: "", institute: "", year: "" }],
    experience: [{ role: "", org: "", duration: "" }],
    declaration:
      "I hereby declare that the information provided above is true and correct to the best of my knowledge.",
  });

  const [previewMode, setPreviewMode] = useState(false);

  // Add dynamic fields
  const addSkill = () => setData((p) => ({ ...p, skills: [...p.skills, ""] }));
  const addProject = () =>
    setData((p) => ({ ...p, projects: [...p.projects, { title: "", tech: "" }] }));
  const addInternship = () =>
    setData((p) => ({ ...p, internships: [...p.internships, { role: "", org: "", duration: "" }] }));
  const addCertification = () => setData((p) => ({ ...p, certifications: [...p.certifications, ""] }));
  const addAchievement = () => setData((p) => ({ ...p, achievements: [...p.achievements, ""] }));
  const addEducation = () => setData((p) => ({ ...p, education: [...p.education, { degree: "", institute: "", year: "" }] }));
  const addExperience = () => setData((p) => ({ ...p, experience: [...p.experience, { role: "", org: "", duration: "" }] }));

  const fadeSlide = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.4 } },
  };

  return (
    <div style={styles.appContainer}>
      <AnimatePresence mode="wait">
        {previewMode ? (
          <motion.div
            key="preview"
            variants={fadeSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ResumePreview data={data} />
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <button style={styles.button} onClick={() => setPreviewMode(false)}>
                ✏️ Back to Edit
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            variants={fadeSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <ResumeForm
              data={data}
              setData={setData}
              addSkill={addSkill}
              addProject={addProject}
              addInternship={addInternship}
              addCertification={addCertification}
              addAchievement={addAchievement}
              addEducation={addEducation}
              addExperience={addExperience}
            />
            <div style={{ textAlign: "center", marginTop: 20 }}>
              <button style={styles.button} onClick={() => setPreviewMode(true)}>
                👀 Preview Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const styles = {
  appContainer: {
    padding: 20,
    maxWidth: 900,
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  },
  button: {
    backgroundColor: "#2563eb",
    color: "#fff",
    padding: "10px 20px",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "bold",
  },
};

export default App;
