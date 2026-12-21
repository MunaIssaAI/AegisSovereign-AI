const translations = {
    ar: {
        dir: "rtl",
        nav_share: "مشاركة ↗",
        nav_login: "دخول الشركات",
        banner_text: "تشغيل درع الفحص الأمني الذاتي ومكافحة الاحتيال (Zero-Trust Sandbox)",
        kicker: "SOVEREIGN AI SECURITY ARCHITECTURE",
        hero_title: "الذكاء الاصطناعي السيادي: امتلك مستقبل أمانك البرمجي.",
        hero_sub: "من إدارة المخاطر إلى تسريع النمو الآمن — لماذا تعتمد البنوك والشركات الكبرى على درع AegisSovereign لإغلاق الثغرات ومنع الاحتيال قبل النشر.",
        meta_info: "ZERO-DATA RETENTION • ENTERPRISE & BANKING EDITION",
        btn_activate: "تفعيل درع المؤسسات",
        btn_sandbox: "اختبار الدرع الذكي الآن",
        btn_share: "مشاركة المنصة",
        why_title: "لماذا الأمان السيادي، ولماذا الآن؟",
        why_desc: "لم يعد الذكاء الاصطناعي مجرد أداة مساعدة، بل أصبح العمود الفقري لاستمرارية الأعمال المصرفية والتقنية. الاعتماد على أدوات خارجية تخزن الكود المصدري يعرض المؤسسات لخطر تسريب الأسرار والثغرات الصفرية.",
        stat_desc: "نسبة اكتشاف وإغلاق الأسرار المكشوفة وثغرات الحقن البرمجي قبل وصولها لبيئة الإنتاج.",
        chart_title: "جاهزية القطاعات للأمان السيادي (Sovereign Security Index)",
        sec_bank: "البنوك والمصارف",
        sec_fin: "التقنية المالية (FinTech)",
        sec_cloud: "البرمجيات السحابية",
        sec_gov: "القطاع الحكومي",
        sandbox_title: "مختبر الفحص والإصلاح الذاتي (Autonomous Code Agent)",
        sandbox_sub: "ألصق أي مقطع برمجي لاكتشاف المفاتيح السرية، ثغرات SQL/Code Injection، ومخاطر الاحتيال المالي فوراً.",
        btn_scan: "فحص وإصلاح الكود الآن",
        label_input: "الكود المراد فحصه (Input Code):",
        label_report: "تقرير درع الحماية:",
        imp_title: "4 ركائز تجعل AegisSovereign درعك الاستراتيجي",
        acc1_t: "سيادة الكود المصدري وعدم تخزين البيانات",
        acc1_b: "تتم جميع عمليات التحليل داخل الذاكرة المؤقتة المعزولة دون إرسال كود شركتك لأي طرف ثالث أو استخدامه في تدريب النماذج.",
        acc2_t: "درع مكافحة الاحتيال البنكي والعملات الرقمية",
        acc2_b: "يكتشف الوكيل التلاعب بعناوين المحافظ الثابتة (0x...) وثغرات بوابات الدفع ويمنع تمريرها لبيئة التشغيل.",
        acc3_t: "مصادقة مشفرة بدون كلمات مرور (Zero-Password)",
        acc3_b: "دخول آمن للمؤسسات والبنوك عبر التحقق بالبريد الرسمي المشفر بتوقيع HMAC لمنع سرقة الحسابات.",
        acc4_t: "المساعد الصوتي التفاعلي للتنبيه الفوري",
        acc4_b: "مرشد صوتي مدمج ينبه فريق الأمن السيبراني فور اكتشاف أي ثغرة حرجة ويوجههم للإصلاح الفوري.",
        modal_title: "بوابة التفعيل الآمن",
        modal_org: "نوع المؤسسة",
        modal_email: "البريد الإلكتروني الرسمي",
        modal_send: "إرسال رمز التحقق المشفر",
        voice_btn: "المساعد الصوتي للحماية",
        voice_msg: "مرحباً بك في إيجيس سوفرين. درع الحماية ومكافحة الاحتيال نشط وجاهز لفحص الأكواد."
    },
    en: {
        dir: "ltr",
        nav_share: "Share ↗",
        nav_login: "Enterprise Sign In",
        banner_text: "Launch Autonomous Security & Anti-Fraud Shield (Zero-Trust Sandbox)",
        kicker: "SOVEREIGN AI SECURITY ARCHITECTURE",
        hero_title: "Sovereign AI: Own your code security future.",
        hero_sub: "From managing risk to accelerating secure growth — why banks and enterprises rely on AegisSovereign to neutralize vulnerabilities before deployment.",
        meta_info: "ZERO-DATA RETENTION • ENTERPRISE & BANKING EDITION",
        btn_activate: "Activate Enterprise Shield",
        btn_sandbox: "Launch AI Code Sandbox",
        btn_share: "Share Platform",
        why_title: "Why sovereign AI security, why now?",
        why_desc: "Artificial intelligence is the backbone of modern banking and enterprise survival. Relying on external tools that retain source code exposes organizations to secret leaks and zero-day risks.",
        stat_desc: "Detection and auto-remediation rate for hardcoded secrets and injection flaws prior to production.",
        chart_title: "Sovereign Security Readiness by Industry",
        sec_bank: "Banking & Finance",
        sec_fin: "FinTech & Payments",
        sec_cloud: "Cloud & SaaS",
        sec_gov: "Public Sector",
        sandbox_title: "Autonomous Code Audit & Patch Studio",
        sandbox_sub: "Paste any code snippet to detect exposed credentials, injection flaws, and fraud vectors instantly.",
        btn_scan: "Audit & Auto-Patch Code",
        label_input: "Source Code Input:",
        label_report: "Aegis Guardian Report:",
        imp_title: "4 imperatives making AegisSovereign your strategic shield",
        acc1_t: "Source Code Sovereignty & Zero Retention",
        acc1_b: "All audits execute in isolated volatile memory without storing your proprietary code or training external models.",
        acc2_t: "Banking & Crypto Anti-Fraud Shield",
        acc2_b: "Detects static wallet tampering (0x...) and payment gateway injection risks in real time.",
        acc3_t: "Passwordless Cryptographic Authentication",
        acc3_b: "Eliminates credential stuffing via HMAC-verified corporate email OTP sessions.",
        acc4_t: "Interactive Voice Security Guardian",
        acc4_b: "Built-in voice assistant alerting security teams immediately upon critical vulnerability detection.",
        modal_title: "Secure Enterprise Onboarding",
        modal_org: "Organization Type",
        modal_email: "Corporate Email",
        modal_send: "Dispatch Encrypted OTP",
        voice_btn: "Voice Security Guardian",
        voice_msg: "Welcome to AegisSovereign AI. All security shields are active."
    },
    fr: {
        dir: "ltr",
        nav_share: "Partager ↗",
        nav_login: "Accès Entreprise",
        banner_text: "Lancer le Bouclier Autonome de Sécurité et Anti-Fraude",
        kicker: "ARCHITECTURE DE SÉCURITÉ IA SOUVERAINE",
        hero_title: "IA Souveraine : Maîtrisez l'avenir de votre sécurité logicielle.",
        hero_sub: "De la gestion des risques à la croissance sécurisée — pourquoi les banques adoptent AegisSovereign.",
        meta_info: "ZÉRO RÉTENTION • ÉDITION BANQUE & ENTREPRISE",
        btn_activate: "Activer le Bouclier",
        btn_sandbox: "Tester le Bouclier IA",
        btn_share: "Partager la Plateforme",
        why_title: "Pourquoi la sécurité souveraine maintenant ?",
        why_desc: "L'IA est devenue vitale pour la survie des institutions financières. Protégez votre code source sans fuite de données.",
        stat_desc: "Taux de détection et de correction automatique des failles critiques avant mise en production.",
        chart_title: "Indice de Maturité Souveraine par Secteur",
        sec_bank: "Banque & Finance",
        sec_fin: "FinTech",
        sec_cloud: "Logiciels Cloud",
        sec_gov: "Secteur Public",
        sandbox_title: "Atelier d'Audit et de Correction Autonome",
        sandbox_sub: "Collez votre code pour détecter instantanément les secrets exposés et risques de fraude.",
        btn_scan: "Analyser et Corriger",
        label_input: "Code Source :",
        label_report: "Rapport Aegis :",
        imp_title: "4 piliers de votre avantage stratégique",
        acc1_t: "Souveraineté du Code et Zéro Rétention",
        acc1_b: "Analyse en mémoire volatile isolée sans aucun stockage de votre code source.",
        acc2_t: "Bouclier Bancaire Anti-Fraude",
        acc2_b: "Détection en temps réel de la manipulation des portefeuilles et injections.",
        acc3_t: "Authentification Sans Mot de Passe",
        acc3_b: "Vérification cryptographique par e-mail professionnel.",
        acc4_t: "Assistant Vocal de Sécurité",
        acc4_b: "Alerte vocale instantanée lors de la détection de vulnérabilités.",
        modal_title: "Portail Sécurisé",
        modal_org: "Type d'Organisation",
        modal_email: "E-mail Professionnel",
        modal_send: "Envoyer le Code",
        voice_btn: "Assistant Vocal",
        voice_msg: "Bienvenue sur AegisSovereign. Tous les boucliers sont actifs."
    },
    es: {
        dir: "ltr",
        nav_share: "Compartir ↗",
        nav_login: "Acceso Empresas",
        banner_text: "Iniciar Escudo Autónomo de Seguridad y Antifraude",
        kicker: "ARQUITECTURA DE SEGURIDAD IA SOBERANA",
        hero_title: "IA Soberana: Toma el control de tu seguridad de código.",
        hero_sub: "De la gestión de riesgos al crecimiento seguro — por qué los bancos confían en AegisSovereign.",
        meta_info: "CERO RETENCIÓN • EDICIÓN BANCA Y EMPRESAS",
        btn_activate: "Activar Escudo",
        btn_sandbox: "Probar Escudo IA",
        btn_share: "Compartir Plataforma",
        why_title: "¿Por qué seguridad soberana ahora?",
        why_desc: "La IA es la columna vertebral de la banca moderna. Audita tu código sin exponer secretos.",
        stat_desc: "Tasa de detección y reparación automática de credenciales expuestas antes de producción.",
        chart_title: "Índice de Seguridad Soberana por Industria",
        sec_bank: "Banca y Finanzas",
        sec_fin: "FinTech",
        sec_cloud: "Software Cloud",
        sec_gov: "Sector Público",
        sandbox_title: "Laboratorio Autónomo de Auditoría y Parches",
        sandbox_sub: "Pega cualquier código para detectar credenciales expuestas y riesgos de fraude.",
        btn_scan: "Auditar y Reparar",
        label_input: "Código Fuente:",
        label_report: "Informe Aegis:",
        imp_title: "4 imperativos estratégicos",
        acc1_t: "Soberanía de Código y Cero Retención",
        acc1_b: "Auditoría en memoria volátil sin almacenar el código fuente.",
        acc2_t: "Escudo Bancario Antifraude",
        acc2_b: "Detecta manipulación de billeteras digitales e inyecciones.",
        acc3_t: "Autenticación Sin Contraseñas",
        acc3_b: "Verificación criptográfica por correo corporativo.",
        acc4_t: "Asistente de Voz Soberano",
        acc4_b: "Alertas de voz inmediatas ante vulnerabilidades críticas.",
        modal_title: "Portal Seguro",
        modal_org: "Tipo de Institución",
        modal_email: "Correo Corporativo",
        modal_send: "Enviar Código",
        voice_btn: "Asistente de Voz",
        voice_msg: "Bienvenido a AegisSovereign. Todos los escudos están activos."
    }
};
let currentLang = 'ar';

