document.addEventListener("DOMContentLoaded", () => {

    // 1. Mobile Drawer Navigation & Back Button State Handler
    const menuBtn = document.getElementById("menuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

    const toggleDrawer = (open) => {
        if (!mobileDrawer) return;
        if (open) {
            mobileDrawer.classList.add("active");
            pushStateForBackHandler("drawer");
        } else {
            mobileDrawer.classList.remove("active");
        }
    };

    if (menuBtn && mobileDrawer) {
        menuBtn.addEventListener("click", () => {
            const isOpen = mobileDrawer.classList.contains("active");
            toggleDrawer(!isOpen);
        });

        document.querySelectorAll(".drawer-link, .drawer-wa-btn").forEach(link => {
            link.addEventListener("click", () => {
                toggleDrawer(false);
            });
        });
    }

    // 2. Booking Modal Logic
    const bookingModal = document.getElementById("bookingModal");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const pConcernInput = document.getElementById("pConcern");

    window.openBookingModal = (treatmentName = "General Consultation") => {
        if (bookingModal) {
            bookingModal.classList.add("active");
            pushStateForBackHandler("modal");

            if (pConcernInput) {
                pConcernInput.value = treatmentName;
            }
        }
    };

    const closeBookingModal = () => {
        if (bookingModal && bookingModal.classList.contains("active")) {
            bookingModal.classList.remove("active");
        }
    };

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeBookingModal);
    }

    if (bookingModal) {
        bookingModal.addEventListener("click", (e) => {
            if (e.target === bookingModal) {
                closeBookingModal();
            }
        });
    }

    // 3. Hardware Back Button Support (Closes modal/drawer cleanly)
    function pushStateForBackHandler(type) {
        if (window.history && window.history.pushState) {
            window.history.pushState({ popupOpen: type }, "");
        }
    }

    window.addEventListener("popstate", () => {
        if (bookingModal && bookingModal.classList.contains("active")) {
            closeBookingModal();
        }
        if (mobileDrawer && mobileDrawer.classList.contains("active")) {
            mobileDrawer.classList.remove("active");
        }
    });

    // 4. Form Submission & Structured WhatsApp Redirect (Works for both Gynae & Urology)
    const appointmentForm = document.getElementById("appointmentForm");
    if (appointmentForm) {
        appointmentForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("pName").value.trim();
            const phone = document.getElementById("pPhone").value.trim();
            const ageInput = document.getElementById("pAgeGender") || document.getElementById("pAge");
            const ageGender = ageInput ? ageInput.value.trim() : "Not specified";
            const concern = document.getElementById("pConcern").value.trim();
            const slot = document.getElementById("pSlot").value.trim() || "Not specified";

            const path = window.location.pathname.toLowerCase();
            const isUrology = path.includes("urology") || path.includes("kidney-stone") || path.includes("prostate");
            const doctorName = isUrology ? "Dr. Himanshu Gehlot" : "Dr. Pooja Gehlot";

            const message = `*NEW APPOINTMENT BOOKING REQUEST*\n` +
                `-----------------------------------\n` +
                `*Patient Name:* ${name}\n` +
                `*Phone Number:* ${phone}\n` +
                `*Age / Gender:* ${ageGender}\n` +
                `*Concern / Treatment:* ${concern}\n` +
                `*Preferred Slot:* ${slot}\n` +
                `-----------------------------------\n` +
                `Please confirm my consultation booking slot with ${doctorName}.`;

            const clinicPhoneNumber = "916377720147";
            window.open(`https://wa.me/${clinicPhoneNumber}?text=${encodeURIComponent(message)}`, "_blank");

            closeBookingModal();
            appointmentForm.reset();
        });
    }

    // 5. Scroll & Reveal IntersectionObserver (Smooth Entrance Animations)
    const revealElements = document.querySelectorAll(".reveal-left, .reveal-right, .reveal-up");

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. SEO-Safe Typewriter Effect IntersectionObserver
    const typewriterTargets = document.querySelectorAll(".tw-target");

    const typeWriter = (element, text, speed = 35) => {
        let i = 0;
        element.textContent = "";
        const timer = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(timer);
                element.classList.add("tw-done");
            }
        }, speed);
    };

    const typewriterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const fullText = target.getAttribute("data-text") || target.textContent.trim();
                if (fullText) {
                    typeWriter(target, fullText);
                }
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.3 });

    typewriterTargets.forEach(el => typewriterObserver.observe(el));

    // 7. Dynamic Counter Statistics
    const counters = document.querySelectorAll(".counter");
    let hasCounted = false;

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            let count = 0;
            const increment = target / 40;

            const updateNumber = () => {
                count += increment;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateNumber, 35);
                } else {
                    counter.innerText = target;
                }
            };
            updateNumber();
        });
    };

    const statsStrip = document.querySelector(".stats-strip");
    if (statsStrip) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                hasCounted = true;
                startCounters();
            }
        }, { threshold: 0.3 });

        statsObserver.observe(statsStrip);
    }
});


