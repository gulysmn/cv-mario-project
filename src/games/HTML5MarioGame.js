import React, { useState, useEffect } from 'react';

const HTML5MarioGame = ({ cvData, onGameComplete }) => {
    const [completedLevels, setCompletedLevels] = useState([]);
    const [showFullCV, setShowFullCV] = useState(false);
    const [showLevelCV, setShowLevelCV] = useState(false);
    const [currentLevelCV, setCurrentLevelCV] = useState(null);
    const [showJobApplication, setShowJobApplication] = useState(false);
    const [marioReaction, setMarioReaction] = useState(null); // 'happy' veya 'sad'
    const [marioAnimation, setMarioAnimation] = useState(null); // 'jumping' veya 'crying'
    const [cvPiecesUnlocked, setCvPiecesUnlocked] = useState(0); // Açılan CV parça sayısı

    const cvSections = [
        'Kişisel Bilgiler',
        'Eğitim',
        'Deneyim',
        'Yetenekler',
        'Projeler & Sertifikalar'
    ];

    useEffect(() => {
        const handleMessage = (event) => {
            if (event.data.type === 'levelCompleted') {
                console.log('Level completed message received'); // Debug için

                // Sıradaki level'ı tamamla (0,1,2,3,4 sırasıyla)
                const nextLevelIndex = completedLevels.length;

                if (nextLevelIndex < 5) {
                    setCompletedLevels(prev => {
                        const newLevels = [...prev, nextLevelIndex];
                        console.log('New completed levels:', newLevels); // Debug için

                        // CV parçalarını aç
                        setCvPiecesUnlocked(newLevels.length);

                        return newLevels;
                    });

                    showLevelCompletionCV(nextLevelIndex);
                }
            }
        };

        window.addEventListener('message', handleMessage);
        return () => window.removeEventListener('message', handleMessage);
    }, [completedLevels]);

    const showLevelCompletionCV = (levelIndex) => {
        console.log('Showing CV for level:', levelIndex); // Debug için
        setCurrentLevelCV(levelIndex);
        setShowLevelCV(true);
        // Otomatik kapanma süresini kaldırdık - sadece ESC ile kapanacak
    };

    const showFullCVModal = () => {
        setShowFullCV(true);
    };

    const closeFullCV = () => {
        setShowFullCV(false);
        // CV'den çıktıktan sonra iş başvurusu modalını göster
        setTimeout(() => {
            setShowJobApplication(true);
        }, 500);
    };

    const closeLevelCV = () => {
        setShowLevelCV(false);
    };

    const handleJobApplicationResponse = (accepted) => {
        setMarioReaction(accepted ? 'happy' : 'sad');
        setMarioAnimation(accepted ? 'jumping' : 'crying');

        // 3 saniye sonra reaksiyonu temizle ve modalı kapat
        setTimeout(() => {
            setMarioReaction(null);
            setMarioAnimation(null);
            setShowJobApplication(false);
        }, 3000);
    };

    const closeJobApplication = () => {
        setShowJobApplication(false);
        setMarioReaction(null);
        setMarioAnimation(null);
    };

    const generatePDF = () => {
        // PDF oluşturma fonksiyonu
        const printWindow = window.open('', '_blank');
        const cvContent = getFullCVContent();

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>CV - ${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}</title>
                <style>
                    body {
                        font-family: 'Arial', sans-serif;
                        margin: 0;
                        padding: 20px;
                        background: white;
                        color: #333;
                        line-height: 1.6;
                    }
                    .cv-header {
                        text-align: center;
                        border-bottom: 3px solid #667eea;
                        padding-bottom: 20px;
                        margin-bottom: 30px;
                    }
                    .cv-header h1 {
                        color: #667eea;
                        margin-bottom: 10px;
                    }
                    .cv-section {
                        margin-bottom: 25px;
                        page-break-inside: avoid;
                    }
                    .cv-section h3 {
                        color: #667eea;
                        border-bottom: 2px solid #667eea;
                        padding-bottom: 5px;
                        margin-bottom: 15px;
                        font-size: 18px;
                    }
                    .skill-tag {
                        background: #667eea;
                        color: white;
                        padding: 5px 10px;
                        border-radius: 15px;
                        font-size: 12px;
                        font-weight: bold;
                        display: inline-block;
                        margin: 2px;
                    }
                    .experience-item, .education-item, .project-item {
                        margin-bottom: 15px;
                        padding-left: 15px;
                        border-left: 3px solid #667eea;
                    }
                    .footer {
                        text-align: center;
                        margin-top: 30px;
                        padding-top: 20px;
                        border-top: 2px solid #667eea;
                        font-style: italic;
                        color: #666;
                    }
                    @media print {
                        body { margin: 0; }
                        .cv-section { page-break-inside: avoid; }
                    }
                </style>
            </head>
            <body>
                <div class="cv-header">
                    <h1>📄 CV - ${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}</h1>
                    <p><strong>Email:</strong> ${cvData.personalInfo.email}</p>
                    ${cvData.personalInfo.phone ? `<p><strong>Telefon:</strong> ${cvData.personalInfo.phone}</p>` : ''}
                    ${cvData.personalInfo.address ? `<p><strong>Adres:</strong> ${cvData.personalInfo.address}</p>` : ''}
                </div>
                
                <!-- Eğitim -->
                <div class="cv-section">
                    <h3>🎓 Eğitim</h3>
                    ${cvData.education.map(edu => `
                        <div class="education-item">
                            <p><strong>${edu.degree}</strong></p>
                            <p>${edu.school} ${edu.year ? `(${edu.year})` : ''}</p>
                        </div>
                    `).join('')}
                </div>
                
                <!-- Deneyim -->
                <div class="cv-section">
                    <h3>💼 İş Deneyimi</h3>
                    ${cvData.experience.map(exp => `
                        <div class="experience-item">
                            <p><strong>${exp.position}</strong> - ${exp.company}</p>
                            ${exp.duration ? `<p><em>Süre: ${exp.duration}</em></p>` : ''}
                            ${exp.description ? `<p>${exp.description}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
                
                <!-- Yetenekler -->
                <div class="cv-section">
                    <h3>⚡ Yetenekler</h3>
                    <div>
                        ${cvData.skills.map(skill => `
                            <span class="skill-tag">${skill.name} ${skill.level ? `(${skill.level})` : ''}</span>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Projeler -->
                <div class="cv-section">
                    <h3>🚀 Projeler</h3>
                    ${cvData.projects.map(project => `
                        <div class="project-item">
                            <p><strong>${project.name}</strong></p>
                            ${project.description ? `<p>${project.description}</p>` : ''}
                            ${project.technologies ? `<p><em>Teknolojiler: ${project.technologies}</em></p>` : ''}
                        </div>
                    `).join('')}
                </div>
                
                <!-- Sertifikalar -->
                <div class="cv-section">
                    <h3>🏆 Sertifikalar</h3>
                    ${cvData.certifications.map(cert => `
                        <p>• ${cert.name} ${cert.year ? `(${cert.year})` : ''}</p>
                    `).join('')}
                </div>
                
                <div class="footer">
                    <p>Bu CV Mario oyunu ile oluşturulmuştur 🎮</p>
                </div>
            </body>
            </html>
        `);

        printWindow.document.close();
        printWindow.focus();

        // PDF olarak yazdır
        setTimeout(() => {
            printWindow.print();
        }, 500);
    };

    const getSectionIcon = (index) => {
        const icons = ['👤', '🎓', '💼', '⚡', '🚀'];
        return icons[index] || '📄';
    };

    const getCVSectionContentForPDF = (sectionIndex) => {
        switch (sectionIndex) {
            case 0: // Kişisel Bilgiler
                return `
                    <p><strong>Ad Soyad:</strong> ${cvData.personalInfo.firstName} ${cvData.personalInfo.lastName}</p>
                    <p><strong>Email:</strong> ${cvData.personalInfo.email}</p>
                    ${cvData.personalInfo.phone ? `<p><strong>Telefon:</strong> ${cvData.personalInfo.phone}</p>` : ''}
                    ${cvData.personalInfo.address ? `<p><strong>Adres:</strong> ${cvData.personalInfo.address}</p>` : ''}
                `;
            case 1: // Eğitim
                return cvData.education.map((edu, i) => `
                    <div class="education-item">
                        <p><strong>${edu.degree}</strong></p>
                        <p>${edu.school} ${edu.year ? `(${edu.year})` : ''}</p>
                    </div>
                `).join('');
            case 2: // Deneyim
                return cvData.experience.map((exp, i) => `
                    <div class="experience-item">
                        <p><strong>${exp.position}</strong> - ${exp.company}</p>
                        ${exp.duration ? `<p><em>Süre: ${exp.duration}</em></p>` : ''}
                        ${exp.description ? `<p>${exp.description}</p>` : ''}
                    </div>
                `).join('');
            case 3: // Yetenekler
                return `
                    <div>
                        ${cvData.skills.map((skill, i) => `
                            <span class="skill-tag">${skill.name} ${skill.level ? `(${skill.level})` : ''}</span>
                        `).join('')}
                    </div>
                `;
            case 4: // Projeler & Sertifikalar
                return `
                    <h4>🚀 Projeler</h4>
                    ${cvData.projects.map((project, i) => `
                        <div class="project-item">
                            <p><strong>${project.name}</strong></p>
                            ${project.description ? `<p>${project.description}</p>` : ''}
                            ${project.technologies ? `<p><em>Teknolojiler: ${project.technologies}</em></p>` : ''}
                        </div>
                    `).join('')}
                    <h4>🏆 Sertifikalar</h4>
                    ${cvData.certifications.map((cert, i) => `
                        <p>• ${cert.name} ${cert.year ? `(${cert.year})` : ''}</p>
                    `).join('')}
                `;
            default:
                return '<p>Bilinmeyen bölüm</p>';
        }
    };

    const getCVSectionContent = (sectionIndex) => {
        switch (sectionIndex) {
            case 0: // Kişisel Bilgiler
                return (
                    <div>
                        <h3>👤 Kişisel Bilgiler</h3>
                        <p><strong>Ad Soyad:</strong> {cvData.personalInfo.firstName} {cvData.personalInfo.lastName}</p>
                        <p><strong>Email:</strong> {cvData.personalInfo.email}</p>
                        {cvData.personalInfo.phone && <p><strong>Telefon:</strong> {cvData.personalInfo.phone}</p>}
                        {cvData.personalInfo.address && <p><strong>Adres:</strong> {cvData.personalInfo.address}</p>}
                    </div>
                );
            case 1: // Eğitim
                return (
                    <div>
                        <h3>🎓 Eğitim</h3>
                        {cvData.education.map((edu, i) => (
                            <div key={i} style={{ marginBottom: '10px' }}>
                                <p><strong>{edu.degree}</strong></p>
                                <p>{edu.school} {edu.year && `(${edu.year})`}</p>
                            </div>
                        ))}
                    </div>
                );
            case 2: // Deneyim
                return (
                    <div>
                        <h3>💼 İş Deneyimi</h3>
                        {cvData.experience.map((exp, i) => (
                            <div key={i} style={{ marginBottom: '15px' }}>
                                <p><strong>{exp.position}</strong> - {exp.company}</p>
                                {exp.duration && <p><em>Süre: {exp.duration}</em></p>}
                                {exp.description && <p>{exp.description}</p>}
                            </div>
                        ))}
                    </div>
                );
            case 3: // Yetenekler
                return (
                    <div>
                        <h3>⚡ Yetenekler</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {cvData.skills.map((skill, i) => (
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
                    </div>
                );
            case 4: // Projeler & Sertifikalar
                return (
                    <div>
                        <h3>🚀 Projeler</h3>
                        {cvData.projects.map((project, i) => (
                            <div key={i} style={{ marginBottom: '15px' }}>
                                <p><strong>{project.name}</strong></p>
                                {project.description && <p>{project.description}</p>}
                                {project.technologies && (
                                    <p><em>Teknolojiler: {project.technologies}</em></p>
                                )}
                            </div>
                        ))}
                        <h3>🏆 Sertifikalar</h3>
                        {cvData.certifications.map((cert, i) => (
                            <p key={i}>{cert.name} {cert.year && `(${cert.year})`}</p>
                        ))}
                    </div>
                );
            default:
                return <p>Bilinmeyen bölüm</p>;
        }
    };

    const getFullCVContent = () => {
        return (
            <div style={{ padding: '20px', maxHeight: '80vh', overflowY: 'auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#667eea' }}>
                    📄 TAM CV - {cvData.personalInfo.firstName} {cvData.personalInfo.lastName}
                </h2>

                {/* Kişisel Bilgiler */}
                <div style={{
                    marginBottom: '25px',
                    padding: '20px',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(102, 126, 234, 0.05)'
                }}>
                    <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '5px', marginBottom: '15px' }}>
                        👤 Kişisel Bilgiler
                    </h3>
                    <p><strong>Ad Soyad:</strong> {cvData.personalInfo.firstName} {cvData.personalInfo.lastName}</p>
                    <p><strong>Email:</strong> {cvData.personalInfo.email}</p>
                    {cvData.personalInfo.phone && <p><strong>Telefon:</strong> {cvData.personalInfo.phone}</p>}
                    {cvData.personalInfo.address && <p><strong>Adres:</strong> {cvData.personalInfo.address}</p>}
                </div>

                {/* Eğitim */}
                <div style={{
                    marginBottom: '25px',
                    padding: '20px',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(102, 126, 234, 0.05)'
                }}>
                    <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '5px', marginBottom: '15px' }}>
                        🎓 Eğitim
                    </h3>
                    {cvData.education.map((edu, i) => (
                        <div key={i} style={{ marginBottom: '10px' }}>
                            <p><strong>{edu.degree}</strong></p>
                            <p>{edu.school} {edu.year && `(${edu.year})`}</p>
                        </div>
                    ))}
                </div>

                {/* Deneyim */}
                <div style={{
                    marginBottom: '25px',
                    padding: '20px',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(102, 126, 234, 0.05)'
                }}>
                    <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '5px', marginBottom: '15px' }}>
                        💼 İş Deneyimi
                    </h3>
                    {cvData.experience.map((exp, i) => (
                        <div key={i} style={{ marginBottom: '15px' }}>
                            <p><strong>{exp.position}</strong> - {exp.company}</p>
                            {exp.duration && <p><em>Süre: {exp.duration}</em></p>}
                            {exp.description && <p>{exp.description}</p>}
                        </div>
                    ))}
                </div>

                {/* Yetenekler */}
                <div style={{
                    marginBottom: '25px',
                    padding: '20px',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(102, 126, 234, 0.05)'
                }}>
                    <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '5px', marginBottom: '15px' }}>
                        ⚡ Yetenekler
                    </h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {cvData.skills.map((skill, i) => (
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
                </div>

                {/* Projeler */}
                <div style={{
                    marginBottom: '25px',
                    padding: '20px',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(102, 126, 234, 0.05)'
                }}>
                    <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '5px', marginBottom: '15px' }}>
                        🚀 Projeler
                    </h3>
                    {cvData.projects.map((project, i) => (
                        <div key={i} style={{ marginBottom: '15px' }}>
                            <p><strong>{project.name}</strong></p>
                            {project.description && <p>{project.description}</p>}
                            {project.technologies && (
                                <p><em>Teknolojiler: {project.technologies}</em></p>
                            )}
                        </div>
                    ))}
                </div>

                {/* Sertifikalar */}
                <div style={{
                    marginBottom: '25px',
                    padding: '20px',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(102, 126, 234, 0.05)'
                }}>
                    <h3 style={{ color: '#667eea', borderBottom: '2px solid #667eea', paddingBottom: '5px', marginBottom: '15px' }}>
                        🏆 Sertifikalar
                    </h3>
                    {cvData.certifications.map((cert, i) => (
                        <p key={i}>{cert.name} {cert.year && `(${cert.year})`}</p>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '30px', paddingTop: '20px', borderTop: '2px solid #667eea' }}>
                    <button
                        onClick={generatePDF}
                        style={{
                            background: '#667eea',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            fontSize: '16px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
                        }}
                    >
                        📄 PDF İndir
                    </button>
                </div>
            </div>
        );
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            if (showFullCV) {
                closeFullCV();
            } else if (showLevelCV) {
                closeLevelCV();
            } else if (showJobApplication) {
                closeJobApplication();
            }
        } else if (e.key >= '1' && e.key <= '5') {
            const sectionIndex = parseInt(e.key) - 1;
            if (completedLevels.includes(sectionIndex)) {
                setCurrentLevelCV(sectionIndex);
                setShowLevelCV(true);
            }
        } else if (e.key === 'c' || e.key === 'C') {
            // Debug için console.log ekleyelim
            console.log('C tuşuna basıldı! cvPiecesUnlocked:', cvPiecesUnlocked, 'completedLevels:', completedLevels);

            // CV parçaları açıldıysa tam CV'yi göster (5 level gerekli)
            if (cvPiecesUnlocked >= 5) {
                console.log('Tam CV gösteriliyor...');
                showFullCVModal();
            } else {
                console.log('Yeterli level tamamlanmadı, hiçbir şey yapılmıyor...');
                // Hiçbir feedback verme
            }
        }
    };

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [completedLevels, showFullCV, showLevelCV, showJobApplication]);

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            position: 'relative',
            backgroundColor: '#000',
            display: 'flex'
        }}>
            {/* Oyun Canvas - Sol Taraf */}
            <div style={{
                flex: '1',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <iframe
                    src="/mariohtml5/main.html"
                    style={{
                        width: '100%',
                        height: '100%',
                        border: 'none',
                        transform: 'scale(1.5)',
                        transformOrigin: 'center center',
                        maxWidth: '100%',
                        maxHeight: '100%'
                    }}
                    title="Mario Game"
                />
            </div>

            {/* Sağ Panel - Kontroller ve Level İlerlemesi */}
            <div style={{
                width: '350px',
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                borderLeft: '2px solid rgba(255, 255, 255, 0.2)'
            }}>
                {/* Kontroller */}
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '15px',
                    fontSize: '16px',
                    border: '2px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h3 style={{ marginBottom: '15px', color: '#ff6b6b', textAlign: 'center' }}>🎮 Kontroller</h3>
                    <div style={{ marginBottom: '15px' }}>
                        <p style={{ marginBottom: '8px' }}><strong>Mario:</strong></p>
                        <p style={{ marginBottom: '5px' }}>⬅️➡️ Hareket</p>
                        <p style={{ marginBottom: '5px' }}>⬆️ Zıplama</p>
                        <p style={{ marginBottom: '5px' }}>⬇️ Çömelme</p>
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <p style={{ marginBottom: '8px' }}><strong>CV:</strong></p>
                        <p style={{ marginBottom: '5px' }}>1-5: Tamamlanan CV Bölümleri</p>
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <p style={{ marginBottom: '8px' }}><strong>Tam CV:</strong></p>
                        <p style={{ marginBottom: '5px' }}>C: Tam CV</p>
                        <p style={{ marginBottom: '5px' }}>ESC: Kapat</p>
                    </div>
                    <div style={{
                        textAlign: 'center',
                        padding: '10px',
                        backgroundColor: 'rgba(76, 175, 80, 0.2)',
                        borderRadius: '8px',
                        border: '1px solid #4CAF50',
                        marginBottom: '10px'
                    }}>
                        <p style={{ color: '#4CAF50', fontWeight: 'bold', margin: 0 }}>
                            Tamamlanan Level'lar: {completedLevels.length}/5
                        </p>
                    </div>

                </div>

                {/* Level İlerlemesi */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    padding: '15px',
                    borderRadius: '10px',
                    marginBottom: '15px',
                    border: '2px solid #ddd'
                }}>
                    <h3 style={{ margin: '0 0 10px 0', color: '#333', fontSize: '16px' }}>
                        📊 Level İlerlemesi
                    </h3>
                    <div style={{ fontSize: '12px', lineHeight: '1.4' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '5px',
                            opacity: cvPiecesUnlocked >= 1 ? 1 : 0.5
                        }}>
                            <span style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: cvPiecesUnlocked >= 1 ? '#667eea' : '#ccc',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                color: 'white',
                                marginRight: '8px'
                            }}>
                                {cvPiecesUnlocked >= 1 ? '✓' : '1'}
                            </span>
                            <span style={{ color: '#333' }}>
                                Contact Bilgileri
                            </span>
                        </div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '5px',
                            opacity: cvPiecesUnlocked >= 2 ? 1 : 0.5
                        }}>
                            <span style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: cvPiecesUnlocked >= 2 ? '#4CAF50' : '#ccc',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                color: 'white',
                                marginRight: '8px'
                            }}>
                                {cvPiecesUnlocked >= 2 ? '✓' : '2'}
                            </span>
                            <span style={{ color: '#333' }}>
                                Eğitim & Deneyim
                            </span>
                        </div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '5px',
                            opacity: cvPiecesUnlocked >= 3 ? 1 : 0.5
                        }}>
                            <span style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: cvPiecesUnlocked >= 3 ? '#FF9800' : '#ccc',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                color: 'white',
                                marginRight: '8px'
                            }}>
                                {cvPiecesUnlocked >= 3 ? '✓' : '3'}
                            </span>
                            <span style={{ color: '#333' }}>
                                Yetenekler & Projeler
                            </span>
                        </div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '5px',
                            opacity: cvPiecesUnlocked >= 4 ? 1 : 0.5
                        }}>
                            <span style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: cvPiecesUnlocked >= 4 ? '#9C27B0' : '#ccc',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                color: 'white',
                                marginRight: '8px'
                            }}>
                                {cvPiecesUnlocked >= 4 ? '✓' : '4'}
                            </span>
                            <span style={{ color: '#333' }}>
                                Sertifikalar & Diller
                            </span>
                        </div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            marginBottom: '5px',
                            opacity: cvPiecesUnlocked >= 5 ? 1 : 0.5
                        }}>
                            <span style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: cvPiecesUnlocked >= 5 ? '#2196F3' : '#ccc',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10px',
                                color: 'white',
                                marginRight: '8px'
                            }}>
                                {cvPiecesUnlocked >= 5 ? '✓' : '5'}
                            </span>
                            <span style={{ color: '#333' }}>
                                Etkinlikler & Tam CV
                            </span>
                        </div>
                    </div>
                </div>

                {/* Tam Ekran Butonu */}
                <button
                    onClick={() => {
                        if (!document.fullscreenElement) {
                            document.documentElement.requestFullscreen();
                        } else {
                            document.exitFullscreen();
                        }
                    }}
                    style={{
                        background: 'rgba(0, 0, 0, 0.8)',
                        color: 'white',
                        border: '2px solid #4CAF50',
                        padding: '15px 20px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        transition: 'all 0.3s ease',
                        width: '100%'
                    }}
                    onMouseOver={(e) => {
                        e.target.style.backgroundColor = 'rgba(76, 175, 80, 0.3)';
                        e.target.style.transform = 'scale(1.02)';
                    }}
                    onMouseOut={(e) => {
                        e.target.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
                        e.target.style.transform = 'scale(1)';
                    }}
                >
                    ⛶ Tam Ekran
                </button>
            </div>

            {/* Level Tamamlama CV Modal */}
            {showLevelCV && currentLevelCV !== null && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'white',
                        padding: '30px',
                        borderRadius: '20px',
                        maxWidth: '600px',
                        maxHeight: '80vh',
                        overflowY: 'auto',
                        border: '3px solid #667eea',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                    }}>
                        <h2 style={{
                            textAlign: 'center',
                            marginBottom: '20px',
                            color: '#667eea',
                            fontSize: '24px'
                        }}>
                            🎉 Level {currentLevelCV + 1} Tamamlandı!
                        </h2>
                        {getCVSectionContent(currentLevelCV)}
                        <p style={{
                            textAlign: 'center',
                            marginTop: '20px',
                            color: '#666',
                            fontSize: '14px'
                        }}>
                            ESC tuşu ile oyuna dön ve devam et!
                        </p>
                    </div>
                </div>
            )}

            {/* Tam CV Modal */}
            {showFullCV && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'white',
                        borderRadius: '20px',
                        maxWidth: '90vw',
                        maxHeight: '90vh',
                        overflow: 'hidden',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                    }}>
                        {getFullCVContent()}
                    </div>
                </div>
            )}

            {/* İş Başvurusu Modal */}
            {showJobApplication && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'white',
                        padding: '40px',
                        borderRadius: '20px',
                        maxWidth: '600px',
                        textAlign: 'center',
                        border: '3px solid #667eea',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                    }}>
                        {!marioReaction ? (
                            <>
                                <div style={{
                                    fontSize: '80px',
                                    marginBottom: '20px',
                                    animation: 'bounce 1s infinite'
                                }}>
                                    🎮
                                </div>
                                <h2 style={{
                                    marginBottom: '20px',
                                    color: '#667eea',
                                    fontSize: '28px'
                                }}>
                                    BENİ İŞE ALIR MISINIZ?
                                </h2>
                                <div style={{
                                    fontSize: '60px',
                                    marginBottom: '30px',
                                    animation: 'pulse 2s infinite'
                                }}>
                                    😢
                                </div>
                                <p style={{
                                    marginBottom: '30px',
                                    fontSize: '18px',
                                    color: '#666',
                                    lineHeight: '1.6'
                                }}>
                                    Mario CV'sini tamamladı ve şimdi iş arıyor!<br />
                                    Onu işe almak ister misiniz?
                                </p>
                                <div style={{
                                    display: 'flex',
                                    gap: '20px',
                                    justifyContent: 'center'
                                }}>
                                    <button
                                        onClick={() => handleJobApplicationResponse(true)}
                                        style={{
                                            background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                                            color: 'white',
                                            border: 'none',
                                            padding: '15px 30px',
                                            borderRadius: '10px',
                                            fontSize: '18px',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            boxShadow: '0 4px 8px rgba(76, 175, 80, 0.3)',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseOver={(e) => {
                                            e.target.style.transform = 'scale(1.05)';
                                            e.target.style.boxShadow = '0 6px 12px rgba(76, 175, 80, 0.4)';
                                        }}
                                        onMouseOut={(e) => {
                                            e.target.style.transform = 'scale(1)';
                                            e.target.style.boxShadow = '0 4px 8px rgba(76, 175, 80, 0.3)';
                                        }}
                                    >
                                        ✅ EVET!
                                    </button>
                                    <button
                                        onClick={() => handleJobApplicationResponse(false)}
                                        style={{
                                            background: 'linear-gradient(45deg, #f44336, #d32f2f)',
                                            color: 'white',
                                            border: 'none',
                                            padding: '15px 30px',
                                            borderRadius: '10px',
                                            fontSize: '18px',
                                            cursor: 'pointer',
                                            fontWeight: 'bold',
                                            boxShadow: '0 4px 8px rgba(244, 67, 54, 0.3)',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseOver={(e) => {
                                            e.target.style.transform = 'scale(1.05)';
                                            e.target.style.boxShadow = '0 6px 12px rgba(244, 67, 54, 0.4)';
                                        }}
                                        onMouseOut={(e) => {
                                            e.target.style.transform = 'scale(1)';
                                            e.target.style.boxShadow = '0 4px 8px rgba(244, 67, 54, 0.3)';
                                        }}
                                    >
                                        ❌ HAYIR
                                    </button>
                                </div>
                                <p style={{
                                    marginTop: '20px',
                                    color: '#999',
                                    fontSize: '14px'
                                }}>
                                    ESC tuşu ile oyuna dönebilirsiniz
                                </p>
                            </>
                        ) : (
                            <div style={{
                                animation: marioReaction === 'happy' ? 'jump 0.5s ease-in-out' : 'shake 0.5s ease-in-out'
                            }}>
                                <div style={{
                                    fontSize: '100px',
                                    marginBottom: '20px'
                                }}>
                                    {marioReaction === 'happy' ? '🎉' : '😭'}
                                </div>
                                <h2 style={{
                                    marginBottom: '20px',
                                    color: marioReaction === 'happy' ? '#4CAF50' : '#f44336',
                                    fontSize: '24px'
                                }}>
                                    {marioReaction === 'happy' ? 'Mario Zıplıyor!' : 'Mario Ağlıyor!'}
                                </h2>
                                <p style={{
                                    marginBottom: '20px',
                                    fontSize: '18px',
                                    color: '#666'
                                }}>
                                    {marioReaction === 'happy'
                                        ? '🎮 Mario çok mutlu! İşe alındı ve zıplıyor!'
                                        : '💔 Mario çok üzgün! Yerlere yatıp ağlıyor...'
                                    }
                                </p>

                                {/* Mario Sprite Animasyonu */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginBottom: '20px',
                                    height: '120px'
                                }}>
                                    {marioAnimation === 'jumping' ? (
                                        <div style={{
                                            width: '80px',
                                            height: '80px',
                                            backgroundImage: 'url(/mariohtml5/images/mariosheet.png)',
                                            backgroundSize: 'auto 80px',
                                            animation: 'marioJump 0.8s infinite',
                                            imageRendering: 'pixelated'
                                        }} />
                                    ) : marioAnimation === 'crying' ? (
                                        <div style={{
                                            width: '80px',
                                            height: '80px',
                                            backgroundImage: 'url(/mariohtml5/images/mariosheet.png)',
                                            backgroundSize: 'auto 80px',
                                            backgroundPosition: '0 -80px',
                                            animation: 'marioCry 1s infinite',
                                            imageRendering: 'pixelated'
                                        }} />
                                    ) : (
                                        <div style={{
                                            fontSize: '60px',
                                            animation: marioReaction === 'happy' ? 'bounce 1s infinite' : 'shake 0.5s infinite'
                                        }}>
                                            {marioReaction === 'happy' ? '🦘' : '😢'}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default HTML5MarioGame;