import React, { useState } from "react";
import HTML5MarioGame from "./games/HTML5MarioGame";
import "./App.css";

export default function App() {
    const [personalInfo, setPersonalInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
    });

    const [education, setEducation] = useState([{ degree: "", school: "", year: "" }]);
    const [experience, setExperience] = useState([{ position: "", company: "", duration: "", description: "" }]);
    const [skills, setSkills] = useState([{ name: "", level: "" }]);
    const [projects, setProjects] = useState([{ name: "", description: "", technologies: "" }]);
    const [certifications, setCertifications] = useState([{ name: "", year: "" }]);

    const [gameStarted, setGameStarted] = useState(false);

    const handleChange = (e, section, index = null, field = null) => {
        if (section === "personal") {
            setPersonalInfo({ ...personalInfo, [e.target.name]: e.target.value });
        } else if (section === "education") {
            const newEducation = [...education];
            newEducation[index][field] = e.target.value;
            setEducation(newEducation);
        } else if (section === "experience") {
            const newExp = [...experience];
            newExp[index][field] = e.target.value;
            setExperience(newExp);
        } else if (section === "skills") {
            const newSkills = [...skills];
            newSkills[index][field] = e.target.value;
            setSkills(newSkills);
        } else if (section === "projects") {
            const newProjects = [...projects];
            newProjects[index][field] = e.target.value;
            setProjects(newProjects);
        } else if (section === "certifications") {
            const newCert = [...certifications];
            newCert[index][field] = e.target.value;
            setCertifications(newCert);
        }
    };

    const addField = (section) => {
        if (section === "education") setEducation([...education, { degree: "", school: "", year: "" }]);
        if (section === "experience") setExperience([...experience, { position: "", company: "", duration: "", description: "" }]);
        if (section === "skills") setSkills([...skills, { name: "", level: "" }]);
        if (section === "projects") setProjects([...projects, { name: "", description: "", technologies: "" }]);
        if (section === "certifications") setCertifications([...certifications, { name: "", year: "" }]);
    };

    const removeField = (section, index) => {
        if (section === "education" && education.length > 1) {
            setEducation(education.filter((_, i) => i !== index));
        } else if (section === "experience" && experience.length > 1) {
            setExperience(experience.filter((_, i) => i !== index));
        } else if (section === "skills" && skills.length > 1) {
            setSkills(skills.filter((_, i) => i !== index));
        } else if (section === "projects" && projects.length > 1) {
            setProjects(projects.filter((_, i) => i !== index));
        } else if (section === "certifications" && certifications.length > 1) {
            setCertifications(certifications.filter((_, i) => i !== index));
        }
    };

    const startGame = () => {
        const hasPersonalInfo = personalInfo.firstName && personalInfo.lastName && personalInfo.email;
        const hasEducation = education.length > 0 && education[0].degree && education[0].school;
        const hasExperience = experience.length > 0 && experience[0].position && experience[0].company;
        const hasSkills = skills.length > 0 && skills[0].name;

        if (hasPersonalInfo && hasEducation && hasExperience && hasSkills) {
            setGameStarted(true);
        } else {
            alert("Lütfen en az kişisel bilgiler, bir eğitim, bir iş deneyimi ve bir yetenek girin!");
        }
    };

    const cvData = {
        personalInfo,
        education,
        experience,
        skills,
        projects,
        certifications
    };

    if (gameStarted) {
        return (
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                margin: 0,
                padding: 0,
                overflow: 'hidden',
                backgroundColor: '#000'
            }}>
                <HTML5MarioGame cvData={cvData} onGameComplete={() => { }} />
            </div>
        );
    }

    return (
        <div className="app-container">
            <h1 className="title">🎮 CV Mario Oyunu Oluşturucu 🎮</h1>
            <p className="subtitle">CV bilgilerini gir ve Mario oyununda level'ları tamamlayarak CV'ni keşfet!</p>

            {/* Form Alanları */}
            <section>
                <h2>👤 Kişisel Bilgiler</h2>
                <div className="form-grid">
                    <input
                        name="firstName"
                        value={personalInfo.firstName}
                        onChange={(e) => handleChange(e, "personal")}
                        placeholder="Ad"
                        required
                    />
                    <input
                        name="lastName"
                        value={personalInfo.lastName}
                        onChange={(e) => handleChange(e, "personal")}
                        placeholder="Soyad"
                        required
                    />
                    <input
                        name="email"
                        value={personalInfo.email}
                        onChange={(e) => handleChange(e, "personal")}
                        placeholder="E-mail"
                        type="email"
                        required
                    />
                    <input
                        name="phone"
                        value={personalInfo.phone}
                        onChange={(e) => handleChange(e, "personal")}
                        placeholder="Telefon"
                    />
                    <input
                        name="address"
                        value={personalInfo.address}
                        onChange={(e) => handleChange(e, "personal")}
                        placeholder="Adres"
                    />
                </div>
            </section>

            <section>
                <h2>🎓 Eğitim Bilgileri</h2>
                {education.map((edu, i) => (
                    <div key={i} className="form-grid-edu">
                        <input
                            value={edu.degree}
                            onChange={(e) => handleChange(e, "education", i, "degree")}
                            placeholder="Derece/Bölüm"
                            required={i === 0}
                        />
                        <input
                            value={edu.school}
                            onChange={(e) => handleChange(e, "education", i, "school")}
                            placeholder="Okul/Üniversite"
                            required={i === 0}
                        />
                        <input
                            value={edu.year}
                            onChange={(e) => handleChange(e, "education", i, "year")}
                            placeholder="Yıl"
                        />
                        {education.length > 1 && (
                            <button
                                onClick={() => removeField("education", i)}
                                className="btn-remove"
                            >
                                ❌
                            </button>
                        )}
                    </div>
                ))}
                <button onClick={() => addField("education")} className="btn-add">+ Eğitim Ekle</button>
            </section>

            <section>
                <h2>💼 İş Deneyimi</h2>
                {experience.map((exp, i) => (
                    <div key={i} className="form-grid-exp">
                        <input
                            value={exp.position}
                            onChange={(e) => handleChange(e, "experience", i, "position")}
                            placeholder="Pozisyon"
                            required={i === 0}
                        />
                        <input
                            value={exp.company}
                            onChange={(e) => handleChange(e, "experience", i, "company")}
                            placeholder="Şirket"
                            required={i === 0}
                        />
                        <input
                            value={exp.duration}
                            onChange={(e) => handleChange(e, "experience", i, "duration")}
                            placeholder="Süre (örn: 2020-2023)"
                        />
                        <textarea
                            value={exp.description}
                            onChange={(e) => handleChange(e, "experience", i, "description")}
                            placeholder="Açıklama"
                            rows="3"
                        />
                        {experience.length > 1 && (
                            <button
                                onClick={() => removeField("experience", i)}
                                className="btn-remove"
                            >
                                ❌
                            </button>
                        )}
                    </div>
                ))}
                <button onClick={() => addField("experience")} className="btn-add">+ Deneyim Ekle</button>
            </section>

            <section>
                <h2>⚡ Yetenekler</h2>
                {skills.map((skill, i) => (
                    <div key={i} className="form-grid-skill">
                        <input
                            value={skill.name}
                            onChange={(e) => handleChange(e, "skills", i, "name")}
                            placeholder="Yetenek (örn: JavaScript)"
                            required={i === 0}
                        />
                        <select
                            value={skill.level}
                            onChange={(e) => handleChange(e, "skills", i, "level")}
                            className="skill-level"
                        >
                            <option value="">Seviye Seç</option>
                            <option value="Başlangıç">Başlangıç</option>
                            <option value="Orta">Orta</option>
                            <option value="İleri">İleri</option>
                            <option value="Uzman">Uzman</option>
                        </select>
                        {skills.length > 1 && (
                            <button
                                onClick={() => removeField("skills", i)}
                                className="btn-remove"
                            >
                                ❌
                            </button>
                        )}
                    </div>
                ))}
                <button onClick={() => addField("skills")} className="btn-add">+ Yetenek Ekle</button>
            </section>

            <section>
                <h2>🚀 Projeler</h2>
                {projects.map((project, i) => (
                    <div key={i} className="form-grid-project">
                        <input
                            value={project.name}
                            onChange={(e) => handleChange(e, "projects", i, "name")}
                            placeholder="Proje Adı"
                        />
                        <textarea
                            value={project.description}
                            onChange={(e) => handleChange(e, "projects", i, "description")}
                            placeholder="Proje Açıklaması"
                            rows="3"
                        />
                        <input
                            value={project.technologies}
                            onChange={(e) => handleChange(e, "projects", i, "technologies")}
                            placeholder="Kullanılan Teknolojiler"
                        />
                        {projects.length > 1 && (
                            <button
                                onClick={() => removeField("projects", i)}
                                className="btn-remove"
                            >
                                ❌
                            </button>
                        )}
                    </div>
                ))}
                <button onClick={() => addField("projects")} className="btn-add">+ Proje Ekle</button>
            </section>

            <section>
                <h2>🏆 Sertifikalar</h2>
                {certifications.map((cert, i) => (
                    <div key={i} className="form-grid-cert">
                        <input
                            value={cert.name}
                            onChange={(e) => handleChange(e, "certifications", i, "name")}
                            placeholder="Sertifika Adı"
                        />
                        <input
                            value={cert.year}
                            onChange={(e) => handleChange(e, "certifications", i, "year")}
                            placeholder="Yıl"
                        />
                        {certifications.length > 1 && (
                            <button
                                onClick={() => removeField("certifications", i)}
                                className="btn-remove"
                            >
                                ❌
                            </button>
                        )}
                    </div>
                ))}
                <button onClick={() => addField("certifications")} className="btn-add">+ Sertifika Ekle</button>
            </section>

            {/* Oyun Başlatma */}
            <div className="preview-section">
                <div style={{
                    background: 'linear-gradient(45deg, #667eea, #764ba2)',
                    color: 'white',
                    padding: '30px',
                    borderRadius: '15px',
                    textAlign: 'center',
                    marginBottom: '20px'
                }}>
                    <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>🎮 Mario Oyunu Hakkında</h3>
                    <p style={{ fontSize: '16px', marginBottom: '15px' }}>
                        CV bilgilerini girdikten sonra "Süper Mario CV Oyununu Başlat" butonuna tıklayın!
                    </p>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '10px',
                        marginTop: '20px'
                    }}>
                        <div><strong>Level 1:</strong> Kişisel Bilgiler</div>
                        <div><strong>Level 2:</strong> Eğitim</div>
                        <div><strong>Level 3:</strong> Deneyim</div>
                        <div><strong>Level 4:</strong> Yetenekler</div>
                        <div><strong>Level 5:</strong> Projeler & Sertifikalar</div>
                    </div>
                </div>

                <button
                    style={{
                        fontSize: '28px',
                        padding: '25px 60px',
                        background: 'linear-gradient(45deg, #ff6b6b, #ff8e53)',
                        border: 'none',
                        borderRadius: '25px',
                        color: 'white',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 10px 30px rgba(255, 107, 107, 0.4)',
                        transform: 'scale(1)',
                        transition: 'all 0.3s ease',
                        marginTop: '20px'
                    }}
                    onClick={startGame}
                    onMouseOver={(e) => {
                        e.target.style.transform = 'scale(1.05)';
                        e.target.style.boxShadow = '0 15px 35px rgba(255, 107, 107, 0.6)';
                    }}
                    onMouseOut={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.boxShadow = '0 10px 30px rgba(255, 107, 107, 0.4)';
                    }}
                >
                    🎮 SÜPER MARİO CV OYUNUNU BAŞLAT! 🎮
                </button>
            </div>
        </div>
    );
}