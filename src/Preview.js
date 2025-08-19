import React from "react";

export default function Preview({ personalInfo, education, experience, skills, projects, certifications }) {
    return (
        <div className="preview-container">
            <h2 style={{ color: '#667eea', marginBottom: '20px', textAlign: 'center' }}>
                📄 CV Önizleme
            </h2>

            {/* Kişisel Bilgiler */}
            <section style={{ marginBottom: '20px', padding: '15px', border: '2px solid #667eea', borderRadius: '10px' }}>
                <h3 style={{ color: '#667eea', marginBottom: '10px' }}>👤 Kişisel Bilgiler</h3>
                <p><strong>Ad Soyad:</strong> {personalInfo.firstName} {personalInfo.lastName}</p>
                <p><strong>Email:</strong> {personalInfo.email}</p>
                {personalInfo.phone && <p><strong>Telefon:</strong> {personalInfo.phone}</p>}
                {personalInfo.address && <p><strong>Adres:</strong> {personalInfo.address}</p>}
            </section>

            {/* Eğitim */}
            {education.length > 0 && education[0].degree && (
                <section style={{ marginBottom: '20px', padding: '15px', border: '2px solid #667eea', borderRadius: '10px' }}>
                    <h3 style={{ color: '#667eea', marginBottom: '10px' }}>🎓 Eğitim</h3>
                    {education.map((edu, i) => (
                        <div key={i} style={{ marginBottom: '10px' }}>
                            <p><strong>{edu.degree}</strong></p>
                            <p>{edu.school} {edu.year && `(${edu.year})`}</p>
                        </div>
                    ))}
                </section>
            )}

            {/* İş Deneyimi */}
            {experience.length > 0 && experience[0].position && (
                <section style={{ marginBottom: '20px', padding: '15px', border: '2px solid #667eea', borderRadius: '10px' }}>
                    <h3 style={{ color: '#667eea', marginBottom: '10px' }}>💼 İş Deneyimi</h3>
                    {experience.map((exp, i) => (
                        <div key={i} style={{ marginBottom: '15px' }}>
                            <p><strong>{exp.position}</strong> - {exp.company}</p>
                            {exp.duration && <p><em>Süre: {exp.duration}</em></p>}
                            {exp.description && <p>{exp.description}</p>}
                        </div>
                    ))}
                </section>
            )}

            {/* Yetenekler */}
            {skills.length > 0 && skills[0].name && (
                <section style={{ marginBottom: '20px', padding: '15px', border: '2px solid #667eea', borderRadius: '10px' }}>
                    <h3 style={{ color: '#667eea', marginBottom: '10px' }}>⚡ Yetenekler</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {skills.map((skill, i) => (
                            <span key={i} style={{
                                background: '#667eea',
                                color: 'white',
                                padding: '5px 10px',
                                borderRadius: '15px',
                                fontSize: '12px',
                                fontWeight: 'bold'
                            }}>
                                {skill.name} {skill.level && `(${skill.level})`}
                            </span>
                        ))}
                    </div>
                </section>
            )}

            {/* Projeler */}
            {projects.length > 0 && projects[0].name && (
                <section style={{ marginBottom: '20px', padding: '15px', border: '2px solid #667eea', borderRadius: '10px' }}>
                    <h3 style={{ color: '#667eea', marginBottom: '10px' }}>🚀 Projeler</h3>
                    {projects.map((project, i) => (
                        <div key={i} style={{ marginBottom: '15px' }}>
                            <p><strong>{project.name}</strong></p>
                            {project.description && <p>{project.description}</p>}
                            {project.technologies && (
                                <p><em>Teknolojiler: {project.technologies}</em></p>
                            )}
                        </div>
                    ))}
                </section>
            )}

            {/* Sertifikalar */}
            {certifications.length > 0 && certifications[0].name && (
                <section style={{ marginBottom: '20px', padding: '15px', border: '2px solid #667eea', borderRadius: '10px' }}>
                    <h3 style={{ color: '#667eea', marginBottom: '10px' }}>🏆 Sertifikalar</h3>
                    {certifications.map((cert, i) => (
                        <p key={i}>{cert.name} {cert.year && `(${cert.year})`}</p>
                    ))}
                </section>
            )}

            {/* Oyun Bilgisi */}
            <div style={{
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                color: 'white',
                padding: '20px',
                borderRadius: '10px',
                textAlign: 'center',
                marginTop: '20px'
            }}>
                <h3 style={{ marginBottom: '10px' }}>🎮 Mario Oyunu Hakkında</h3>
                <p>CV bilgilerini girdikten sonra "Süper Mario CV Oyununu Başlat" butonuna tıklayın!</p>
                <p style={{ fontSize: '14px', marginTop: '10px' }}>
                    <strong>Level 1:</strong> Kişisel Bilgiler | <strong>Level 2:</strong> Eğitim | <strong>Level 3:</strong> Deneyim<br />
                    <strong>Level 4:</strong> Yetenekler | <strong>Level 5:</strong> Projeler & Sertifikalar
                </p>
            </div>
        </div>
    );
}
