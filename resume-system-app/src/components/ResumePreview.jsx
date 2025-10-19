import React from "react";

const SectionTitle = ({ num, title }) => (
  <h3 style={{ fontWeight: "bold", marginTop: 20, fontSize: 16 }}>
    {`${num}. ${title}`}
  </h3>
);

const ResumePreview = ({ data }) => {
  return (
    <div id="resume-printable" style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.name}>{data.name || "Your Name"}</h1>
        <p style={styles.title}>{data.title || "Your Title"}</p>
        <div style={styles.links}>
          {data.linkedin && <a href={data.linkedin}>LinkedIn</a>}
          {data.github && <a href={data.github}>GitHub</a>}
          {data.email && <a href={`mailto:${data.email}`}>{data.email}</a>}
          {data.phone && <a href={`tel:${data.phone}`}>{data.phone}</a>}
        </div>
      </div>

      <SectionTitle num={1} title="Objective" />
      <p>{data.objective || "Your objective will appear here."}</p>

      <SectionTitle num={2} title="Education" />
      {data.education.map((e, i) => (
        <div key={i}>
          <b>{e.degree}</b> — {e.institute} ({e.year})
        </div>
      ))}

      <SectionTitle num={3} title="Experience" />
      {data.experience.map((e, i) => (
        <div key={i}>
          <b>{e.role}</b> — {e.org} ({e.duration})
        </div>
      ))}

      <SectionTitle num={4} title="Skills" />
      <div style={styles.skills}>
        {data.skills.length
          ? data.skills.map((s, i) => <span key={i} style={styles.skill}>{s}</span>)
          : <p style={styles.empty}>No skills added.</p>}
      </div>

      <SectionTitle num={5} title="Projects" />
      {data.projects.map((p, i) => (
        <div key={i}>
          <b>{p.title}</b> — {p.tech}
        </div>
      ))}

      <SectionTitle num={6} title="Internships" />
      {data.internships.map((it, i) => (
        <div key={i}>{it.role} — {it.org} ({it.duration})</div>
      ))}

      <SectionTitle num={7} title="Certifications" />
      <ul>{data.certifications.map((c, i) => <li key={i}>{c}</li>)}</ul>

      <SectionTitle num={8} title="Achievements" />
      <ul>{data.achievements.map((a, i) => <li key={i}>{a}</li>)}</ul>

      <SectionTitle num={9} title="Declaration" />
      <p>{data.declaration}</p>
      <div style={styles.signature}>
        <p>Place: ____________</p>
        <p>Date: ____________</p>
        <p style={styles.signName}>{data.name || "Your Name"}</p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: 20,
    background: "#fff",
    borderRadius: 10,
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    maxWidth: 800,
    margin: "0 auto",
    fontFamily: "Arial, sans-serif",
  },
  header: { textAlign: "center", marginBottom: 20 },
  name: { fontSize: 28, fontWeight: "bold" },
  title: { color: "#555", fontSize: 16 },
  links: { display: "flex", justifyContent: "center", gap: 15, fontSize: 12 },
  skills: { display: "flex", flexWrap: "wrap", gap: 8 },
  skill: { border: "1px solid #ccc", borderRadius: 5, padding: "3px 8px", fontSize: 12 },
  empty: { fontSize: 12, color: "#999" },
  signature: { marginTop: 20 },
  signName: { fontWeight: "bold", marginTop: 10 },
};

export default ResumePreview;