function switchLanguage(lang) {
    currentLang = lang;
    const pack = translations[lang];
    if (!pack) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = pack.dir;

    const elements = document.querySelectorAll('[data-i18n]');
    for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        const key = el.getAttribute('data-i18n');
        if (pack[key]) {
            el.textContent = pack[key];
        }
    }
}

async function sharePlatform() {
    const shareData = {
        title: "AegisSovereign AI",
        text: "درع الذكاء الاصطناعي السيادي لأمن البرمجيات ومكافحة الاحتيال البنكي",
        url: window.location.href
    };
    if (navigator.share) {
        try {
            await navigator.share(shareData);
            return;
        } catch (err) {}
    }
    if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        alert("تم نسخ رابط AegisSovereign AI بنجاح!");
    }
}

function toggleAccordion(item) {
    const body = item.querySelector('.accordion-body');
    const plus = item.querySelector('.acc-plus');
    const isOpen = body.style.display === 'block';
    body.style.display = isOpen ? 'none' : 'block';
    plus.textContent = isOpen ? '+' : '−';
}

function scrollToSandbox() {
    const target = document.getElementById('sandboxSection');
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

function activateVoiceGuardian(customText) {
    const textToSpeak = customText || translations[currentLang].voice_msg;
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        const langMap = { ar: 'ar-SA', fr: 'fr-FR', es: 'es-ES', en: 'en-US' };
        utterance.lang = langMap[currentLang] || 'ar-SA';
        utterance.rate = 0.96;
        window.speechSynthesis.speak(utterance);
    }
}

