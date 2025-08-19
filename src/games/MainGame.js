import React, { useEffect, useRef, useState, useCallback } from "react";
import Phaser from "phaser";

const MainGame = ({ cvData, onGameComplete }) => {
    const gameRef = useRef(null);
    const gameInstanceRef = useRef(null);
    const [cvSections, setCvSections] = useState([]);
    const [unlockedSections, setUnlockedSections] = useState([]);

    useEffect(() => {
        // CV bölümlerini hazırla
        const sections = [
            { name: "Kişisel Bilgiler", data: cvData?.personalInfo },
            { name: "Eğitim Bilgileri", data: cvData?.education },
            { name: "İş / Staj Deneyimi", data: cvData?.experience },
            { name: "Sertifikalar", data: cvData?.certificates },
            { name: "Hobiler", data: cvData?.personalInfo?.hobbies }
        ];
        setCvSections(sections);
    }, [cvData]);

    const showCVSection = useCallback((sectionName) => {
        const section = cvSections.find(s => s.name === sectionName);
        if (section && !unlockedSections.includes(sectionName)) {
            let cvInfo = `📋 ${section.name}\n\n`;

            if (section.data) {
                if (section.name === "Kişisel Bilgiler") {
                    cvInfo += `👤 Ad Soyad: ${section.data.name || 'Girilmemiş'}\n`;
                    cvInfo += `📧 E-mail: ${section.data.email || 'Girilmemiş'}\n`;
                    cvInfo += `📞 Telefon: ${section.data.phone || 'Girilmemiş'}\n`;
                    cvInfo += `📍 Adres: ${section.data.address || 'Girilmemiş'}\n`;
                    cvInfo += `🎯 Hobiler: ${section.data.hobbies || 'Girilmemiş'}\n`;
                } else if (section.name === "Eğitim Bilgileri") {
                    if (Array.isArray(section.data) && section.data.length > 0) {
                        section.data.forEach((edu, index) => {
                            cvInfo += `🏫 ${index + 1}. ${edu.school || 'Okul adı'}\n`;
                            cvInfo += `   📅 ${edu.start || 'Başlangıç'} - ${edu.end || 'Bitiş'}\n\n`;
                        });
                    } else {
                        cvInfo += "Eğitim bilgisi girilmemiş\n";
                    }
                } else if (section.name === "İş / Staj Deneyimi") {
                    if (Array.isArray(section.data) && section.data.length > 0) {
                        section.data.forEach((exp, index) => {
                            cvInfo += `💼 ${index + 1}. ${exp.company || 'Şirket'}\n`;
                            cvInfo += `   👨‍💻 ${exp.role || 'Pozisyon'}\n`;
                            cvInfo += `   📅 ${exp.start || 'Başlangıç'} - ${exp.end || 'Bitiş'}\n\n`;
                        });
                    } else {
                        cvInfo += "İş deneyimi girilmemiş\n";
                    }
                } else if (section.name === "Sertifikalar") {
                    if (Array.isArray(section.data) && section.data.length > 0) {
                        section.data.forEach((cert, index) => {
                            cvInfo += `🏆 ${index + 1}. ${cert.name || 'Sertifika adı'}\n`;
                            cvInfo += `   📅 ${cert.year || 'Yıl'}\n\n`;
                        });
                    } else {
                        cvInfo += "Sertifika girilmemiş\n";
                    }
                } else if (section.name === "Hobiler") {
                    cvInfo += `🎯 ${section.data || 'Hobi girilmemiş'}\n`;
                }
            } else {
                cvInfo += "Bu bölüm için bilgi girilmemiş\n";
            }

            alert(cvInfo);
            setUnlockedSections(prev => [...prev, sectionName]);

            if (onGameComplete) {
                onGameComplete(sectionName);
            }
        }
    }, [cvSections, unlockedSections, onGameComplete]);

    useEffect(() => {
        // Eğer zaten bir oyun instance'ı varsa, önce onu temizle
        if (gameInstanceRef.current) {
            try {
                gameInstanceRef.current.destroy(true);
            } catch (error) {
                console.log('Oyun temizleme hatası:', error);
            }
            gameInstanceRef.current = null;
        }

        // Eğer gameRef.current yoksa, bekle
        if (!gameRef.current) {
            return;
        }

        const config = {
            type: Phaser.AUTO,
            width: 800,
            height: 600,
            parent: gameRef.current,
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 800 },
                    debug: false
                }
            },
            scene: {
                preload: preload,
                create: create,
                update: update
            }
        };

        const game = new Phaser.Game(config);
        gameInstanceRef.current = game;

        let player;
        let cursors;
        let platforms;
        let pipes;
        let enemies;
        let coins;

        function preload() {
            console.log('Preload başladı');
            
            // Temel görselleri yükle
            this.load.image('tile_set', '/tile_set.png');
            this.load.image('item_objects', '/item_objects.png');
            this.load.image('enemy_sheet', '/smb_enemies_sheet.png');
        }

        function create() {
            console.log('Create başladı');

            // Platformlar
            platforms = this.physics.add.staticGroup();
            
            // Ana zemin
            for (let x = 0; x < 800; x += 32) {
                platforms.create(x, 580, 'tile_set').setDisplaySize(32, 32);
            }
            
            // Üst platformlar
            platforms.create(200, 450, 'tile_set').setDisplaySize(96, 32);
            platforms.create(400, 400, 'tile_set').setDisplaySize(96, 32);
            platforms.create(600, 350, 'tile_set').setDisplaySize(96, 32);

            // Borular
            pipes = this.physics.add.staticGroup();
            const pipe1 = pipes.create(300, 520, 'tile_set').setDisplaySize(64, 64);
            const pipe2 = pipes.create(500, 520, 'tile_set').setDisplaySize(64, 64);
            const pipe3 = pipes.create(700, 520, 'tile_set').setDisplaySize(64, 64);
            
            pipe1.setData('section', 'Kişisel Bilgiler');
            pipe1.setData('isCV', true);
            pipe2.setData('section', 'Eğitim Bilgileri');
            pipe2.setData('isCV', true);
            pipe3.setData('section', 'İş / Staj Deneyimi');
            pipe3.setData('isCV', true);

            // Düşmanlar
            enemies = this.physics.add.group();
            enemies.create(300, 540, 'enemy_sheet').setDisplaySize(16, 16);
            enemies.create(600, 540, 'enemy_sheet').setDisplaySize(16, 16);

            // Altınlar
            coins = this.physics.add.group();
            coins.create(250, 400, 'item_objects').setDisplaySize(16, 16);
            coins.create(450, 350, 'item_objects').setDisplaySize(16, 16);
            coins.create(650, 300, 'item_objects').setDisplaySize(16, 16);

            // Mario
            player = this.add.rectangle(100, 500, 32, 32, 0xff0000);
            this.physics.add.existing(player);
            player.body.setBounce(0.2);
            player.body.setCollideWorldBounds(true);

            // Çarpışmalar
            this.physics.add.collider(player, platforms);
            this.physics.add.collider(player, pipes);
            this.physics.add.collider(enemies, platforms);
            this.physics.add.collider(enemies, pipes);

            // Overlap'ler
            this.physics.add.overlap(player, coins, collectCoin, null, this);
            this.physics.add.overlap(player, enemies, hitEnemy, null, this);
            this.physics.add.overlap(player, pipes, hitPipe, null, this);

            // Kontroller
            cursors = this.input.keyboard.createCursorKeys();

            console.log('Oyun oluşturuldu');
        }

        function update() {
            if (!player || !cursors) return;

            // Oyuncu hareketi
            if (cursors.left.isDown) {
                player.body.setVelocityX(-160);
            } else if (cursors.right.isDown) {
                player.body.setVelocityX(160);
            } else {
                player.body.setVelocityX(0);
            }

            if (cursors.up.isDown && player.body.touching.down) {
                player.body.setVelocityY(-400);
            }

            // Düşman hareketi
            if (enemies) {
                enemies.children.iterate(function (enemy) {
                    if (enemy.body.touching.right || enemy.body.blocked.right) {
                        enemy.setVelocityX(-50);
                    } else if (enemy.body.touching.left || enemy.body.blocked.left) {
                        enemy.setVelocityX(50);
                    }
                });
            }
        }

        function collectCoin(player, coin) {
            coin.disableBody(true, true);
            console.log('Altın toplandı!');
        }

        function hitEnemy(player, enemy) {
            console.log('Düşmana çarptı!');
            this.scene.restart();
        }

        function hitPipe(player, pipe) {
            const sectionName = pipe.getData('section');
            const isCV = pipe.getData('isCV');

            if (isCV && sectionName) {
                showCVSection(sectionName);
            }
        }

        // Cleanup function
        return () => {
            if (gameInstanceRef.current) {
                try {
                    gameInstanceRef.current.destroy(true);
                } catch (error) {
                    console.log('Cleanup hatası:', error);
                }
                gameInstanceRef.current = null;
            }
        };
    }, [showCVSection]);

    // Component unmount olduğunda oyunu temizle
    useEffect(() => {
        return () => {
            if (gameInstanceRef.current) {
                try {
                    gameInstanceRef.current.destroy(true);
                } catch (error) {
                    console.log('Cleanup hatası:', error);
                }
                gameInstanceRef.current = null;
            }
        };
    }, []);

    return (
        <div style={{
            width: '100%',
            height: '100vh',
            background: 'linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '20px'
        }}>
            <h1 style={{
                color: '#333',
                marginBottom: '20px',
                fontSize: '32px',
                textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
            }}>
                🎮 Super Mario Bros CV Oyunu
            </h1>

            <div style={{
                background: 'rgba(255, 255, 255, 0.9)',
                padding: '15px',
                borderRadius: '10px',
                marginBottom: '20px',
                fontSize: '16px',
                textAlign: 'center'
            }}>
                <p><strong>🎮 Kontroller:</strong> ⬅️➡️ Hareket | ⬆️ Zıplama</p>
                <p><strong>🎯 Amaç:</strong> Borulara dokunarak CV bilgilerinizi görün!</p>
            </div>

            {/* Oyun Alanı */}
            <div
                ref={gameRef}
                style={{
                    border: '3px solid #333',
                    borderRadius: '10px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                }}
            />

            {/* Açılan CV Bölümleri */}
            {unlockedSections.length > 0 && (
                <div style={{
                    marginTop: '20px',
                    padding: '15px',
                    background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                    borderRadius: '10px',
                    color: 'white',
                    minWidth: '300px',
                    textAlign: 'center'
                }}>
                    <h3 style={{ marginBottom: '10px' }}>✅ Açılan CV Bölümleri:</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                        {unlockedSections.map((section, index) => (
                            <span key={index} style={{
                                background: 'rgba(255,255,255,0.2)',
                                padding: '8px 12px',
                                borderRadius: '15px',
                                fontSize: '14px',
                                fontWeight: 'bold'
                            }}>
                                {section}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MainGame;