// ==========================================
// 1. Mobile Sticky Call + WhatsApp Bar
// ==========================================
let currentAiLang = "en"; // Default: Professional English (1-click switch to Hinglish)

document.addEventListener("DOMContentLoaded", function () {
    const stickyBar = document.createElement("div");
    stickyBar.className = "mobile-sticky-bar";
    stickyBar.innerHTML = `
        <a href="tel:+916377720147" class="sticky-call-btn">
            <i class="fa-solid fa-phone"></i> Call Clinic Now
        </a>
        <a href="https://wa.me/916377720147?text=Hello%20Gehlot%20Speciality%20Clinic,%20I%20want%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" class="sticky-wa-btn">
            <i class="fa-brands fa-whatsapp"></i> WhatsApp Book
        </a>
    `;
    document.body.appendChild(stickyBar);

    // ==========================================
    // 2. Gehlot AI Care Assistant (English + Hinglish)
    // ==========================================
    const aiWrapper = document.createElement("div");
    aiWrapper.innerHTML = `
        <button class="ai-chat-launcher" id="aiLauncherBtn" aria-label="Open AI Health Assistant">
            <i class="fa-solid fa-wand-magic-sparkles"></i> AI Care Guide
        </button>

        <div class="ai-chat-box" id="aiChatBox">
            <div class="ai-chat-header">
                <div>
                    <h4>Gehlot AI Care Guide</h4>
                    <span id="aiHeaderSub">24/7 Treatment &amp; OPD Assistant</span>
                </div>
                <div style="display:flex; align-items:center; gap:6px;">
                    <div class="ai-lang-switch" role="group" aria-label="Language Toggle">
                        <button type="button" class="ai-lang-btn active" id="langEnBtn" onclick="setAiLang('en')">English</button>
                        <button type="button" class="ai-lang-btn" id="langHiBtn" onclick="setAiLang('hi')">Hinglish</button>
                    </div>
                    <button class="ai-chat-close" id="aiCloseBtn">&times;</button>
                </div>
            </div>

            <div class="ai-chat-messages" id="aiMessages"></div>

            <div class="ai-quick-chips" id="aiQuickChips"></div>

            <div class="ai-chat-input-row">
                <input type="text" id="aiUserInput" placeholder="Ask about treatment, symptoms, or OPD..." />
                <button id="aiSendBtn" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    document.body.appendChild(aiWrapper);

    renderAiWelcome();

    const launcher = document.getElementById("aiLauncherBtn");
    const chatBox = document.getElementById("aiChatBox");
    const closeBtn = document.getElementById("aiCloseBtn");
    const sendBtn = document.getElementById("aiSendBtn");
    const userInput = document.getElementById("aiUserInput");

  // Open / Close AI Chat with Mobile Back Button Support
    function openAiChat() {
        if (!chatBox.classList.contains("open")) {
            chatBox.classList.add("open");
            history.pushState({ aiChatOpen: true }, "");
        }
    }

    function closeAiChat(fromPopState = false) {
        if (chatBox.classList.contains("open")) {
            chatBox.classList.remove("open");
            if (!fromPopState && history.state && history.state.aiChatOpen) {
                history.back();
            }
        }
    }

    launcher.addEventListener("click", () => {
        if (chatBox.classList.contains("open")) {
            closeAiChat(false);
        } else {
            openAiChat();
        }
    });

    closeBtn.addEventListener("click", () => closeAiChat(false));

    window.addEventListener("popstate", () => {
        if (chatBox.classList.contains("open")) {
            closeAiChat(true);
        }
    });

    sendBtn.addEventListener("click", () => handleUserQuery());
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleUserQuery();
    });
});

function setAiLang(lang) {
    currentAiLang = lang;
    document.getElementById("langEnBtn").classList.toggle("active", lang === "en");
    document.getElementById("langHiBtn").classList.toggle("active", lang === "hi");

    const input = document.getElementById("aiUserInput");
    const sub = document.getElementById("aiHeaderSub");

    if (lang === "en") {
        sub.textContent = "24/7 Treatment & OPD Assistant";
        input.placeholder = "Ask about treatment, symptoms, or OPD...";
    } else {
        sub.textContent = "Aasaan Bhasha Mein Ilaj aur OPD Guide";
        input.placeholder = "Apna sawal likhein (jaise stone, PCOS, time)...";
    }

    renderAiWelcome();
}

function renderAiWelcome() {
    const msgBox = document.getElementById("aiMessages");
    const chipBox = document.getElementById("aiQuickChips");

    if (currentAiLang === "en") {
        msgBox.innerHTML = `
            <div class="ai-msg-bot">
                Namaste! 👋 Welcome to <strong>Gehlot Speciality Clinic, Jodhpur</strong>.<br><br>
                How can I guide you today? Tap a topic below or type your medical question (switch to <strong>Hinglish</strong> anytime at the top):
            </div>
        `;
        chipBox.innerHTML = `
            <button class="ai-chip" onclick="askAiTopic('pregnancy')">🤰 Pregnancy &amp; Delivery</button>
            <button class="ai-chip" onclick="askAiTopic('pcos')">🌸 PCOS / Periods</button>
            <button class="ai-chip uro" onclick="askAiTopic('stone')">💎 Kidney Stone</button>
            <button class="ai-chip uro" onclick="askAiTopic('prostate')">🩺 Prostate Care</button>
            <button class="ai-chip" onclick="askAiTopic('timings')">⏰ OPD Timings</button>
        `;
    } else {
        msgBox.innerHTML = `
            <div class="ai-msg-bot">
                Namaste! 👋 <strong>Gehlot Speciality Clinic, Jodhpur</strong> mein aapka swagat hai.<br><br>
                Aap kis bimari, ilaj ya doctor ke baare mein jaanna chahte hain? Neeche button dabayein ya apna sawal likhein:
            </div>
        `;
        chipBox.innerHTML = `
            <button class="ai-chip" onclick="askAiTopic('pregnancy')">🤰 Pregnancy / Delivery</button>
            <button class="ai-chip" onclick="askAiTopic('pcos')">🌸 PCOS / Mahavari</button>
            <button class="ai-chip uro" onclick="askAiTopic('stone')">💎 Pathri (Kidney Stone)</button>
            <button class="ai-chip uro" onclick="askAiTopic('prostate')">🩺 Prostate / Peshab</button>
            <button class="ai-chip" onclick="askAiTopic('timings')">⏰ OPD Time &amp; Pata</button>
        `;
    }
}

function appendAiMessage(text, isUser = false) {
    const box = document.getElementById("aiMessages");
    const div = document.createElement("div");
    div.className = isUser ? "ai-msg-user" : "ai-msg-bot";
    div.innerHTML = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
}

function getAiResponse(query) {
    const q = query.toLowerCase();
    const isEn = currentAiLang === "en";

    if (q.includes("stone") || q.includes("pathri") || q.includes("rirs") || q.includes("pcnl") || q.includes("pain") || q.includes("dard")) {
        return isEn
            ? `<strong>Kidney Stone Care (Dr. Himanshu Gehlot, MCh Urology):</strong><br>
               Small stones (up to 5–6 mm) often pass with medication and hydration. For larger or stuck stones, stitch-free <strong>Laser RIRS &amp; URS</strong> procedures ensure quick, safe removal.<br><br>
               👉 <a href="kidney-stone-treatment-jodhpur.html" style="color:#0d9488;font-weight:700;">View Kidney Stone Treatment</a><br>
               📞 Direct Helpline: <a href="tel:+916377720147" style="color:#0f172a;font-weight:700;">+91 63777 20147</a>`
            : `<strong>Pathri ka Ilaj (Dr. Himanshu Gehlot, MCh Urology):</strong><br>
               Chhoti pathri (5–6 mm tak) aksar dawaiyon aur sahi paani-aahar se nikal jaati hai. Badi ya atki hui pathri ke liye bina cheere <strong>Laser RIRS / URS</strong> ki suvidha hai.<br><br>
               👉 <a href="kidney-stone-treatment-jodhpur.html" style="color:#0d9488;font-weight:700;">Pathri ke Ilaj ki Jaankari Dekhein</a><br>
               📞 Seedhi Baat Karein: <a href="tel:+916377720147" style="color:#0f172a;font-weight:700;">+91 63777 20147</a>`;
    }

    if (q.includes("prostate") || q.includes("urine") || q.includes("peshab") || q.includes("bph") || q.includes("turp")) {
        return isEn
            ? `<strong>Enlarged Prostate / BPH Care (Dr. Himanshu Gehlot):</strong><br>
               Frequent nighttime urination or weak urine flow is initially managed with targeted medicines. When surgery is needed, stitch-free endoscopic <strong>Bipolar TURP / Laser</strong> provides lasting relief.<br><br>
               👉 <a href="prostate-treatment-jodhpur.html" style="color:#0d9488;font-weight:700;">View Prostate Care Details</a>`
            : `<strong>Prostate / Peshab ki Dikkat (Dr. Himanshu Gehlot):</strong><br>
               Raat mein baar-baar peshab aana ya kamzor dhaar (BPH) ka ilaj pehle dawaiyon se hota hai, aur zarurat padne par bina taanke ke <strong>Bipolar TURP / Laser</strong> se kiya jaata hai.<br><br>
               👉 <a href="prostate-treatment-jodhpur.html" style="color:#0d9488;font-weight:700;">Prostate Ilaj ki Jaankari Dekhein</a>`;
    }

    if (q.includes("male") || q.includes("sperm") || q.includes("varicocele") || q.includes("andrology")) {
        return isEn
            ? `<strong>Confidential Male Fertility &amp; Andrology Care:</strong><br>
               Dr. Himanshu Gehlot provides private, evidence-based evaluation and treatment for low sperm count, motility issues, varicocele, and men's reproductive health.<br><br>
               👉 <a href="male-infertility-treatment-jodhpur.html" style="color:#0d9488;font-weight:700;">View Andrology &amp; Male Fertility</a>`
            : `<strong>Confidential Male Fertility &amp; Andrology Care:</strong><br>
               Low sperm count, motility, ya varicocele ke liye Dr. Himanshu Gehlot 100% gupt (private) jaanch aur sahi ilaj dete hain.<br><br>
               👉 <a href="male-infertility-treatment-jodhpur.html" style="color:#0d9488;font-weight:700;">Male Fertility Page Dekhein</a>`;
    }

    if (q.includes("pregnancy") || q.includes("delivery") || q.includes("garbh") || q.includes("painless") || q.includes("normal")) {
        return isEn
            ? `<strong>Maternity &amp; Painless Delivery (Dr. Pooja Gehlot, MS, DNB):</strong><br>
               Backed by 4000+ safe deliveries, we provide specialized monitoring for High-Risk Pregnancies (BP, Sugar, Thyroid) and safe <strong>Epidural Painless Normal Delivery</strong>.<br><br>
               👉 <a href="high-risk-pregnancy-jodhpur.html" style="color:#db2777;font-weight:700;">High-Risk Pregnancy</a> | <a href="painless-delivery-jodhpur.html" style="color:#db2777;font-weight:700;">Painless Delivery</a>`
            : `<strong>Pregnancy aur Painless Delivery (Dr. Pooja Gehlot, MS, DNB):</strong><br>
               4000+ safe deliveries ke anubhav ke saath High-Risk Pregnancy (BP, Sugar, Thyroid) aur <strong>Epidural Painless Normal Delivery</strong> ki suvidha available hai.<br><br>
               👉 <a href="high-risk-pregnancy-jodhpur.html" style="color:#db2777;font-weight:700;">High-Risk Pregnancy</a> | <a href="painless-delivery-jodhpur.html" style="color:#db2777;font-weight:700;">Painless Delivery</a>`;
    }

    if (q.includes("pcos") || q.includes("pcod") || q.includes("period") || q.includes("mahavari") || q.includes("weight") || q.includes("hormone")) {
        return isEn
            ? `<strong>PCOS / PCOD &amp; Irregular Periods (Dr. Pooja Gehlot):</strong><br>
               We focus on root-cause hormonal balance, insulin resistance management, and a practical Indian PCOS Diet Chart rather than temporary fixes.<br><br>
               👉 <a href="pcos-treatment-jodhpur.html" style="color:#db2777;font-weight:700;">View PCOS Care &amp; Diet Chart</a>`
            : `<strong>PCOS / PCOD aur Aniyamit Mahavari (Dr. Pooja Gehlot):</strong><br>
               Hum root-cause hormone balance, weight/insulin control, aur aasaan Indian PCOS Diet Chart se periods ko regular karte hain.<br><br>
               👉 <a href="pcos-treatment-jodhpur.html" style="color:#db2777;font-weight:700;">PCOS Ilaj aur Diet Chart Dekhein</a>`;
    }

    if (q.includes("infertility") || q.includes("conceive") || q.includes("baby") || q.includes("iui") || q.includes("bachcha")) {
        return isEn
            ? `<strong>Couple Fertility &amp; IUI Care:</strong><br>
               Dr. Pooja Gehlot and Dr. Himanshu Gehlot evaluate both partners under one roof—offering ethical follicular monitoring, ovulation induction, and IUI.<br><br>
               👉 <a href="infertility-treatment-jodhpur.html" style="color:#db2777;font-weight:700;">Explore Fertility Care</a>`
            : `<strong>Couple Fertility aur IUI Care:</strong><br>
               Dr. Pooja Gehlot aur Dr. Himanshu Gehlot ek hi clinic mein pati-patni dono ki step-by-step jaanch, follicular tracking aur IUI karte hain.<br><br>
               👉 <a href="infertility-treatment-jodhpur.html" style="color:#db2777;font-weight:700;">Fertility Care Dekhein</a>`;
    }

    if (q.includes("fibroid") || q.includes("cyst") || q.includes("laparoscop") || q.includes("hysterectomy") || q.includes("operation") || q.includes("rasoli")) {
        return isEn
            ? `<strong>Keyhole Laparoscopic Surgery (Dr. Pooja Gehlot):</strong><br>
               Minimally invasive keyhole procedures for fibroids, ovarian cysts, and hysterectomy with tiny scars and 24–48 hour hospital discharge.<br><br>
               👉 <a href="laparoscopic-surgery-jodhpur.html" style="color:#db2777;font-weight:700;">View Laparoscopic Surgeries</a>`
            : `<strong>Keyhole Laparoscopic Surgery (Dr. Pooja Gehlot):</strong><br>
               Rasoli (fibroids), ovarian cyst, aur bachchedani ke operation ke liye chhote keyhole (24–48 ghante mein chhutti) ki suvidha hai.<br><br>
               👉 <a href="laparoscopic-surgery-jodhpur.html" style="color:#db2777;font-weight:700;">Laparoscopic Surgery Dekhein</a>`;
    }

    if (q.includes("time") || q.includes("timing") || q.includes("address") || q.includes("location") || q.includes("kahan") || q.includes("pata") || q.includes("fee")) {
        return isEn
            ? `<strong>Clinic Location &amp; OPD Timings:</strong><br>
               📍 Ram Sagar Rd, near Honda Showroom, Bhadwasiya, Jodhpur<br>
               👩‍⚕️ <strong>Dr. Pooja Gehlot:</strong> Mon–Sat (9:30–11 AM &amp; 5–8 PM), Sun (9:30–11 AM)<br>
               👨‍⚕️ <strong>Dr. Himanshu Gehlot:</strong> Mon–Sat (6:00 PM onwards)<br><br>
               📞 Call Appointment Desk: <a href="tel:+916377720147" style="color:#db2777;font-weight:700;">+91 63777 20147</a>`
            : `<strong>Clinic ka Pata aur OPD Time:</strong><br>
               📍 Ram Sagar Rd, Honda Showroom ke paas, Bhadwasiya, Jodhpur<br>
               👩‍⚕️ <strong>Dr. Pooja Gehlot:</strong> Som–Shani (Subah 9:30–11 AM aur Shaam 5–8 PM), Ravivar (9:30–11 AM)<br>
               👨‍⚕️ <strong>Dr. Himanshu Gehlot:</strong> Som–Shani (Shaam 6:00 PM se)<br><br>
               📞 Call Karein: <a href="tel:+916377720147" style="color:#db2777;font-weight:700;">+91 63777 20147</a>`;
    }

    return isEn
        ? `Thank you for your query! For personalized medical advice or to share your reports, please call or message our clinic desk directly:<br><br>
           📞 <a href="tel:+916377720147" style="color:#0f172a;font-weight:700;">Call: +91 63777 20147</a><br>
           💬 <a href="https://wa.me/916377720147?text=Hello%20Gehlot%20Speciality%20Clinic,%20I%20have%20a%20query%20regarding%20treatment." target="_blank" style="color:#16a34a;font-weight:700;">Chat on WhatsApp ➔</a>`
        : `Aapke sawal ke liye dhanyavaad! Sahi medical salah ke liye ya apni report dikhane ke liye aap seedha clinic par call ya WhatsApp kar sakte hain:<br><br>
           📞 <a href="tel:+916377720147" style="color:#0f172a;font-weight:700;">Call Karein: +91 63777 20147</a><br>
           💬 <a href="https://wa.me/916377720147?text=Hello%20Gehlot%20Speciality%20Clinic,%20mujhe%20ilaj%20ke%20baare%20mein%20jaankari%20chahiye." target="_blank" style="color:#16a34a;font-weight:700;">WhatsApp par Baat Karein ➔</a>`;
}

function askAiTopic(topic) {
    const labelsEn = {
        pregnancy: "Tell me about Pregnancy & Painless Delivery",
        pcos: "How do you treat PCOS / Irregular periods?",
        stone: "What is the treatment for Kidney Stones?",
        prostate: "Tell me about Enlarged Prostate (BPH) care",
        timings: "What are the clinic timings and address?"
    };
    const labelsHi = {
        pregnancy: "Pregnancy aur Painless Delivery ke baare mein batayein",
        pcos: "PCOS / Aniyamit mahavari ka ilaj kaise hota hai?",
        stone: "Pathri (Kidney Stone) ka laser ilaj kaise hota hai?",
        prostate: "Prostate aur peshab ki dikkat ka ilaj batayein",
        timings: "Clinic ka pata aur OPD time kya hai?"
    };
    const label = currentAiLang === "en" ? labelsEn[topic] : labelsHi[topic];
    appendAiMessage(label, true);
    setTimeout(() => appendAiMessage(getAiResponse(topic), false), 300);
}

function handleUserQuery() {
    const input = document.getElementById("aiUserInput");
    const text = input.value.trim();
    if (!text) return;
    appendAiMessage(text, true);
    input.value = "";
    setTimeout(() => appendAiMessage(getAiResponse(text), false), 350);
}

