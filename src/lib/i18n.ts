export type Locale = "en" | "th";

export const translations = {
  en: {
    nav: {
      home: "Home",
      download: "Download",
      docs: "Docs",
      donate: "Donate",
      getApp: "Download Free",
    },
    hero: {
      badge: "Built with Rust & Tauri v2 · Open Source",
      titleLine1: "Local Web Dev on Windows,",
      titleAccent: "Fast, Light & Portable.",
      subtitle:
        "A modern Laragon-inspired control panel bundling Apache, PHP 8, MySQL, phpMyAdmin, and Mailpit. Zero CMD popups, auto-initialized database, and 100% portable.",
      downloadBtn: "Download for Windows",
      docsBtn: "Read Documentation",
      githubBtn: "Star on GitHub",
      meta: "Windows 10 / 11 (64-bit) · Free & Open Source · No Installer Needed",
      tryHint: "Interactive Preview — click Start All or toggle services!",
    },
    stack: {
      eyebrow: "ALL-IN-ONE STACK",
      title: "Everything ready out of the box",
      subtitle:
        "Extract once, click Start All, and start coding. No manual httpd.conf, my.ini, or PATH headaches.",
      items: [
        {
          name: "Apache 2.4",
          port: "Port 80",
          desc: "Dynamic portable httpd.conf auto-generated for your current folder path.",
        },
        {
          name: "PHP 8 (TS)",
          port: "mod_php",
          desc: "Pre-configured with mysqli, pdo_mysql, fileinfo, gd, intl, zip, curl & openssl.",
        },
        {
          name: "MySQL 8+",
          port: "Port 3306",
          desc: "Auto-initializes on first run (root / no password) with graceful mysqladmin shutdown.",
        },
        {
          name: "phpMyAdmin",
          port: "/phpmyadmin",
          desc: "Instantly accessible at localhost/phpmyadmin via automatic Apache alias.",
        },
        {
          name: "Mailpit",
          port: "1025 / 8025",
          desc: "Built-in local SMTP catcher & modern web inbox to test emails safely offline.",
        },
      ],
    },
    features: {
      eyebrow: "WHY HIMSERV",
      title: "Engineered for speed & zero friction",
      subtitle:
        "Written in native Rust with a sleek dark UI so it stays tiny in memory while your projects fly.",
      items: [
        {
          title: "100% Portable Architecture",
          desc: "Move your HimServ folder to any drive or USB. Configs (httpd.conf, my.ini, php.ini) regenerate automatically.",
        },
        {
          title: "Zero Black CMD Popups",
          desc: "Services run silently in the background with Windows CREATE_NO_WINDOW flags and real-time log streaming.",
        },
        {
          title: "Safe Graceful Shutdown",
          desc: "MySQL stops cleanly with mysqladmin shutdown to prevent database corruption—even when closing the app.",
        },
        {
          title: "Smart Port Checker",
          desc: "Detects conflicts on ports 80, 3306, 1025, and 8025 before starting and shows crystal-clear alerts.",
        },
        {
          title: "1-Click Dev Terminal",
          desc: "Opens Windows Terminal / PowerShell in /www with PHP, MySQL, and Mailpit already injected into PATH.",
        },
        {
          title: "Ultra-Lightweight Core",
          desc: "Powered by Rust & Tauri v2 instead of Electron—tiny ~2 MB executable with instant startup.",
        },
      ],
    },
    cta: {
      title: "Ready to upgrade your local workflow?",
      subtitle:
        "Download HimServ Portable, extract to C:\\HimServ, and launch your full PHP + MySQL + Mailpit stack in seconds.",
      downloadBtn: "Download Latest Release",
      donateBtn: "Support the Project",
    },
    download: {
      eyebrow: "DOWNLOAD HIMSERV",
      title: "Get HimServ for Windows",
      subtitle:
        "All-in-One Portable ZIP — includes himserv.exe, Apache, PHP 8, MySQL, phpMyAdmin, and Mailpit.",
      latestTag: "Latest Release",
      downloadZip: "Download Portable ZIP",
      newUsersHint: "For new users (includes Apache, PHP 8, MySQL, phpMyAdmin & Mailpit)",
      updaterTitle: "Already using HimServ? Update app only",
      updaterBtn: "Update himserv.exe",
      updaterHint:
        "Close HimServ and replace C:\\HimServ\\himserv.exe — your /www projects and /data/mysql databases stay 100% safe.",
      viewGithub: "Open on GitHub Releases",
      downloadsCount: "downloads",
      requirementsTitle: "System Requirements",
      requirements: [
        "Windows 10 or Windows 11 (64-bit / x64)",
        "Microsoft Visual C++ Redistributable (x64)",
        "WebView2 Runtime (built into Windows 10/11)",
        "Free ports: 80 (Apache), 3306 (MySQL), 1025 & 8025 (Mailpit)",
      ],
      quickStepsTitle: "3-Step Quick Setup",
      quickSteps: [
        "Download the Portable ZIP and extract to a clean path like C:\\HimServ\\",
        "Double-click himserv.exe (tip: right-click → Send to → Desktop to create a shortcut)",
        "Click Start All — visit http://localhost, /phpmyadmin, and http://127.0.0.1:8025",
      ],
      historyTitle: "Release History",
      noNotes: "Portable build packaged with Rust + Tauri v2.",
    },
    docs: {
      eyebrow: "DOCUMENTATION",
      title: "HimServ User Guide",
      subtitle:
        "Everything you need to install, configure, and master your local development environment.",
      copied: "Copied!",
      copy: "Copy",
      sections: [
        {
          id: "quick-start",
          title: "Quick Start",
          intro:
            "HimServ is completely portable. You do not need to run a traditional Windows installer or edit system PATH variables.",
          steps: [
            "Download HimServ-vX.X.X-Portable-Win64.zip from the Download page.",
            "Extract the archive to a short folder path without spaces, e.g., C:\\HimServ\\.",
            "Double-click C:\\HimServ\\himserv.exe and press the green Start All button.",
            "Want a Desktop icon? Keep himserv.exe inside C:\\HimServ\\, then right-click himserv.exe → Send to → Desktop (create shortcut).",
          ],
        },
        {
          id: "projects",
          title: "Working with Projects (/www)",
          intro:
            "Place all your web projects (HTML, PHP, Laravel, WordPress, CodeIgniter) inside the /www directory.",
          steps: [
            "Click the Root button in the bottom dock to open C:\\HimServ\\www\\.",
            "Drop your project folder inside, e.g., C:\\HimServ\\www\\my-app\\.",
            "Open http://localhost/my-app (or http://localhost/my-app/public for Laravel).",
            "HimServ automatically enables essential PHP extensions: fileinfo, gd, intl, zip, mbstring, curl, openssl, mysqli, and pdo_mysql.",
          ],
        },
        {
          id: "mysql",
          title: "MySQL & phpMyAdmin",
          intro:
            "On the very first start, HimServ detects if /data/mysql is empty and runs mysqld --initialize-insecure automatically.",
          steps: [
            "Host: 127.0.0.1 (or localhost) · Port: 3306",
            "Username: root · Password: (empty)",
            "Click the Database button in HimServ to open http://localhost/phpmyadmin.",
            "When stopping MySQL or closing HimServ, mysqladmin shutdown is executed gracefully to protect your tables.",
          ],
        },
        {
          id: "mailpit",
          title: "Email Testing (Mailpit)",
          intro:
            "Test password resets, order confirmations, and notifications offline without sending real emails.",
          steps: [
            "SMTP Server: 127.0.0.1 · Port: 1025",
            "Web Inbox UI: http://127.0.0.1:8025 (or click the Mailpit button in HimServ).",
            "Add the snippet below to your Laravel .env file:",
          ],
          code: `MAIL_MAILER=smtp
MAIL_HOST=127.0.0.1
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null`,
        },
        {
          id: "terminal",
          title: "Dev Terminal & CLI",
          intro:
            "Need php, mysql, or artisan commands without polluting your global Windows PATH?",
          steps: [
            "Click the Terminal button in the bottom action bar.",
            "HimServ launches Windows Terminal (or PowerShell) inside /www with PHP, MySQL, Apache, and Mailpit pre-loaded into that session's PATH.",
            "Run commands immediately:",
          ],
          code: `php -v
mysql -u root
php artisan migrate`,
        },
        {
          id: "faq",
          title: "Troubleshooting & FAQ",
          intro: "Common questions and quick fixes.",
          faqs: [
            {
              q: "Port 80 or 3306 is already in use",
              a: "Another server (XAMPP, Laragon, IIS, or a Windows MySQL service) is occupying that port. Stop the other service first, then click Start again in HimServ.",
            },
            {
              q: "Can I move my HimServ folder to another drive (e.g., D:\\HimServ)?",
              a: "Yes! Click Stop All, close HimServ, and move the entire folder anywhere. On next launch, HimServ automatically regenerates httpd.conf, my.ini, and php.ini extension_dir for the new location.",
            },
            {
              q: "Windows Firewall asks for permission on first launch",
              a: "Click 'Allow access' on Private networks so Apache, MySQL, and Mailpit can listen on localhost.",
            },
          ],
        },
      ],
    },
    donate: {
      eyebrow: "SUPPORT HIMSERV",
      title: "Buy the developer a coffee",
      subtitle:
        "HimServ is 100% free and open source. If it saves you time every day, you can support ongoing updates and new features!",
      globalTitle: "Global Supporters",
      globalDesc: "Support via Buy Me a Coffee or GitHub Sponsors (Card / PayPal).",
      bmacBtn: "Buy Me a Coffee",
      sponsorBtn: "GitHub Sponsors",
      thaiTitle: "PromptPay (Thailand)",
      thaiDesc: "Scan with any Thai banking app to support the developer directly.",
      qrPlaceholder: "PromptPay QR Ready — replace /public/promptpay-qr.png",
      starNote: "Not able to donate? Starring the repo on GitHub helps just as much!",
    },
    footer: {
      tagline: "Fast, lightweight, portable local web development environment for Windows.",
      product: "Product",
      resources: "Resources",
      rights: "Open Source · Built with Rust, Tauri v2 & Next.js",
    },
  },
  th: {
    nav: {
      home: "หน้าแรก",
      download: "ดาวน์โหลด",
      docs: "คู่มือใช้งาน",
      donate: "สนับสนุน",
      getApp: "ดาวน์โหลดฟรี",
    },
    hero: {
      badge: "สร้างด้วย Rust & Tauri v2 · โอเพนซอร์สฟรี 100%",
      titleLine1: "จำลองเว็บเซิร์ฟเวอร์บน Windows",
      titleAccent: "เร็ว เบา และพกพาได้จริง",
      subtitle:
        "Control Panel สไตล์ Laragon ที่รวม Apache, PHP 8, MySQL, phpMyAdmin และ Mailpit ไว้ครบในตัว ไม่มีหน้าต่างจอดำ CMD เด้ง ตั้งค่าฐานข้อมูลให้อัตโนมัติ และย้ายโฟลเดอร์ได้อิสระ",
      downloadBtn: "ดาวน์โหลดสำหรับ Windows",
      docsBtn: "อ่านคู่มือใช้งาน",
      githubBtn: "ให้ดาวบน GitHub",
      meta: "รองรับ Windows 10 / 11 (64-bit) · ฟรี 100% · ไม่ต้องติดตั้งลงเครื่อง",
      tryHint: "ลองกดเล่นได้เลย — กดปุ่ม Start All หรือสวิตช์เปิด-ปิด Service ด้านล่าง!",
    },
    stack: {
      eyebrow: "ครบจบในชุดเดียว (5-IN-1)",
      title: "พร้อมเขียนเว็บทันทีหลังแตกไฟล์",
      subtitle:
        "แตกไฟล์เสร็จ กด Start All แล้วเริ่มเขียนโค้ดได้เลย ไม่ต้องมานั่งแก้ httpd.conf, my.ini หรือตั้งค่า PATH เอง",
      items: [
        {
          name: "Apache 2.4",
          port: "Port 80",
          desc: "สร้างไฟล์ httpd.conf อัตโนมัติตามตำแหน่งโฟลเดอร์ปัจจุบัน ย้ายไดรฟ์ก็ไม่พัง",
        },
        {
          name: "PHP 8 (TS)",
          port: "mod_php",
          desc: "เปิด Extension สำคัญให้ครบทั้ง mysqli, pdo_mysql, fileinfo, gd, intl, zip, curl และ openssl",
        },
        {
          name: "MySQL 8+",
          port: "Port 3306",
          desc: "สร้างฐานข้อมูลครั้งแรกให้อัตโนมัติ (root / ไม่ต้องใส่รหัส) และปิดอย่างปลอดภัยด้วย mysqladmin",
        },
        {
          name: "phpMyAdmin",
          port: "/phpmyadmin",
          desc: "ตั้ง Alias ให้อัตโนมัติ กดเปิดจัดการฐานข้อมูลที่ localhost/phpmyadmin ได้ทันที",
        },
        {
          name: "Mailpit",
          port: "1025 / 8025",
          desc: "กล่องจดหมายจำลองในตัว ดักจับอีเมลจากโปรเจกต์เพื่อทดสอบส่งเมลแบบออฟไลน์ได้ทันที",
        },
      ],
    },
    features: {
      eyebrow: "ทำไมต้อง HIMSERV",
      title: "ออกแบบมาให้เร็ว ลื่น และไม่จุกจิก",
      subtitle:
        "พัฒนาแกนหลักด้วยภาษา Rust และ Tauri v2 กินแรมน้อยกว่าแอป Electron หลายเท่า พร้อมหน้าตา Dark Mode สบายตา",
      items: [
        {
          title: "พกพาได้แท้ 100% (Portable)",
          desc: "ย้ายโฟลเดอร์ HimServ ไปไว้ไดรฟ์ไหนหรือแฟลชไดรฟ์ก็ได้ โปรแกรมอัปเดต Path ในไฟล์คอนฟิกให้เองทั้งหมด",
        },
        {
          title: "ไม่มีหน้าต่างจอดำ (CMD) เด้งกวนใจ",
          desc: "รันทุก Service แบบเบื้องหลังเนียนๆ พร้อมสตรีม Log มาแสดงในแถบ Console แบบเรียลไทม์",
        },
        {
          title: "ปิดฐานข้อมูลอย่างปลอดภัย",
          desc: "หยุด MySQL ด้วยคำสั่ง mysqladmin shutdown ป้องกันฐานข้อมูลพัง แม้ตอนกดปิดหน้าต่างโปรแกรม",
        },
        {
          title: "เช็คพอร์ตชนอัตโนมัติ",
          desc: "ตรวจสอบพอร์ต 80, 3306, 1025 และ 8025 ก่อนเริ่มทำงาน พร้อมแจ้งเตือนชัดเจนหากพอร์ตไม่ว่าง",
        },
        {
          title: "Dev Terminal พร้อมใช้ในคลิกเดียว",
          desc: "เปิด Windows Terminal / PowerShell ที่โฟลเดอร์ /www พร้อมเพิ่ม PATH ของ PHP, MySQL, Mailpit ให้อัตโนมัติ",
        },
        {
          title: "น้ำหนักเบาพิเศษด้วย Rust",
          desc: "ไฟล์โปรแกรมเล็กเพียง ~2 MB เปิดติดในเสี้ยววินาที ไม่หน่วงเครื่องระหว่างเขียนโค้ด",
        },
      ],
    },
    cta: {
      title: "พร้อมยกระดับการทำงานพัฒนาเว็บของคุณหรือยัง?",
      subtitle:
        "ดาวน์โหลด HimServ Portable แตกไฟล์ลง C:\\HimServ แล้วกด Start All เพื่อเริ่มใช้งาน Apache + PHP + MySQL + Mailpit ได้เลย",
      downloadBtn: "ดาวน์โหลดเวอร์ชันล่าสุด",
      donateBtn: "เลี้ยงกาแฟผู้พัฒนา",
    },
    download: {
      eyebrow: "ดาวน์โหลด HIMSERV",
      title: "ดาวน์โหลดสำหรับ Windows",
      subtitle:
        "ไฟล์ All-in-One Portable ZIP — รวม himserv.exe พร้อม Apache, PHP 8, MySQL, phpMyAdmin และ Mailpit ครบในไฟล์เดียว",
      latestTag: "เวอร์ชันล่าสุด",
      downloadZip: "ดาวน์โหลดตัวเต็ม (Portable ZIP)",
      newUsersHint: "สำหรับผู้ใช้ใหม่ (รวม Apache, PHP 8, MySQL, phpMyAdmin และ Mailpit ครบในไฟล์เดียว)",
      updaterTitle: "มี HimServ อยู่แล้ว? อัปเดตเฉพาะตัวโปรแกรม",
      updaterBtn: "อัปเดต himserv.exe",
      updaterHint:
        "ปิดแอปเก่าแล้วนำไฟล์ไปวางทับที่ C:\\HimServ\\himserv.exe — เว็บใน /www และฐานข้อมูลใน /data/mysql อยู่ครบ 100%",
      viewGithub: "เปิดดูบน GitHub Releases",
      downloadsCount: "ดาวน์โหลดแล้ว",
      requirementsTitle: "ความต้องการของระบบ",
      requirements: [
        "Windows 10 หรือ Windows 11 (64-bit / x64)",
        "Microsoft Visual C++ Redistributable (x64)",
        "WebView2 Runtime (มีติดตั้งมาให้แล้วใน Windows 10/11)",
        "พอร์ตที่ใช้งาน: 80 (Apache), 3306 (MySQL), 1025 & 8025 (Mailpit)",
      ],
      quickStepsTitle: "เริ่มใช้งานใน 3 ขั้นตอน",
      quickSteps: [
        "ดาวน์โหลดไฟล์ Portable ZIP แล้วแตกไฟล์ไว้ในโฟลเดอร์สะอาดๆ เช่น C:\\HimServ\\",
        "ดับเบิลคลิก himserv.exe (แนะนำ: คลิกขวา → Send to → Desktop เพื่อสร้าง Shortcut ไว้หน้าจอ)",
        "กดปุ่ม Start All — เข้าใช้งาน http://localhost, /phpmyadmin และ http://127.0.0.1:8025 ได้ทันที",
      ],
      historyTitle: "ประวัติเวอร์ชัน (Changelog)",
      noNotes: "เวอร์ชันพกพาสร้างด้วย Rust + Tauri v2",
    },
    docs: {
      eyebrow: "คู่มือการใช้งาน",
      title: "เอกสารและวิธีใช้ HimServ",
      subtitle:
        "คู่มือครบทุกขั้นตอน ตั้งแต่การเริ่มใช้งาน วางโปรเจกต์ ฐานข้อมูล ไปจนถึงการทดสอบอีเมลด้วย Mailpit",
      copied: "คัดลอกแล้ว!",
      copy: "คัดลอก",
      sections: [
        {
          id: "quick-start",
          title: "เริ่มต้นใช้งาน (Quick Start)",
          intro:
            "HimServ ออกแบบเป็นโปรแกรมพกพา ไม่ต้องรันตัว Setup ลงเครื่อง และไม่ต้องตั้งค่า Environment Variable ของ Windows",
          steps: [
            "ดาวน์โหลดไฟล์ HimServ-vX.X.X-Portable-Win64.zip จากหน้าดาวน์โหลด",
            "แตกไฟล์ไปวางไว้ที่โฟลเดอร์สั้นๆ ไม่มีเว้นวรรค เช่น C:\\HimServ\\",
            "ดับเบิลคลิก C:\\HimServ\\himserv.exe แล้วกดปุ่ม Start All สีเขียว",
            "หากต้องการไอคอนบน Desktop ให้เก็บไฟล์จริงไว้ใน C:\\HimServ\\ แล้วคลิกขวา → Send to → Desktop (create shortcut) แทนการย้ายไฟล์ .exe ออกมา",
          ],
        },
        {
          id: "projects",
          title: "การวางโปรเจกต์เว็บ (/www)",
          intro:
            "วางโปรเจกต์เว็บไซต์ทั้งหมด (HTML, PHP, Laravel, WordPress, CodeIgniter) ไว้ในโฟลเดอร์ /www",
          steps: [
            "กดปุ่ม Root ที่แถบด้านล่างของโปรแกรมเพื่อเปิดโฟลเดอร์ C:\\HimServ\\www\\",
            "วางโฟลเดอร์โปรเจกต์ของคุณข้างใน เช่น C:\\HimServ\\www\\my-app\\",
            "เปิดเบราว์เซอร์ไปที่ http://localhost/my-app (หรือ /public สำหรับ Laravel)",
            "HimServ เปิด PHP Extension สำคัญให้ครบอัตโนมัติ: fileinfo, gd, intl, zip, mbstring, curl, openssl, mysqli และ pdo_mysql",
          ],
        },
        {
          id: "mysql",
          title: "MySQL และ phpMyAdmin",
          intro:
            "เมื่อกด Start MySQL ครั้งแรก หากโฟลเดอร์ /data/mysql ว่างอยู่ โปรแกรมจะรัน mysqld --initialize-insecure ให้อัตโนมัติ",
          steps: [
            "Host: 127.0.0.1 (หรือ localhost) · Port: 3306",
            "Username: root · Password: (ปล่อยว่าง)",
            "กดปุ่ม Database ในแอปเพื่อเปิด phpMyAdmin (http://localhost/phpmyadmin) ได้ทันที",
            "ตอนสั่งหยุด MySQL หรือปิดแอป ระบบจะรัน mysqladmin shutdown อย่างปลอดภัยเพื่อป้องกันข้อมูลเสียหาย",
          ],
        },
        {
          id: "mailpit",
          title: "ทดสอบส่งอีเมล (Mailpit)",
          intro:
            "ทดสอบระบบส่งอีเมล (เช่น ลืมรหัสผ่าน, แจ้งเตือนคำสั่งซื้อ) แบบออฟไลน์โดยไม่ต้องส่งออกเมลจริง",
          steps: [
            "SMTP Server: 127.0.0.1 · Port: 1025",
            "หน้ากล่องจดหมาย (Web UI): http://127.0.0.1:8025 (หรือกดปุ่ม Mailpit ในแอป)",
            "ตัวอย่างการตั้งค่าในไฟล์ .env ของ Laravel:",
          ],
          code: `MAIL_MAILER=smtp
MAIL_HOST=127.0.0.1
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null`,
        },
        {
          id: "terminal",
          title: "Dev Terminal และคำสั่ง CLI",
          intro:
            "อยากรันคำสั่ง php, mysql หรือ php artisan โดยไม่ต้องไปแก้ System PATH ของ Windows?",
          steps: [
            "กดปุ่ม Terminal ที่แถบเครื่องมือด้านล่างของ HimServ",
            "โปรแกรมจะเปิด Windows Terminal / PowerShell ที่โฟลเดอร์ /www พร้อมเพิ่ม PATH ของ PHP, MySQL, Apache และ Mailpit เฉพาะหน้าต่างนั้นทันที",
            "ลองพิมพ์คำสั่งใช้งานได้เลย:",
          ],
          code: `php -v
mysql -u root
php artisan migrate`,
        },
        {
          id: "faq",
          title: "แก้ปัญหาเบื้องต้น (FAQ)",
          intro: "คำถามที่พบบ่อยและวิธีแก้ไขอย่างรวดเร็ว",
          faqs: [
            {
              q: "แจ้งเตือนว่าพอร์ต 80 หรือ 3306 ไม่ว่าง",
              a: "แสดงว่ามีโปรแกรมอื่น (เช่น XAMPP, Laragon, IIS หรือ MySQL ตัวอื่น) ใช้พอร์ตนั้นอยู่ ให้ปิดโปรแกรมนั้นก่อนแล้วกด Start ใน HimServ ใหม่อีกครั้ง",
            },
            {
              q: "ย้ายโฟลเดอร์ HimServ ไปไดรฟ์อื่น (เช่น D:\\HimServ) ได้ไหม?",
              a: "ได้ 100% ครับ! แค่กด Stop All แล้วปิดโปรแกรม จากนั้นย้ายโฟลเดอร์ทั้งก้อนไปที่ใหม่ พอเปิดอีกครั้งโปรแกรมจะอัปเดต httpd.conf, my.ini และ php.ini ตาม Path ใหม่ให้อัตโนมัติ",
            },
            {
              q: "Windows Firewall เด้งถามตอนเปิดครั้งแรก",
              a: "กด Allow access (อนุญาตบน Private networks) เพื่อให้ Apache, MySQL และ Mailpit ทำงานบนเครื่องได้ปกติ",
            },
          ],
        },
      ],
    },
    donate: {
      eyebrow: "สนับสนุนผู้พัฒนา",
      title: "เลี้ยงกาแฟให้ผู้พัฒนา HimServ",
      subtitle:
        "HimServ เปิดให้ใช้งานฟรี 100% และเป็นโอเพนซอร์ส หากโปรแกรมนี้ช่วยประหยัดเวลาทำงานของคุณ สามารถร่วมสนับสนุนเพื่อเป็นกำลังใจในการพัฒนาฟีเจอร์ใหม่ๆ ได้ครับ!",
      globalTitle: "สนับสนุนจากต่างประเทศ (Global)",
      globalDesc: "รองรับบัตรเครดิต / PayPal ผ่าน Buy Me a Coffee หรือ GitHub Sponsors",
      bmacBtn: "Buy Me a Coffee",
      sponsorBtn: "GitHub Sponsors",
      thaiTitle: "สแกน PromptPay (ประเทศไทย)",
      thaiDesc: "สแกนผ่านแอปธนาคารไทยได้ทุกธนาคารเพื่อสนับสนุนผู้พัฒนาโดยตรง",
      qrPlaceholder: "วางรูป QR พร้อมเพย์ของคุณที่ /public/promptpay-qr.png",
      starNote: "แค่ช่วยกด Star บน GitHub หรือแชร์ต่อให้เพื่อน ก็เป็นกำลังใจมหาศาลแล้วครับ!",
    },
    footer: {
      tagline: "โปรแกรมจำลองเว็บเซิร์ฟเวอร์แบบพกพาที่เร็วและเบาสำหรับ Windows",
      product: "ผลิตภัณฑ์",
      resources: "แหล่งข้อมูล",
      rights: "โอเพนซอร์ส · สร้างด้วย Rust, Tauri v2 & Next.js",
    },
  },
} as const;

export type Translations = (typeof translations)[Locale];
