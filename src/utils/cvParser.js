// Gerçek CV verilerini döndüren fonksiyon
export const getRealCvData = () => {
    return {
        personalInfo: {
            firstName: "Gül",
            lastName: "Yasemin",
            email: "gul.ysmnn@gmail.com",
            phone: "0545 210 5259",
            address: "Çankaya / ANKARA",
        },
        education: [
            {
                degree: "Bilgisayar Mühendisliği Lisans",
                school: "TED Üniversitesi",
                year: "2020 - Devam Ediyor",
                location: "Ankara"
            },
            {
                degree: "İşletme Yönetimi (Uzaktan Eğitim)",
                school: "Atatürk Üniversitesi",
                year: "2024 - Devam Ediyor",
                location: "Erzurum"
            },
            {
                degree: "Lise",
                school: "Nesibe Aydın Yıldızlar Lisesi",
                year: "2018 - 2019",
                location: "Ankara"
            }
        ],
        experience: [
            {
                position: "Stajyer",
                company: "Bilgi Teknolojileri ve İletişim Kurumu (BTK)",
                duration: "Tem 2025 – Ağu 2025",
                description: "Bilişim teknolojileri alanında staj deneyimi"
            },
            {
                position: "Stajyer",
                company: "Nesil Teknoloji",
                duration: "Kas 2024 - Devam Ediyor",
                description: "Aktif ve pasif güvenlik değerlendirmeleri gerçekleştirdim. Web uygulaması güvenlik açığı analizleri yaptım. Detaylı penetrasyon test raporları oluşturdum. Sahadaki güvenlik sorunlarını teşhis ettim ve çözdüm. Kali Linux araçlarını etkili bir şekilde kullandım. DDoS saldırı simülasyonları gerçekleştirdim. Wireshark kullanarak giden ağ paketlerini izledim. Phishing saldırı simülasyonları yaptım."
            },
            {
                position: "Stajyer",
                company: "Labris Teknoloji Bilişim Çözümleri A.Ş.",
                duration: "Ağu 2024 - Eyl 2024",
                description: "Linux Ubuntu 20.04 ortamında gerçekleştirdiğim projelerle ağ yönetimi ve güvenlik konularında deneyim kazandım. Projeler: Iptables Güvenlik Duvarı Yapılandırması, Flask Web Uygulaması Projesi, RPM Paket Hazırlama, Open vSwitch ile Dağıtık Ağ Yönlendirme, ARP Spoofing Saldırısı."
            },
            {
                position: "Stajyer",
                company: "Karayolları Genel Müdürlüğü",
                duration: "Tem 2024 - Ağu 2024",
                description: "Stajım sırasında ağ yönetimi ve güvenlik konularında derinlemesine çalışmalar gerçekleştirdim. Cisco switch'ler üzerinde uygulama yaptım, VLAN oluşturma, IP atama, SSH bağlantıları ve konsol portu yapılandırma gibi süreçleri uyguladım. CIDR notasyonu ile IP alt ağ bölümleme ve ağ adresleme konularında deneyim kazandım. DHCP ve DNS sunucularının yapılandırmasını, dinamik IP tahsisi ve alan adı çözümleme süreçlerini yönettim. Kali Linux kullanarak ağ güvenlik testleri gerçekleştirdim. Ping ve ağ analiz komutları ile ağ trafiğini izledim ve değerlendirdim. NAT yapılandırması sayesinde, ağdaki cihazların tek bir genel IP adresi üzerinden internete erişmesine izin vererek güvenlik ve adres yönetimi konularında yetkinlik kazandım."
            }
        ],
        skills: [
            { name: "Java", level: "İleri" },
            { name: "SQL", level: "İleri" },
            { name: "C#", level: "Orta" },
            { name: "C", level: "Orta" },
            { name: "Linux", level: "İleri" },
            { name: "HTML", level: "Orta" },
            { name: "Güvenlik Duvarı", level: "İleri" },
            { name: "Flask", level: "Orta" },
            { name: "Kali", level: "İleri" },
            { name: "Oracle", level: "Orta" },
            { name: "Python", level: "Orta" },
            { name: "Docker", level: "Orta" },
            { name: "PostgreSQL", level: "Orta" },
            { name: "Nginx", level: "Orta" },
            { name: "Wireshark", level: "Orta" }
        ],
        projects: [
            {
                name: "Spor Salonu Üyelik Sistemi (TEDU PROJESİ)",
                description: "Okul projemiz için takım arkadaşlarım ve ben, veritabanı yönetimi için MySQL ve kullanıcı arayüzü için JavaSwing kombinasyonunu kullanarak gelişmiş bir spor salonu üyelik sistemi tasarladık ve uyguladık.",
                technologies: "MySQL, JavaSwing"
            },
            {
                name: "Iptables Güvenlik Duvarı Yapılandırması (STAJ PROJESİ)",
                description: "Dört ağ ad alanı (Client1, Client2, Server, Firewall) oluşturdum ve sanal Ethernet bağlantıları (veth) üzerinden host-to-firewall bağlantılarını yapılandırdım. Iptables kuralları ile Client1'in sadece sunucuya ping atabilmesini sağladım, ancak güvenlik duvarına ping atmasını engelledim. Client2'ye HTTP erişimi ve güvenlik duvarına ping verme izni verdim. Ayrıca istemci ve sunucu ağlarının güvenlik duvarı üzerinden internete erişmesine izin verecek kuralları uyguladım.",
                technologies: "Linux, iptables, Ağ Ad Alanları"
            },
            {
                name: "Flask Web Uygulaması Projesi (STAJ PROJESİ)",
                description: "JSON veri formatı kullanarak RESTful Flask web uygulaması geliştirdim. CRUD işlemleri /login, /logout, /user/create, /user/list, /user/delete/{id}, /user/update/{id} ve /onlineusers endpoint'leri ile gerçekleştirildi. Kullanıcı verilerini PostgreSQL ile yönettim ve SHA256 algoritması ile şifreledim. Uygulamayı Docker ile konteynerize ettim ve uWSGI ve Nginx kullanarak güvenli bir dağıtım uyguladım.",
                technologies: "Flask, PostgreSQL, Docker, Nginx, SHA256"
            },
            {
                name: "RPM Paket Hazırlama (STAJ PROJESİ)",
                description: "CentOS 8'de RPM paketleri oluşturarak, projelerin bağımlılıklarıyla birlikte sorunsuz bir şekilde kurulabilmesi için gerekli adımları tamamladım. netflow2ng ve msmtp projeleri için paketler oluşturdum ve dnf paket yöneticisi ile test ettim.",
                technologies: "CentOS 8, RPM, dnf"
            },
            {
                name: "Open vSwitch ile Dağıtık Ağ Yönlendirme (STAJ PROJESİ)",
                description: "Open vSwitch aracılığıyla üç Docker konteynerini yapılandırarak ağ trafiğini yönettim. Konteynerler için HTTP istek limitleri belirledim ve trafik kontrolü sağladım. Belirli anahtar kelimeleri içeren paketleri düşürmek için XDP programı geliştirdim ve trafiği izleyerek sonuçları doğruladım.",
                technologies: "Open vSwitch, Docker, XDP"
            },
            {
                name: "ARP Spoofing Saldırısı (STAJ PROJESİ)",
                description: "ARP spoofing saldırısı gerçekleştirerek iki cihaz arasındaki trafiği izledim. Saldırının sonucunda, şifrelenmiş paketleri çözebildim ve şifreleri görünür hale getirebildim.",
                technologies: "ARP Spoofing, Ağ Güvenliği, Paket Analizi"
            }
        ],
        certifications: [
            { name: "Yazılım Mühendisliği: UML Kullanarak Yazılım Sistemlerini Modelleme", year: "2024", issuer: "The Hong Kong University of Science and Technology/Coursera" },
            { name: "Yazılım Mühendisliği: Uygulama ve Test", year: "2024", issuer: "The Hong Kong University of Science and Technology/Coursera" },
            { name: "Yazılım Mühendisliği: Yazılım Tasarımı ve Proje Yönetimi", year: "2024", issuer: "The Hong Kong University of Science and Technology/Coursera" }
        ],
        languages: [
            { name: "Türkçe", level: "Ana Dil" },
            { name: "İngilizce", level: "Akıcı" },
            { name: "Almanca", level: "Orta" }
        ],
        events: [
            { name: "6. VERİMLİLİK & TEKNOLOJİ FUARI", company: "HAVELSAN", topic: "İleri Teknolojilerde Siber Güvenlik" },
            { name: "Büyük Dil Modelleri ile Özetleme & Prompt Mühendisliği", company: "hepsiburada", topic: "AI ve Prompt Engineering" },
            { name: "ASELSAN Süreç İyileştirme ve Problem Çözme Teknikleri", company: "ASELSAN", topic: "Süreç İyileştirme" }
        ]
    };
};