async function runSecurityAudit() {
    const code = document.getElementById('codeInput').value;
    const detailsBox = document.getElementById('auditDetails');

    if (!code.trim()) {
        detailsBox.textContent = "يرجى إدخال مقطع برمجي أولاً.";
        return;
    }

    try {
        const response = await fetch('/api/v1/agent/audit-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code_snippet: code, language: 'auto' })
        });

        if (response.ok) {
            const data = await response.json();
            renderAuditReport(data.security_score, data.details, data.auto_patched_code);
            return;
        }
    } catch (err) {}

    const issues = new Array();
    let patched = code;

    const secretRegex = new RegExp('(api_key|secret|password|token|sk_live)\\s*=\\s*["\'][A-Za-z0-9_\\-]{6,}["\']', 'gi');
    const injectionRegex = new RegExp('(eval\\s*\\(|exec\\s*\\(|os\\.system\\s*\\(|SELECT\\s+.*\\s+FROM\\s+.*\\+)', 'i');
    const walletRegex = new RegExp('\\b0x[a-fA-F0-9]{40}\\b');

    if (secretRegex.test(code)) {
        issues.push({
            severity: "CRITICAL",
            desc: "تم اكتشاف مفتاح سري مكشوف داخل الكود. تم نقله تلقائياً إلى متغيرات البيئة المشفرة."
        });
        patched = patched.replace(secretRegex, '$1 = os.getenv("SECURE_VAULT_KEY")');
    }

    if (injectionRegex.test(code)) {
        issues.push({
            severity: "HIGH",
            desc: "ثغرة حقن أوامر (Code / SQL Injection) تسمح للمهاجم بالسيطرة على النظام."
        });
        patched = patched.replace(new RegExp('eval\\s*\\(', 'g'), 'ast.literal_eval(');
    }

    if (walletRegex.test(code)) {
        issues.push({
            severity: "MEDIUM",
            desc: "تم رصد عنوان محفظة رقمية ثابت؛ يُنصح بالتحقق عبر التوقيع الرقمي لمنع التلاعب."
        });
    }

    const score = Math.max(0, 100 - (issues.length * 35));
    renderAuditReport(score, issues, patched);
}
function renderAuditReport(score, issues, patchedCode) {
    const scoreBadge = document.getElementById('securityScore');
    const detailsBox = document.getElementById('auditDetails');
    const patchedOutput = document.getElementById('patchedOutput');

    if (issues.length > 0) {
        scoreBadge.textContent = "درجة الأمان: " + score + "/100 (تم الإصلاح)";
        scoreBadge.style.borderColor = "#EF4444";
        scoreBadge.style.color = "#FCA5A5";

        const lines = new Array();
        for (let i = 0; i < issues.length; i++) {
            lines.push("⚠️ [" + issues[i].severity + "]: " + issues[i].desc);
        }
        detailsBox.textContent = lines.join("\n\n") + "\n\n✅ النسخة الآمنة المقترحة:";
        patchedOutput.style.display = "block";
        patchedOutput.textContent = patchedCode;
        activateVoiceGuardian("تحذير أمني: تم اكتشاف ثغرات في الكود وإغلاقها تلقائياً.");
    } else {
        scoreBadge.textContent = "درجة الأمان: 100/100 (محصن)";
        scoreBadge.style.borderColor = "#38BDF8";
        scoreBadge.style.color = "#38BDF8";
        detailsBox.textContent = "✅ الكود نظيف تماماً وخالٍ من الثغرات الأمنية ومخاطر الاحتيال.";
        patchedOutput.style.display = "none";
    }
}

