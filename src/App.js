import React, { useState, useEffect } from "react";
import HTML5MarioGame from "./games/HTML5MarioGame";
import { getRealCvData } from "./utils/cvParser";
import "./App.css";

export default function App() {
    const [cvData, setCvData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [gameStarted, setGameStarted] = useState(false);

    const loadCvData = async () => {
        setLoading(true);
        setError(null);

        try {
            // Simüle edilmiş yükleme süresi
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Gerçek CV verilerini al
            const realCvData = getRealCvData();
            console.log('Yüklenen CV verisi:', realCvData);
            setCvData(realCvData);
            setLoading(false);
        } catch (err) {
            console.error('CV yükleme hatası:', err);
            setError("CV yüklenirken hata oluştu. Lütfen sayfayı yenileyin.");
            setLoading(false);
        }
    };

    const startGame = () => {
        if (cvData) {
            setGameStarted(true);
        } else {
            alert("Önce CV'yi yükleyin!");
        }
    };

    useEffect(() => {
        // Sayfa yüklendiğinde otomatik olarak CV'yi yükle
        loadCvData();
    }, []);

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
            <h1 className="title">🎮 CV Mario Oyunu 🎮</h1>
            <p className="subtitle">CV'niz otomatik olarak yükleniyor ve Mario oyununda keşfedilecek!</p>

            {loading && (
                <div style={{
                    textAlign: 'center',
                    padding: '50px',
                    background: 'white',
                    borderRadius: '15px',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                    margin: '20px 0'
                }}>
                    <div style={{
                        fontSize: '60px',
                        marginBottom: '20px',
                        animation: 'bounce 1s infinite'
                    }}>
                        📄
                    </div>
                    <h2 style={{ color: '#667eea', marginBottom: '20px' }}>
                        CV Yükleniyor...
                    </h2>
                    <p style={{ color: '#666', fontSize: '16px' }}>
                        CV bilgileriniz hazırlanıyor...
                    </p>
                    <div style={{
                        width: '200px',
                        height: '4px',
                        background: '#e1e5e9',
                        borderRadius: '2px',
                        margin: '20px auto',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            width: '60%',
                            height: '100%',
                            background: 'linear-gradient(45deg, #667eea, #764ba2)',
                            borderRadius: '2px',
                            animation: 'loading 2s infinite'
                        }} />
                    </div>
                </div>
            )}

            {error && (
                <div style={{
                    textAlign: 'center',
                    padding: '30px',
                    background: '#ffebee',
                    borderRadius: '15px',
                    border: '2px solid #f44336',
                    margin: '20px 0'
                }}>
                    <div style={{ fontSize: '40px', marginBottom: '15px' }}>⚠️</div>
                    <h3 style={{ color: '#d32f2f', marginBottom: '15px' }}>Hata!</h3>
                    <p style={{ color: '#666', marginBottom: '20px' }}>{error}</p>
                    <button
                        onClick={loadCvData}
                        style={{
                            background: '#f44336',
                            color: 'white',
                            border: 'none',
                            padding: '12px 24px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px'
                        }}
                    >
                        Tekrar Dene
                    </button>
                </div>
            )}

            {cvData && !loading && (
                <div style={{
                    background: 'white',
                    padding: '30px',
                    borderRadius: '15px',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                    margin: '20px 0'
                }}>
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '30px'
                    }}>
                        <div style={{
                            fontSize: '80px',
                            marginBottom: '20px',
                            animation: 'pulse 2s infinite'
                        }}>
                            ✅
                        </div>
                        <h2 style={{ color: '#4CAF50', marginBottom: '15px' }}>
                            CV Başarıyla Yüklendi!
                        </h2>
                        <p style={{ color: '#666', fontSize: '18px', marginBottom: '20px' }}>
                            {cvData.personalInfo.firstName} {cvData.personalInfo.lastName}
                        </p>
                        <p style={{ color: '#999', fontSize: '14px' }}>
                            CV bilgileri gizli - Mario oyununda level atlayınca açılacak!
                        </p>
                    </div>

                    {/* Kırık Taş Parçaları - Gizli Bilgiler */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '20px',
                        marginBottom: '30px'
                    }}>
                        {/* Contact - Kırık Parça */}
                        <div style={{
                            padding: '20px',
                            background: 'rgba(102, 126, 234, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #667eea',
                            transform: 'rotate(-2deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                1
                            </div>
                            <h3 style={{ color: '#667eea', marginBottom: '10px' }}>👤 İletişim</h3>
                            <p><strong>Ad:</strong> {cvData.personalInfo.firstName} {cvData.personalInfo.lastName}</p>
                            <p><strong>Email:</strong> <span style={{ color: '#999', fontStyle: 'italic' }}>???</span></p>
                            <p><strong>Telefon:</strong> <span style={{ color: '#999', fontStyle: 'italic' }}>???</span></p>
                            <p><strong>Adres:</strong> <span style={{ color: '#999', fontStyle: 'italic' }}>???</span></p>
                        </div>

                        {/* Education - Kırık Parça */}
                        <div style={{
                            padding: '20px',
                            background: 'rgba(76, 175, 80, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #4CAF50',
                            transform: 'rotate(1deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                2
                            </div>
                            <h3 style={{ color: '#4CAF50', marginBottom: '10px' }}>🎓 Eğitim</h3>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Eğitim bilgileri gizli...</p>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Level atlayınca açılacak</p>
                        </div>

                        {/* Experience - Kırık Parça */}
                        <div style={{
                            padding: '20px',
                            background: 'rgba(255, 152, 0, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #FF9800',
                            transform: 'rotate(-1deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #FF9800, #F57C00)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                3
                            </div>
                            <h3 style={{ color: '#FF9800', marginBottom: '10px' }}>💼 Deneyim</h3>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Deneyim bilgileri gizli...</p>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Level atlayınca açılacak</p>
                        </div>

                        {/* Skills - Kırık Parça */}
                        <div style={{
                            padding: '20px',
                            background: 'rgba(156, 39, 176, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #9C27B0',
                            transform: 'rotate(2deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #9C27B0, #7B1FA2)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                4
                            </div>
                            <h3 style={{ color: '#9C27B0', marginBottom: '10px' }}>⚡ Yetenekler</h3>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Yetenekler gizli...</p>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Level atlayınca açılacak</p>
                        </div>
                    </div>

                    {/* İkinci satır - Projeler ve Sertifikalar */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '20px',
                        marginBottom: '30px'
                    }}>
                        <div style={{
                            padding: '20px',
                            background: 'rgba(33, 150, 243, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #2196F3',
                            transform: 'rotate(-1deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #2196F3, #1976D2)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                5
                            </div>
                            <h3 style={{ color: '#2196F3', marginBottom: '10px' }}>🚀 Projeler</h3>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Projeler gizli...</p>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Level atlayınca açılacak</p>
                        </div>

                        <div style={{
                            padding: '20px',
                            background: 'rgba(255, 193, 7, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #FFC107',
                            transform: 'rotate(1deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #FFC107, #FFA000)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                6
                            </div>
                            <h3 style={{ color: '#FFC107', marginBottom: '10px' }}>🏆 Sertifikalar</h3>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Sertifikalar gizli...</p>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Level atlayınca açılacak</p>
                        </div>
                    </div>

                    {/* Üçüncü satır - Diller ve Etkinlikler */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '20px',
                        marginBottom: '30px'
                    }}>
                        <div style={{
                            padding: '20px',
                            background: 'rgba(233, 30, 99, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #E91E63',
                            transform: 'rotate(-1deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #E91E63, #C2185B)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                7
                            </div>
                            <h3 style={{ color: '#E91E63', marginBottom: '10px' }}>🌍 Diller</h3>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Diller gizli...</p>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Level atlayınca açılacak</p>
                        </div>

                        <div style={{
                            padding: '20px',
                            background: 'rgba(0, 150, 136, 0.1)',
                            borderRadius: '10px',
                            border: '2px solid #009688',
                            transform: 'rotate(1deg)',
                            boxShadow: '5px 5px 15px rgba(0,0,0,0.2)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '5px',
                                right: '5px',
                                width: '20px',
                                height: '20px',
                                background: 'linear-gradient(45deg, #009688, #00796B)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '12px',
                                color: 'white',
                                fontWeight: 'bold'
                            }}>
                                8
                            </div>
                            <h3 style={{ color: '#009688', marginBottom: '10px' }}>🎪 Katıldığım Etkinlikler</h3>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Etkinlikler gizli...</p>
                            <p style={{ color: '#999', fontStyle: 'italic' }}>Level atlayınca açılacak</p>
                        </div>
                    </div>

                    <div style={{ textAlign: 'center' }}>
                        <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
                            🎮 Mario oyununda level atlayınca CV parçaları açılacak!
                        </p>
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
                                transition: 'all 0.3s ease'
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
                            🎮 MARIO OYUNUNU BAŞLAT! 🎮
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}