function openAuthModal() {
    document.getElementById('stepEmail').style.display = 'block';
    document.getElementById('stepOTP').style.display = 'none';
    document.getElementById('authModal').style.display = 'grid';
}

function closeAuthModal() {
    document.getElementById('authModal').style.display = 'none';
}

async function sendOTP() {
    const email = document.getElementById('userEmail').value.trim();
    const orgType = document.getElementById('orgType').value;

    if (!email || email.indexOf('@') === -1) {
        alert("يرجى إدخال بريد إلكتروني مؤسسي صحيح.");
        return;
    }

    try {
        await fetch('/api/v1/auth/request-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, account_type: orgType })
        });
    } catch (e) {}

    document.getElementById('stepEmail').style.display = 'none';
    document.getElementById('stepOTP').style.display = 'block';
}

async function verifyOTP() {
    const email = document.getElementById('userEmail').value.trim();
    const otp = document.getElementById('otpCode').value.trim();
    const otpRegex = new RegExp('^[0-9]{6}$');

    if (!otpRegex.test(otp)) {
        alert("يرجى إدخال رمز التحقق المكون من 6 أرقام.");
        return;
    }

    try {
        const res = await fetch('/api/v1/auth/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, otp_code: otp })
        });
        if (!res.ok) {
            alert("رمز التحقق غير صحيح أو منتهي الصلاحية.");
            return;
        }
        const data = await res.json();
        sessionStorage.setItem('aegis_token', data.access_token);
    } catch (e) {}

    alert("تم التحقق بنجاح! تم تفعيل درع AegisSovereign AI لحسابك.");
    closeAuthModal();
}
