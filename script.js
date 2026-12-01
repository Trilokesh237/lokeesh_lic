
console.log("Welcome to my Insurance Advisor Website!");

const navbar = document.querySelector(".navbar");

if (navbar) {
    const updateNavbarHeight = () => {
        document.documentElement.style.setProperty(
            "--navbar-height",
            `${navbar.getBoundingClientRect().height}px`
        );
    };

    updateNavbarHeight();
    new ResizeObserver(updateNavbarHeight).observe(navbar);

    const menu = navbar.querySelector(".site-menu");
    const menuToggle = navbar.querySelector(".mobile-menu-toggle");
    const mobileLayout = window.matchMedia("(max-width: 768px)");

    const menuIsOpen = () => menuToggle.getAttribute("aria-expanded") === "true";

    const closeMenu = () => {
        if (menu.contains(document.activeElement)) {
            menuToggle.focus({ preventScroll: true });
        }
        menuToggle.setAttribute("aria-expanded", "false");
    };

    navbar.classList.add("has-mobile-menu");

    menuToggle.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", String(!menuIsOpen()));
    });

    document.addEventListener("click", event => {
        if (menuIsOpen() && !menuToggle.contains(event.target) &&
            (!menu.contains(event.target) || event.target.closest("a"))) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && menuIsOpen()) {
            closeMenu();
            menuToggle.focus({ preventScroll: true });
        }
    });

    mobileLayout.addEventListener("change", () => {
        menuToggle.setAttribute("aria-expanded", "false");
    });
}

const mobileMotion = window.matchMedia(
    "(max-width: 768px) and (prefers-reduced-motion: no-preference)"
);

if ("IntersectionObserver" in window) {
    const cards = document.querySelectorAll(
        ".plan-card, .comparison-card, .document-card, .selfservice-card, .trust-card"
    );
    const revealCards = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
            if (entry.isIntersecting && mobileMotion.matches) {
                entry.target.classList.add("mobile-card-entered");
                observer.unobserve(entry.target);
            }
        }
    }, { threshold: 0.2 });

    const updateCardMotion = () => {
        revealCards.disconnect();
        for (const card of cards) {
            card.classList.remove("mobile-card-entered");
            if (mobileMotion.matches) {
                revealCards.observe(card);
            }
        }
    };

    updateCardMotion();
    mobileMotion.addEventListener("change", updateCardMotion);
}

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // Hero star/heart buttons scroll after their own animation
        if (this.hasAttribute("data-burst") && !reducedMotion) return;

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: reducedMotion ? "instant" : "smooth"
            });
        }
    });
});

/* WHATSAPP ENQUIRY FORM */

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value;

        const phone = document.getElementById("customerPhone").value;

        const insurance = document.getElementById("insuranceType").value;

        const message = document.getElementById("customerMessage").value;

        const advisorNumber = "918555989558";

        const whatsappMessage =
            "Hello Sir,\n\n" +
            "I would like to know about insurance.\n\n" +
            "Name: " + name + "\n" +
            "Mobile Number: " + phone + "\n" +
            "Insurance Type: " + insurance + "\n" +
            "Message: " + message + "\n\n" +
            "Thank You.";

        const whatsappURL =
            "https://wa.me/" + advisorNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank", "noopener");

    });

}

/* AUTOMATIC COPYRIGHT YEAR */

const footerYear = document.getElementById("currentYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


/* OPEN FOOTER POLICY */

document.querySelectorAll(
    '.footer-links a[href="#privacy-policy"], ' +
    '.footer-links a[href="#legal-disclaimer"]'
).forEach(function(link) {

    link.addEventListener("click", function() {

        const section = document.querySelector(
            this.getAttribute("href")
        );

        if (section) {
            section.open = true;
        }

    });

});
/* NAVIGATION GOLDEN RIPPLE ANIMATION */

document.querySelectorAll(".nav-btn").forEach(button => {

    button.addEventListener("click", function () {

        this.classList.remove("ripple");

        // Restart animation on every click

        void this.offsetWidth;

        this.classList.add("ripple");

    });

    button.addEventListener("animationend", function (event) {

        if (event.animationName === "goldenRipple") {
            this.classList.remove("ripple");
        }

    });

});
/* INTERACTIVE INSURANCE NEEDS FINDER */

const finderPlans = {

    term: {
        title: "🛡️ Term Insurance",
        description:
            "నిర్ణీత కాలానికి మీ కుటుంబానికి ఆర్థిక రక్షణ అందించే బీమా గురించి తెలుసుకోండి.",
        video: "policies/term-insurance.html"
    },

    endowment: {
        title: "💰 Endowment Plans",
        description:
            "జీవిత బీమా రక్షణతో పాటు దీర్ఘకాలిక పొదుపు అవకాశాల గురించి తెలుసుకోండి.",
        video: "policies/endowment.html"
    },

    child: {
        title: "🎓 Child Insurance Plans",
        description:
            "మీ పిల్లల చదువు మరియు భవిష్యత్తు కోసం ఆర్థిక ప్రణాళిక గురించి తెలుసుకోండి.",
        video: "policies/child-plans.html"
    },

    moneyback: {
        title: "💵 Money Back Plans",
        description:
            "పాలసీ నిబంధనల ప్రకారం నిర్ణీత సమయాల్లో నగదు ప్రయోజనాలు అందించే పథకాల గురించి తెలుసుకోండి.",
        video: "policies/money-back.html"
    },

    pension: {
        title: "👴 Pension & Retirement Plans",
        description:
            "పదవీ విరమణ తర్వాత ఆదాయం కోసం ఆర్థిక ప్రణాళిక గురించి తెలుసుకోండి.",
        video: "policies/pension.html"
    },

    wholelife: {
        title: "❤️ Whole Life Insurance",
        description:
            "దీర్ఘకాలిక జీవిత బీమా రక్షణ గురించి తెలుసుకోండి.",
        video: "policies/whole-life.html"
    }

};

const finderButtons =
    document.querySelectorAll(".finder-btn");

const finderResult =
    document.getElementById("finderResult");

if (finderResult) {

    finderButtons.forEach(button => {

        button.addEventListener("click", function () {

            finderButtons.forEach(btn => {
                btn.classList.remove("selected");
                btn.setAttribute("aria-pressed", "false");
            });

            this.classList.add("selected");
            this.setAttribute("aria-pressed", "true");

            const selectedGoal = this.dataset.goal;

            const plan = finderPlans[selectedGoal];

            if (!plan) return;

            document.getElementById("finderTitle")
                .textContent = plan.title;

            document.getElementById("finderDescription")
                .textContent = plan.description;

            document.getElementById("finderVideo")
                .href = plan.video;

            finderResult.hidden = false;

            // Restart result animation

            finderResult.style.animation = "none";

            void finderResult.offsetWidth;

            finderResult.style.animation = "";

            finderResult.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "instant" : "smooth",
                block: "center"
            });

        });

    });

}
/* INSURANCE GLOSSARY SEARCH */

const glossarySearch =
    document.getElementById("glossarySearch");

const glossaryCards =
    document.querySelectorAll(".glossary-card");

const glossaryEmpty =
    document.getElementById("glossaryEmpty");

if (glossarySearch && glossaryEmpty) {

    glossarySearch.addEventListener("input", function () {

        const searchText =
            this.value.trim().toLowerCase();

        let visibleCards = 0;

        glossaryCards.forEach(card => {

            const cardText =
                card.textContent.toLowerCase();

            const matches =
                cardText.includes(searchText);

            card.hidden = !matches;

            if (matches) {
                visibleCards++;
            }

        });

        glossaryEmpty.hidden = visibleCards !== 0;

    });

}
/* APPOINTMENT BOOKING SYSTEM */

const appointmentForm =
    document.getElementById("appointmentForm");

const appointmentDate =
    document.getElementById("appointmentDate");

/* DISABLE PAST DATES */

if (appointmentDate) {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    appointmentDate.min =
        `${year}-${month}-${day}`;

}

/* WHATSAPP APPOINTMENT REQUEST */

if (appointmentForm) {

    appointmentForm.addEventListener(
        "submit", function(event) {

        event.preventDefault();

        const name = document
            .getElementById("appointmentName").value;

        const phone = document
            .getElementById("appointmentPhone").value;

        const date = document
            .getElementById("appointmentDate").value;

        const time = document
            .getElementById("appointmentTime").value;

        const type = document
            .getElementById("consultationType").value;

        const plan = document
            .getElementById("appointmentPlan").value;

        const message = document
            .getElementById("appointmentMessage").value;

        /* VALIDATE DATE AND TIME */

        const selectedDateTime =
            new Date(`${date}T${time}`);

        if (selectedDateTime <= new Date()) {

            alert("Please select a future date and time.");

            return;

        }

        /* FORMAT DATE */

        const formattedDate =
            selectedDateTime.toLocaleDateString("en-IN");

        const formattedTime =
            selectedDateTime.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            });

        /* WHATSAPP MESSAGE */

        const appointmentMessage =

            "Hello Sir,\n\n" +

            "I would like to request a consultation.\n\n" +

            "APPOINTMENT DETAILS\n" +

            "----------------------------\n" +

            "Name: " + name + "\n" +

            "Mobile: " + phone + "\n" +

            "Preferred Date: " + formattedDate + "\n" +

            "Preferred Time: " + formattedTime + "\n" +

            "Consultation Type: " + type + "\n" +

            "Insurance Category: " + plan + "\n" +

            "Message: " + (message || "None") + "\n\n" +

            "Please confirm your availability.\n\n" +

            "Thank You.";

        const appointmentURL =

            "https://wa.me/918555989558?text=" +

            encodeURIComponent(appointmentMessage);

        window.open(
            appointmentURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}
/* =================================
   HERO BUTTON STAR & HEART EFFECTS
================================= */

(() => {

    const specialButtons = document.querySelectorAll(
        ".hero-buttons a[data-burst]"
    );

    let heroScrollTimer;

    specialButtons.forEach(button => {

        button.addEventListener("click", function(event) {

            const target = document.getElementById(
                this.getAttribute("href").substring(1)
            );

            if (!target) return;

            if (window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) return;

            event.preventDefault();

            clearTimeout(heroScrollTimer);

            // Remove previous particles

            document.querySelectorAll(".hero-particle")
                .forEach(particle => particle.remove());

            // Get button position

            const rect = this.getBoundingClientRect();

            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;

            const burstType = this.dataset.burst;

            // Select animation symbols

            const symbols = burstType === "stars"

                ? ["⭐", "✨", "🌟", "💫", "✦"]

                : ["❤️", "💖", "💕", "💛", "✨"];

            // Mobile and desktop particle count

            const particleCount =
                window.innerWidth <= 600 ? 18 : 30;

            for (let i = 0; i < particleCount; i++) {

                const particle =
                    document.createElement("span");

                particle.className =
                    "hero-particle " +
                    (burstType === "stars"
                        ? "star-particle"
                        : "heart-particle");

                particle.setAttribute("aria-hidden", "true");

                particle.textContent =
                    symbols[Math.floor(
                        Math.random() * symbols.length
                    )];

                particle.style.left = x + "px";
                particle.style.top = y + "px";

                // Random movement

                const angle =
                    Math.random() * Math.PI * 2;

                const distance =
                    60 + Math.random() * 120;

                const moveX =
                    Math.cos(angle) * distance;

                const moveY =
                    Math.sin(angle) * distance - 70;

                particle.style.setProperty(
                    "--particle-x",
                    moveX + "px"
                );

                particle.style.setProperty(
                    "--particle-y",
                    moveY + "px"
                );

                particle.style.setProperty(
                    "--particle-rotation",
                    (Math.random() * 360 - 180) + "deg"
                );

                particle.style.fontSize =
                    (15 + Math.random() * 20) + "px";

                document.body.appendChild(particle);

                // Remove particles automatically

                setTimeout(() => {
                    particle.remove();
                }, 1250);

            }

            // Navigate after showing animation

            heroScrollTimer = setTimeout(() => {

                history.pushState(null, "", "#" + target.id);

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 650);

        });

    });

})();
/* =================================
   FINANCIAL PROTECTION CALCULATOR
================================= */

(() => {

    const form = document.getElementById("protectionForm");

    const result = document.getElementById("protectionResult");

    if (!form || !result) return;

    let animationFrame;

    /* INDIAN CURRENCY FORMAT */

    const formatMoney = amount => {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount);

    };

    /* READ INPUT VALUES */

    const getValue = id => {

        const value = Number(
            document.getElementById(id).value
        );

        return Number.isFinite(value)
            ? Math.max(0, value)
            : 0;

    };

    /* CALCULATE FINANCIAL PROTECTION */

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const expenses = getValue("monthlyExpenses");

        const years = getValue("protectionYears");

        const loans = getValue("outstandingLoans");

        const future = getValue("futureExpenses");

        const savings = getValue("existingSavings");

        const coverage = getValue("existingCoverage");

        /* CALCULATION */

        const familyExpenses = expenses * 12 * years;

        const totalRequirement =
            familyExpenses + loans + future;

        const availableProtection =
            savings + coverage;

        const protectionGap = Math.max(
            0,
            totalRequirement - availableProtection
        );

        /* DISPLAY BREAKDOWN */

        document.getElementById("resultExpenses")
            .textContent = formatMoney(familyExpenses);

        document.getElementById("resultLoans")
            .textContent = formatMoney(loans);

        document.getElementById("resultFuture")
            .textContent = formatMoney(future);

        document.getElementById("resultSavings")
            .textContent = "− " + formatMoney(savings);

        document.getElementById("resultCoverage")
            .textContent = "− " + formatMoney(coverage);

        result.hidden = false;

        /* RESTART RESULT ANIMATION */

        result.style.animation = "none";

        void result.offsetWidth;

        result.style.animation = "";

        /* ANIMATED AMOUNT COUNTER */

        const amountDisplay =
            document.getElementById("protectionAmount");

        cancelAnimationFrame(animationFrame);

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion || protectionGap === 0) {

            amountDisplay.textContent =
                formatMoney(protectionGap);

        } else {

            const duration = 1200;

            const startTime = performance.now();

            function animateAmount(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased =
                    1 - Math.pow(1 - progress, 3);

                const currentAmount =
                    Math.round(protectionGap * eased);

                amountDisplay.textContent =
                    formatMoney(currentAmount);

                if (progress < 1) {

                    animationFrame =
                        requestAnimationFrame(animateAmount);

                }
            }

            animationFrame =
                requestAnimationFrame(animateAmount);

        }

        /* SCROLL TO RESULT */

        result.scrollIntoView({

            behavior: reducedMotion ? "instant" : "smooth",

            block: "start"

        });

    });

    /* RESET CALCULATOR */

    form.addEventListener("reset", function() {

        cancelAnimationFrame(animationFrame);

        result.hidden = true;

        document.getElementById("protectionAmount")
            .textContent = "₹0";

    });

})();
/* =================================
   TELUGU ENGLISH LANGUAGE SWITCH
================================= */

(() => {

    const languageButtons =
        document.querySelectorAll(".language-btn");

    if (!languageButtons.length) return;

    /* NAVIGATION TRANSLATIONS */

    const navTranslations = {

        "#home": ["Home", "హోమ్"],

        "#about": ["About", "నా గురించి"],

        "#plans": ["Plans", "బీమా పథకాలు"],

        "#why-me": ["Services", "సేవలు"],

        "#faq": ["Doubts", "సందేహాలు"],

        "#contact": ["Contact", "సంప్రదించండి"]

    };

    /* SECTION HEADING TRANSLATIONS */

    const headingTranslations = {

        "#video h2": [
            "Let's Understand Life Insurance",
            "జీవిత బీమా గురించి తెలుసుకుందాం"
        ],

        "#about h2": [
            "Building Financial Security Through the Right Guidance",
            "సరైన మార్గదర్శకత్వంతో ఆర్థిక భద్రత"
        ],

        "#plans h2": [
            "Protect What Matters Most",
            "మీ కుటుంబ భవిష్యత్తుకు రక్షణ"
        ],

        "#why-me h2": [
            "Why Choose Me?",
            "నన్ను ఎందుకు ఎంచుకోవాలి?"
        ],

        "#faq h2": [
            "Frequently Asked Questions",
            "తరచుగా అడిగే ప్రశ్నలు"
        ],

        "#contact h2": [
            "Let's Plan Your Future Together",
            "మీ భవిష్యత్తును కలిసి ప్లాన్ చేద్దాం"
        ],

        "#comparison h2": [
            "Which Insurance Plan Meets Your Needs?",
            "మీ అవసరాలకు ఏ బీమా పథకం సరిపోతుంది?"
        ],

        "#finder h2": [
            "Explore Insurance Based on Your Needs",
            "మీ అవసరాలకు సంబంధించిన బీమా పథకాలు"
        ],

        "#documents h2": [
            "Official LIC Policy Documents",
            "అధికారిక LIC పాలసీ పత్రాలు"
        ],

        "#self-service h2": [
            "LIC Customer Self-Service",
            "LIC వినియోగదారుల సేవలు"
        ],

        "#glossary h2": [
            "Insurance Glossary",
            "బీమా పదాల అర్థాలు"
        ],

        "#appointment h2": [
            "Schedule a Consultation",
            "అపాయింట్‌మెంట్ బుక్ చేయండి"
        ],

        "#calculator h2": [
            "Financial Protection Calculator",
            "కుటుంబ ఆర్థిక రక్షణ కాలిక్యులేటర్"
        ]

    };

    /* HERO BUTTON TRANSLATIONS */

    const heroTranslations = {

        ".hero-buttons .btn-primary": [
            "▶ Watch Introduction",
            "▶ పరిచయ వీడియో చూడండి"
        ],

        ".hero-buttons .btn-secondary": [
            "Know About Me",
            "నా గురించి తెలుసుకోండి"
        ],

        ".hero-booking-link": [
            "📅 Book Appointment",
            "📅 అపాయింట్‌మెంట్ బుక్ చేయండి"
        ]

    };

    /* PRESERVE EXISTING HTML ELEMENTS */

    function changeMainText(element, text) {

        if (!element) return;

        const textNode = Array.from(element.childNodes)
            .find(node =>
                node.nodeType === Node.TEXT_NODE &&
                node.textContent.trim() !== ""
            );

        if (textNode) {

            textNode.textContent = text + " ";

        } else {

            element.prepend(
                document.createTextNode(text + " ")
            );

        }
    }

    /* LANGUAGE CHANGE FUNCTION */

    function changeLanguage(language) {

        const index = language === "te" ? 1 : 0;

        const secondaryIndex = index === 0 ? 1 : 0;

        document.documentElement.lang = language;

        /* UPDATE NAVIGATION */

        document.querySelectorAll("#siteNav .nav-btn")
            .forEach(link => {

                const words =
                    navTranslations[link.getAttribute("href")];

                if (!words) return;

                changeMainText(link, words[index]);

                const subtitle = link.querySelector("span");

                if (subtitle) {

                    subtitle.textContent =
                        words[secondaryIndex];

                }

            });

        /* UPDATE SECTION HEADINGS */

        Object.entries(headingTranslations)
            .forEach(([selector, words]) => {

                const element =
                    document.querySelector(selector);

                if (element) {

                    element.textContent = words[index];

                    // Phase 2 translation skips headings handled here
                    element.dataset.i18nManaged = "";

                }

            });

        /* UPDATE HERO BUTTONS */

        Object.entries(heroTranslations)
            .forEach(([selector, words]) => {

                const element =
                    document.querySelector(selector);

                if (!element) return;

                changeMainText(element, words[index]);

                const subtitle = element.querySelector("span");

                if (subtitle) {

                    subtitle.textContent =
                        words[secondaryIndex];

                }

            });

        /* UPDATE WATCH VIDEO BUTTONS */

        document.querySelectorAll(
            ".plan-card a, .comparison-card a, #finderVideo"
        ).forEach(link => {

            link.textContent = language === "te"
                ? "▶ వీడియో చూడండి"
                : "▶ Watch Video";

        });

        /* ACTIVE LANGUAGE BUTTON */

        languageButtons.forEach(button => {

            const selected =
                button.dataset.lang === language;

            button.classList.toggle("active", selected);

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });

        /* SAVE LANGUAGE PREFERENCE */

        try {

            localStorage.setItem(
                "preferredLanguage",
                language
            );

        } catch (error) {

            // Language switching still works.

        }

    }

    /* BUTTON CLICK */

    languageButtons.forEach(button => {

        button.addEventListener("click", function() {

            changeLanguage(this.dataset.lang);

        });

    });

    /* RESTORE SAVED LANGUAGE */

    let savedLanguage = "en";

    try {

        savedLanguage =
            localStorage.getItem("preferredLanguage") || "en";

    } catch (error) {

        savedLanguage = "en";

    }

    changeLanguage(
        savedLanguage === "te" ? "te" : "en"
    );

})();
/* =========================================
   WEBSITE TELUGU TRANSLATION - PHASE 2
========================================= */

(() => {

    const translations = {

        /* HEADER, HERO, SEARCH & VIDEO */

        "YOUR PERSONAL INSURANCE ADVISOR":
            "మీ వ్యక్తిగత బీమా సలహాదారు",

        "Protecting Families.":
            "కుటుంబాలకు రక్షణ.",

        "Securing Futures.":
            "భవిష్యత్తుకు భద్రత.",

        "Understand life insurance, explore your options and make informed decisions for your family's future.":
            "జీవిత బీమా గురించి తెలుసుకోండి, మీకు ఉన్న అవకాశాలను పరిశీలించండి మరియు మీ కుటుంబ భవిష్యత్తు కోసం సరైన నిర్ణయం తీసుకోండి.",

        "What Are You Looking For?":
            "మీకు ఏ సమాచారం కావాలి?",

        "Popular Searches:":
            "ఎక్కువగా వెతికినవి:",

        "Premium": "ప్రీమియం",
        "Pension": "పెన్షన్",
        "Calculator": "కాలిక్యులేటర్",

        "Your family's financial protection starts with the right knowledge and informed decisions.":
            "మీ కుటుంబ ఆర్థిక రక్షణ సరైన అవగాహన మరియు సరైన నిర్ణయాలతోనే మొదలవుతుంది.",

        "Meet Your Insurance Advisor":
            "మీ బీమా సలహాదారుని కలవండి",

        "Knowledge. Trust. Protection.":
            "అవగాహన. నమ్మకం. రక్షణ.",


        /* SECTION LABELS */

        "GET TO KNOW ME": "నన్ను తెలుసుకోండి",
        "ABOUT ME": "నా గురించి",
        "INSURANCE SOLUTIONS": "బీమా పరిష్కారాలు",
        "COMPARE & UNDERSTAND": "పోల్చి తెలుసుకోండి",
        "FIND YOUR INSURANCE OPTIONS": "మీకు సరిపోయే బీమా అవకాశాలు",
        "INSURANCE CATEGORY TO EXPLORE": "మీరు తెలుసుకోవాల్సిన బీమా రకం",
        "PLAN YOUR FAMILY'S FUTURE": "మీ కుటుంబ భవిష్యత్తుకు ప్రణాళిక",
        "VERIFIED INFORMATION": "ధృవీకరించిన సమాచారం",
        "SERVICES AT YOUR FINGERTIPS": "సులభంగా అందుబాటులో ఉన్న సేవలు",
        "LEARN INSURANCE EASILY": "బీమాను సులభంగా తెలుసుకోండి",
        "YOUR TRUST, MY RESPONSIBILITY": "మీ నమ్మకం, నా బాధ్యత",
        "HAVE QUESTIONS?": "సందేహాలు ఉన్నాయా?",
        "LET'S PLAN TOGETHER": "కలిసి ప్రణాళిక చేద్దాం",
        "LET'S CONNECT": "మాట్లాడుకుందాం",


        /* INSURANCE PLANS */

        "Term Insurance":
            "టర్మ్ ఇన్సూరెన్స్",

        "Endowment Plans":
            "ఎండోమెంట్ బీమా పథకాలు",

        "Child Plans":
            "పిల్లల బీమా పథకాలు",

        "Money Back Plans":
            "మనీ బ్యాక్ పథకాలు",

        "Pension Plans":
            "పెన్షన్ పథకాలు",

        "Whole Life Plans":
            "జీవితకాల బీమా పథకాలు",

        "Whole Life Insurance":
            "జీవితకాల బీమా",

        "Financial protection for your family during the policy term.":
            "పాలసీ కాలంలో మీ కుటుంబానికి ఆర్థిక రక్షణ.",

        "Life insurance protection combined with long-term savings.":
            "జీవిత బీమా రక్షణతో పాటు దీర్ఘకాలిక పొదుపు.",

        "Plan for your child's education and future financial needs.":
            "మీ పిల్లల చదువు మరియు భవిష్యత్తు అవసరాల కోసం ఆర్థిక ప్రణాళిక.",

        "Periodic payouts according to the policy terms.":
            "పాలసీ నిబంధనల ప్రకారం నిర్ణీత సమయాల్లో నగదు ప్రయోజనాలు.",

        "Prepare financially for your retirement years.":
            "పదవీ విరమణ తర్వాత ఆర్థిక అవసరాల కోసం సిద్ధం అవ్వండి.",

        "Long-term life insurance protection as defined by the policy.":
            "పాలసీ నిబంధనల ప్రకారం దీర్ఘకాలిక జీవిత బీమా రక్షణ.",


        /* ABOUT ME */

        "Insurance Advisor":
            "బీమా సలహాదారు",

        "Hello! I'm Siddapu Trilokesh. My goal is to help individuals and families understand life insurance and make informed financial protection decisions.":
            "నమస్కారం! నేను సిద్ధపు త్రిలోకేష్. వ్యక్తులు మరియు కుటుంబాలు జీవిత బీమాను సరిగ్గా అర్థం చేసుకుని, ఆర్థిక రక్షణ విషయంలో సరైన నిర్ణయాలు తీసుకునేలా సహాయం చేయడమే నా లక్ష్యం.",

        "I believe that choosing an insurance policy should be based on proper understanding, transparency and individual financial needs.":
            "బీమా పాలసీ ఎంపిక సరైన అవగాహన, పారదర్శకత మరియు ప్రతి ఒక్కరి ఆర్థిక అవసరాల ఆధారంగా జరగాలని నేను నమ్ముతాను.",

        // Also used by the "Why Choose Me" card heading
        "Clear Policy Explanation":
            "పాలసీ గురించి స్పష్టమైన వివరణ",

        // About-me points start with a tick mark
        "✓ Clear Policy Explanation":
            "✓ పాలసీ గురించి స్పష్టమైన వివరణ",

        "✓ Customer-Focused Guidance":
            "✓ వినియోగదారుల అవసరాలకు అనుగుణంగా మార్గదర్శకత్వం",

        "✓ Premium and Policy Support":
            "✓ ప్రీమియం మరియు పాలసీ సేవలు",

        "✓ Long-Term Service Commitment":
            "✓ దీర్ఘకాలిక సేవలు",

        "Get in Touch":
            "నన్ను సంప్రదించండి",


        /* WHY CHOOSE ME */

        "Trust & Transparency":
            "నమ్మకం మరియు పారదర్శకత",

        "Personalized Guidance":
            "మీ అవసరాలకు అనుగుణంగా మార్గదర్శకత్వం",

        "Premium Reminders":
            "ప్రీమియం చెల్లింపు గుర్తింపులు",

        "Claim Guidance":
            "క్లెయిమ్ ప్రక్రియలో సహాయం",

        "Long-Term Support":
            "దీర్ఘకాలిక సహాయం",

        "Honest communication and transparent insurance guidance.":
            "నిజాయితీతో కూడిన సమాచారం మరియు పారదర్శకమైన బీమా మార్గదర్శకత్వం.",

        "Insurance guidance based on your family's financial needs and goals.":
            "మీ కుటుంబ ఆర్థిక అవసరాలు మరియు లక్ష్యాలకు అనుగుణంగా బీమా సమాచారం.",

        "Understand policy benefits, conditions and exclusions before purchasing.":
            "పాలసీ తీసుకునే ముందు ప్రయోజనాలు, నిబంధనలు మరియు మినహాయింపులను తెలుసుకోండి.",

        "Assistance with premium due dates and policy maintenance.":
            "ప్రీమియం చెల్లింపు తేదీలు మరియు పాలసీ నిర్వహణలో సహాయం.",

        "Guidance with the documentation and insurance claim process.":
            "అవసరమైన పత్రాలు మరియు బీమా క్లెయిమ్ ప్రక్రియలో మార్గదర్శకత్వం.",

        "Continued service and assistance beyond policy purchase.":
            "పాలసీ తీసుకున్న తర్వాత కూడా సేవలు మరియు సహాయం.",

        "Connect With Me":
            "నన్ను సంప్రదించండి",

        "Contact Us":
            "సంప్రదించండి",

        "Your Family. Your Future. My Commitment.":
            "మీ కుటుంబం. మీ భవిష్యత్తు. నా నిబద్ధత.",


        /* INSURANCE COMPARISON */

        "Family Protection":
            "కుటుంబ ఆర్థిక రక్షణ",

        "Protection & Savings":
            "బీమా రక్షణ మరియు పొదుపు",

        "Children's Future":
            "పిల్లల భవిష్యత్తు",

        "Periodic Payments":
            "నిర్ణీత సమయాల్లో నగదు ప్రయోజనాలు",

        "Retirement Income":
            "పదవీ విరమణ తర్వాత ఆదాయం",

        "Long-Term Protection":
            "దీర్ఘకాలిక బీమా రక్షణ",


        /* FAQ QUESTIONS */

        "What is Life Insurance?":
            "జీవిత బీమా అంటే ఏమిటి?",

        "Why do I need Life Insurance?":
            "జీవిత బీమా ఎందుకు అవసరం?",

        "How much premium should I pay?":
            "నేను ఎంత ప్రీమియం చెల్లించాలి?",

        "Can I choose my nominee?":
            "నేను నా నామినీని ఎంచుకోవచ్చా?",

        "What happens if I miss a premium payment?":
            "ప్రీమియం చెల్లించకపోతే ఏమవుతుంది?",

        "How can I contact my advisor?":
            "నా బీమా సలహాదారుని ఎలా సంప్రదించాలి?",

        "Still Have Questions?":
            "ఇంకా సందేహాలు ఉన్నాయా?",

        "I'm here to help you understand your options.":
            "మీకు ఉన్న అవకాశాలను అర్థం చేసుకోవడంలో సహాయం చేయడానికి నేను సిద్ధంగా ఉన్నాను.",

        "Contact Me":
            "నన్ను సంప్రదించండి",


        /* OFFICIAL DOCUMENTS */

        "📄 View Official Plans ↗":
            "📄 అధికారిక బీమా పథకాలు చూడండి ↗",

        "📄 Explore Child Plans ↗":
            "📄 పిల్లల బీమా పథకాలు చూడండి ↗",

        "🔒 Official Information":
            "🔒 అధికారిక సమాచారం",


        /* CUSTOMER SELF SERVICE */

        "Pay Premium":
            "ప్రీమియం చెల్లించండి",

        "Policy Status":
            "పాలసీ స్థితి",

        "Premium Receipt":
            "ప్రీమియం రసీదు",

        "Claim Information":
            "క్లెయిమ్ సమాచారం",

        "Download Forms":
            "ఫారాలు డౌన్‌లోడ్ చేయండి",

        "Customer Support":
            "వినియోగదారుల సహాయం",

        "Payment Options ↗":
            "ప్రీమియం చెల్లింపు విధానాలు ↗",

        "Check Status Guide ↗":
            "పాలసీ స్థితి తెలుసుకోండి ↗",

        "Receipt Help ↗":
            "రసీదు పొందే విధానం ↗",

        "Claim Details ↗":
            "క్లెయిమ్ వివరాలు ↗",

        "View Forms ↗":
            "ఫారాలు చూడండి ↗",

        "LIC Support ↗":
            "LIC సహాయం ↗",

        "Need Personal Assistance?":
            "వ్యక్తిగతంగా సహాయం కావాలా?",

        "🔒 Your Security Matters":
            "🔒 మీ భద్రత ముఖ్యం",


        /* CONTACT SECTION */

        "Contact Information":
            "సంప్రదింపు వివరాలు",

        "Phone Number":
            "ఫోన్ నంబర్",

        "Email Address":
            "ఈమెయిల్ చిరునామా",

        "Service Location":
            "సేవలు అందించే ప్రాంతం",

        "Languages":
            "భాషలు",

        "WhatsApp":
            "వాట్సాప్",

        "Telugu & English":
            "తెలుగు & ఇంగ్లీష్",

        "Save Contact":
            "కాంటాక్ట్ సేవ్ చేయండి",

        "Share Website":
            "వెబ్‌సైట్ షేర్ చేయండి",

        "Request a Consultation":
            "సంప్రదింపుల కోసం అభ్యర్థించండి",

        "Full Name":
            "మీ పూర్తి పేరు",

        "Mobile Number":
            "మొబైల్ నంబర్",

        "Insurance Type":
            "బీమా రకం",

        "Your Message":
            "మీ సందేశం",

        "Select Insurance Type":
            "బీమా రకాన్ని ఎంచుకోండి",

        "General Enquiry":
            "సాధారణ సమాచారం",

        "Send Enquiry via WhatsApp":
            "వాట్సాప్ ద్వారా సందేశం పంపండి",

        "📞 Call Me":
            "📞 కాల్ చేయండి",

        "💬 WhatsApp Me":
            "💬 వాట్సాప్ చేయండి",

        "💬 Chat With Me":
            "💬 నాతో మాట్లాడండి",

        "✉️ Send an Email":
            "✉️ ఈమెయిల్ పంపండి",


        /* APPOINTMENT FORM */

        "Full Name / మీ పేరు":
            "మీ పూర్తి పేరు",

        "Mobile Number / ఫోన్ నంబర్":
            "మీ మొబైల్ నంబర్",

        "Preferred Date / తేదీ":
            "మీకు అనుకూలమైన తేదీ",

        "Preferred Time / సమయం":
            "మీకు అనుకూలమైన సమయం",

        "Consultation Type":
            "సంప్రదింపు విధానం",

        "Insurance Category":
            "బీమా పథకం రకం",

        "Additional Message / మీ సందేశం":
            "అదనపు సమాచారం",

        "Select Type":
            "సంప్రదింపు విధానం ఎంచుకోండి",

        "Select Category":
            "బీమా రకాన్ని ఎంచుకోండి",

        "Phone Call":
            "ఫోన్ కాల్",

        "WhatsApp Video Call":
            "వాట్సాప్ వీడియో కాల్",

        "Personal Meeting":
            "నేరుగా కలవడం",

        "Existing Policy Assistance":
            "ప్రస్తుత పాలసీకి సంబంధించిన సహాయం",

        "General Consultation":
            "సాధారణ సంప్రదింపులు",

        "📅 Request Appointment via WhatsApp":
            "📅 వాట్సాప్ ద్వారా అపాయింట్‌మెంట్ కోరండి",


        /* FINANCIAL CALCULATOR */

        "Monthly Family Expenses (₹)":
            "నెలవారీ కుటుంబ ఖర్చులు (₹)",

        "Financial Support Period":
            "ఆర్థిక రక్షణ అవసరమైన కాలం",

        "Outstanding Loans (₹)":
            "ఇంకా చెల్లించాల్సిన అప్పులు (₹)",

        "Future Financial Goals (₹)":
            "భవిష్యత్తు ఆర్థిక అవసరాలు (₹)",

        "Available Savings (₹)":
            "అందుబాటులో ఉన్న పొదుపు (₹)",

        "Existing Life Insurance (₹)":
            "ప్రస్తుతం ఉన్న జీవిత బీమా (₹)",

        "Select Years":
            "సంవత్సరాలు ఎంచుకోండి",

        "5 Years": "5 సంవత్సరాలు",
        "10 Years": "10 సంవత్సరాలు",
        "15 Years": "15 సంవత్సరాలు",
        "20 Years": "20 సంవత్సరాలు",
        "25 Years": "25 సంవత్సరాలు",
        "30 Years": "30 సంవత్సరాలు",

        "🧮 Calculate Protection":
            "🧮 ఆర్థిక రక్షణను లెక్కించండి",

        "↻ Reset":
            "↻ మళ్ళీ ప్రారంభించండి",

        "Estimated Additional Financial Protection":
            "అదనంగా అవసరమయ్యే ఆర్థిక రక్షణ అంచనా",

        "Family Expenses":
            "కుటుంబ ఖర్చులు",

        "Outstanding Loans":
            "చెల్లించాల్సిన అప్పులు",

        "Future Financial Goals":
            "భవిష్యత్తు ఆర్థిక అవసరాలు",

        "Available Savings":
            "అందుబాటులో ఉన్న పొదుపు",

        "Existing Life Insurance":
            "ప్రస్తుత జీవిత బీమా",

        "Need Personal Guidance?":
            "వ్యక్తిగత మార్గదర్శకత్వం కావాలా?",

        "📅 Book Appointment":
            "📅 అపాయింట్‌మెంట్ కోరండి",


        /* GLOSSARY */

        "Search Insurance Terms":
            "బీమా పదాల కోసం వెతకండి",

        "No Results Found":
            "మీరు వెతికిన పదం కనుగొనబడలేదు",

        "View Official LIC Glossary ↗":
            "అధికారిక LIC పదకోశం చూడండి ↗",


        /* FOOTER */

        "Knowledge • Trust • Protection":
            "అవగాహన • నమ్మకం • రక్షణ",

        // Footer quick links (section headings are skipped automatically)
        "Home": "హోమ్",
        "About Me": "నా గురించి",
        "Insurance Plans": "బీమా పథకాలు",
        "Why Choose Me": "నన్ను ఎందుకు ఎంచుకోవాలి",
        "FAQ": "తరచుగా అడిగే ప్రశ్నలు",
        "Contact": "సంప్రదించండి",
        "Official Policy Documents": "అధికారిక పాలసీ పత్రాలు",
        "Customer Self-Service": "వినియోగదారుల సేవలు",
        "Insurance Glossary": "బీమా పదాల అర్థాలు",
        "Book Appointment": "అపాయింట్‌మెంట్ బుక్ చేయండి",
        "Financial Protection Calculator": "ఆర్థిక రక్షణ కాలిక్యులేటర్",
        "LIC Official Website": "LIC అధికారిక వెబ్‌సైట్",
        "IRDAI Official Website": "IRDAI అధికారిక వెబ్‌సైట్",

        "Quick Links":
            "ముఖ్యమైన లింకులు",

        "Useful Links":
            "ఉపయోగకరమైన లింకులు",

        "Privacy Policy":
            "గోప్యతా విధానం",

        "Legal Disclaimer":
            "చట్టపరమైన ప్రకటన",

        "↑ Back to Top":
            "↑ పైకి వెళ్ళండి"

    };


    /* PLACEHOLDER TRANSLATIONS */

    const placeholderTranslations = {

        "Enter your full name":
            "మీ పూర్తి పేరు నమోదు చేయండి",

        "Enter your name":
            "మీ పేరు నమోదు చేయండి",

        "Enter mobile number":
            "మీ మొబైల్ నంబర్ నమోదు చేయండి",

        "Enter your message":
            "మీ సందేశాన్ని నమోదు చేయండి",

        "Enter your doubts or requirements":
            "మీ సందేహాలను నమోదు చేయండి",

        "🔍 Search in Telugu or English":
            "🔍 తెలుగు లేదా ఇంగ్లీషులో వెతకండి",

        "Search in Telugu or English...":
            "తెలుగు లేదా ఇంగ్లీషులో వెతకండి..."

    };


    /* TRANSLATION STORAGE */

    const textEntries = [];
    const placeholderEntries = [];

    const sections = document.querySelectorAll(

        ".navbar .nav-button, " +
        "#home .small-heading, #home h1, #home .description, " +
        "#website-search, #video, " +
        "#about, #plans, #comparison, #finder, " +
        "#why-me, #faq, #documents, #self-service, " +
        "#contact, #appointment, #calculator, " +
        "#glossary, #footer"

    );


    /* PRESERVE FORM OPTION VALUES */

    document.querySelectorAll("select option")
        .forEach(option => {

            if (!option.hasAttribute("value")) {

                option.value = option.value;

            }

        });


    /* FIND TRANSLATABLE TEXT */

    sections.forEach(section => {

        const walker = document.createTreeWalker(
            section,
            NodeFilter.SHOW_TEXT
        );

        let node;

        while ((node = walker.nextNode())) {

            // Section headings are translated by the first language switcher
            if (node.parentElement.closest("[data-i18n-managed]")) {
                continue;
            }

            const english = node.textContent
                .replace(/\s+/g, " ")
                .trim();

            if (
                Object.prototype.hasOwnProperty.call(
                    translations,
                    english
                )
            ) {

                textEntries.push({

                    node: node,
                    original: node.textContent,
                    telugu: translations[english]

                });

            }

        }

    });


    /* FIND PLACEHOLDERS */

    document.querySelectorAll("[placeholder]")
        .forEach(element => {

            const original = element.placeholder;

            if (placeholderTranslations[original]) {

                placeholderEntries.push({

                    element: element,
                    original: original,
                    telugu:
                        placeholderTranslations[original]

                });

            }

        });


    /* APPLY TRANSLATIONS */

    function applyFullTranslation(language) {

        const isTelugu = language === "te";

        textEntries.forEach(entry => {

            entry.node.textContent = isTelugu

                ? entry.telugu

                : entry.original;

        });

        placeholderEntries.forEach(entry => {

            entry.element.placeholder = isTelugu

                ? entry.telugu

                : entry.original;

        });

    }


    /* LANGUAGE BUTTON EVENTS */

    document.querySelectorAll(".language-btn")
        .forEach(button => {

            button.addEventListener("click", function () {

                applyFullTranslation(this.dataset.lang);

            });

        });


    /* RESTORE SELECTED LANGUAGE */

    applyFullTranslation(
        document.documentElement.lang === "te"
            ? "te"
            : "en"
    );

})();
/* =================================
   SHARE WEBSITE VIA WHATSAPP
================================= */

(() => {

    const shareButton =
        document.getElementById("shareWebsiteBtn");

    const shareStatus =
        document.getElementById("websiteShareStatus");

    if (!shareButton || !shareStatus) return;

    shareButton.addEventListener("click", function () {

        const hostname = window.location.hostname;

        /* CHECK LOCAL DEVELOPMENT */

        const isLocal =
            window.location.protocol === "file:" ||
            hostname === "localhost" ||
            hostname === "127.0.0.1" ||
            hostname === "[::1]" ||
            hostname.startsWith("192.168.") ||
            hostname.startsWith("10.");

        if (isLocal) {

            shareStatus.textContent =
                "Website hosting పూర్తయిన తర్వాత " +
                "Share Website feature ఉపయోగించవచ్చు.";

            return;
        }

        /* GET WEBSITE LINK */

        const websiteURL = new URL(window.location.href);

        websiteURL.hash = "";
        websiteURL.search = "";

        /* WHATSAPP SHARE MESSAGE */

        const message =
            "👋 Hello!\n\n" +

            "Explore life insurance information, " +
            "financial protection tools and contact details.\n\n" +

            "జీవిత బీమా మరియు కుటుంబ ఆర్థిక రక్షణ " +
            "గురించి తెలుసుకోండి.\n\n" +

            "👤 Siddapu Trilokesh\n\n" +

            "🌐 Visit Website:\n" +

            websiteURL.href;

        /* OPEN WHATSAPP SHARE */

        const whatsappURL =
            "https://wa.me/?text=" +
            encodeURIComponent(message);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        shareStatus.textContent = "";

    });

})();
/* =================================
   PWA INSTALLATION FUNCTIONALITY
================================= */

(() => {

    let deferredInstallPrompt = null;

    const installButton =
        document.getElementById("pwaInstallBtn");

    const installStatus =
        document.getElementById("pwaInstallStatus");

    const installArea =
        document.querySelector(".pwa-install-area");

    if (!installButton || !installStatus || !installArea) {
        return;
    }

    /* CHECK IF ALREADY RUNNING AS AN APP */

    const isStandalone =

        window.matchMedia(
            "(display-mode: standalone)"
        ).matches ||

        window.navigator.standalone === true;

    if (isStandalone) {

        installArea.hidden = true;

        return;

    }

    /* SAVE BROWSER INSTALL PROMPT */

    window.addEventListener(
        "beforeinstallprompt",
        function(event) {

            event.preventDefault();

            deferredInstallPrompt = event;

        }
    );

    /* INSTALL BUTTON CLICK */

    installButton.addEventListener(
        "click",
        async function() {

            if (deferredInstallPrompt) {

                try {

                    await deferredInstallPrompt.prompt();

                    const choice =
                        await deferredInstallPrompt.userChoice;

                    if (choice.outcome === "accepted") {

                        installStatus.textContent =
                            "Installation accepted.";

                    } else {

                        installStatus.textContent =
                            "You can install the app later.";

                    }

                } catch (error) {

                    installStatus.textContent =
                        "Please use your browser's install menu.";

                } finally {

                    deferredInstallPrompt = null;

                }

            } else {

                /* MANUAL INSTALLATION INSTRUCTIONS */

                const isIOS =
                    /iPhone|iPad|iPod/i.test(
                        navigator.userAgent
                    ) ||
                    (
                        navigator.platform === "MacIntel" &&
                        navigator.maxTouchPoints > 1
                    );

                if (isIOS) {

                    installStatus.textContent =
                        "Safari → Share → Add to Home Screen";

                } else {

                    installStatus.textContent =
                        "Browser Menu (⋮) → Install App " +
                        "or Add to Home Screen, if available.";

                }

            }

        }
    );

    /* INSTALLATION COMPLETED */

    window.addEventListener(
        "appinstalled",
        function() {

            deferredInstallPrompt = null;

            installArea.hidden = true;

        }
    );

})();
/* =========================================
   TELUGU & ENGLISH VOICE ASSISTANCE
========================================= */

(() => {

    const teluguBtn =
        document.getElementById("teluguVoiceBtn");

    const englishBtn =
        document.getElementById("englishVoiceBtn");

    const stopBtn =
        document.getElementById("stopVoiceBtn");

    const status =
        document.getElementById("voiceStatus");

    if (!teluguBtn || !englishBtn || !stopBtn || !status) {
        return;
    }

    /* BROWSER SUPPORT */

    if (!("speechSynthesis" in window) ||
        !("SpeechSynthesisUtterance" in window)) {

        teluguBtn.disabled = true;
        englishBtn.disabled = true;

        status.textContent =
            "Voice assistance is not supported in this browser.";

        return;
    }

    const speech = window.speechSynthesis;

    let availableVoices = speech.getVoices();

    let currentUtterance = null;

    speech.addEventListener("voiceschanged", () => {

        availableVoices = speech.getVoices();

    });

    /* TELUGU VOICE CONTENT */

    const teluguText = `

        నమస్కారం.

        సిద్ధపు త్రిలోకేష్ వెబ్‌సైట్‌కు స్వాగతం.

        మీ కుటుంబ భవిష్యత్తు మరియు ఆర్థిక భద్రత కోసం
        జీవిత బీమా గురించి తెలుసుకోండి.

        ఈ వెబ్‌సైట్‌లో వివిధ బీమా పథకాల గురించి
        సమాచారం పొందవచ్చు.

        మీ కుటుంబానికి ఎంత ఆర్థిక రక్షణ అవసరమో
        కాలిక్యులేటర్ ద్వారా అంచనా వేసుకోవచ్చు.

        మీకు ఏవైనా సందేహాలు ఉంటే ఫోన్ లేదా
        వాట్సాప్ ద్వారా నన్ను సంప్రదించవచ్చు.

        ఈ సమాచారం మీ అవగాహన కోసం మాత్రమే.

        పాలసీ తీసుకునే ముందు అధికారిక పాలసీ
        నిబంధనలను పూర్తిగా తెలుసుకోండి.

        ధన్యవాదాలు.

    `;

    /* ENGLISH VOICE CONTENT */

    const englishText = `

        Hello and welcome to
        Siddapu Trilokesh's website.

        Explore life insurance information
        and learn about financial protection
        for your family's future.

        You can explore different insurance categories,
        use the financial protection calculator,
        and request a consultation.

        If you have any questions,
        you can contact me through phone or WhatsApp.

        This website provides educational information.

        Please review the official policy terms
        before purchasing any insurance policy.

        Thank you.

    `;

    /* RESET BUTTON DESIGN */

    function resetVoice() {

        teluguBtn.classList.remove("voice-playing");

        englishBtn.classList.remove("voice-playing");

        stopBtn.hidden = true;

    }

    /* STOP CURRENT VOICE */

    function stopVoice() {

        currentUtterance = null;

        speech.cancel();

        resetVoice();

        status.textContent = "";

    }

    /* PLAY VOICE */

    function playVoice(language, button) {

        stopVoice();

        availableVoices = speech.getVoices();

        const voice = availableVoices.find(item =>

            item.lang.toLowerCase() === language.toLowerCase()

        ) || availableVoices.find(item =>

            item.lang.toLowerCase().startsWith(
                language.split("-")[0].toLowerCase()
            )

        );

        /* TELUGU VOICE AVAILABILITY */

        if (language === "te-IN" && !voice) {

            status.textContent =
                "ఈ పరికరంలో తెలుగు వాయిస్ అందుబాటులో లేదు. " +
                "దయచేసి పరిచయ వీడియో చూడండి.";

            return;

        }

        const utterance = new SpeechSynthesisUtterance(

            language === "te-IN"
                ? teluguText
                : englishText

        );

        utterance.lang = language;

        utterance.rate = 0.9;

        utterance.pitch = 1;

        utterance.volume = 1;

        if (voice) {
            utterance.voice = voice;
        }

        currentUtterance = utterance;

        button.classList.add("voice-playing");

        stopBtn.hidden = false;

        status.textContent = language === "te-IN"

            ? "🔊 తెలుగు వివరణ..."

            : "🔊 Playing English introduction...";

        /* AFTER AUDIO COMPLETES */

        utterance.onend = () => {

            if (currentUtterance !== utterance) return;

            currentUtterance = null;

            resetVoice();

            status.textContent = "";

        };

        /* HANDLE AUDIO ERRORS */

        utterance.onerror = () => {

            if (currentUtterance !== utterance) return;

            currentUtterance = null;

            resetVoice();

            status.textContent =
                "Voice playback is currently unavailable.";

        };

        speech.speak(utterance);

    }

    /* BUTTON EVENTS */

    teluguBtn.addEventListener("click", () => {

        playVoice("te-IN", teluguBtn);

    });

    englishBtn.addEventListener("click", () => {

        playVoice("en-IN", englishBtn);

    });

    stopBtn.addEventListener("click", stopVoice);

    /* STOP WHEN LEAVING WEBSITE */

    window.addEventListener("pagehide", stopVoice);

})();
/* =========================================
   BILINGUAL SMART WEBSITE SEARCH
========================================= */

(() => {

    const input =
        document.getElementById("websiteSearchInput");

    const results =
        document.getElementById("websiteSearchResults");

    const clearButton =
        document.getElementById("websiteSearchClear");

    const status =
        document.getElementById("websiteSearchStatus");

    if (!input || !results || !clearButton || !status) {
        return;
    }


    /* WEBSITE SEARCH DATABASE */

    const searchData = [

        {
            icon: "🎬",
            title: "Introduction Video",
            telugu: "పరిచయ వీడియో",
            keywords: "intro introduction video lic పరిచయం వీడియో",
            link: "#video"
        },

        {
            icon: "👤",
            title: "About Me",
            telugu: "నా గురించి తెలుసుకోండి",
            keywords: "about advisor agent profile trilokesh loki education గురించి",
            link: "#about"
        },

        {
            icon: "🛡️",
            title: "Insurance Plans",
            telugu: "జీవిత బీమా పథకాలు",
            keywords: "insurance lic policy plans బీమా పాలసీ పథకాలు",
            link: "#plans"
        },

        {
            icon: "🛡️",
            title: "Term Insurance",
            telugu: "టర్మ్ ఇన్సూరెన్స్",
            keywords: "term protection family life టర్మ్ కుటుంబ రక్షణ",
            link: "policies/term-insurance.html"
        },

        {
            icon: "💰",
            title: "Endowment Plans",
            telugu: "పొదుపు మరియు బీమా పథకాలు",
            keywords: "endowment savings money investment పొదుపు",
            link: "policies/endowment.html"
        },

        {
            icon: "👶",
            title: "Child Plans",
            telugu: "పిల్లల భవిష్యత్తు బీమా పథకాలు",
            keywords: "child children education school kids పిల్లలు పిల్లల చదువు",
            link: "policies/child-plans.html"
        },

        {
            icon: "💵",
            title: "Money Back Plans",
            telugu: "మనీ బ్యాక్ బీమా పథకాలు",
            keywords: "money back payout periodic payments మనీ బ్యాక్",
            link: "policies/money-back.html"
        },

        {
            icon: "👴",
            title: "Pension Plans",
            telugu: "పెన్షన్ పథకాలు",
            keywords: "pension retirement old age income పెన్షన్ వృద్ధాప్యం",
            link: "policies/pension.html"
        },

        {
            icon: "❤️",
            title: "Whole Life Insurance",
            telugu: "జీవితకాల బీమా",
            keywords: "whole life lifelong lifetime జీవితకాల బీమా",
            link: "policies/whole-life.html"
        },

        {
            icon: "📊",
            title: "Compare Insurance Categories",
            telugu: "బీమా పథకాల పోలిక",
            keywords: "compare comparison difference best plans పోలిక",
            link: "#comparison"
        },

        {
            icon: "🔎",
            title: "Insurance Needs Finder",
            telugu: "మీ అవసరాలకు సంబంధించిన బీమా",
            keywords: "finder needs guidance family అవసరాలు",
            link: "#finder"
        },

        {
            icon: "🧮",
            title: "Financial Protection Calculator",
            telugu: "కుటుంబ ఆర్థిక రక్షణ కాలిక్యులేటర్",
            keywords: "calculator income expenses loan savings amount లెక్కలు ఆదాయం ఖర్చులు",
            link: "#calculator"
        },

        {
            icon: "📄",
            title: "Official Policy Documents",
            telugu: "అధికారిక పాలసీ పత్రాలు",
            keywords: "documents brochure pdf policy rules పత్రాలు నిబంధనలు",
            link: "#documents"
        },

        {
            icon: "💳",
            title: "Premium Payment Services",
            telugu: "ప్రీమియం చెల్లింపు సేవలు",
            keywords: "premium payment pay receipt due ప్రీమియం చెల్లింపు",
            link: "#self-service"
        },

        {
            icon: "📋",
            title: "Claim and Policy Services",
            telugu: "క్లెయిమ్ మరియు పాలసీ సేవలు",
            keywords: "claim death maturity status nominee forms క్లెయిమ్ పాలసీ నామినీ",
            link: "#self-service"
        },

        {
            icon: "📖",
            title: "Insurance Glossary",
            telugu: "బీమా పదాల అర్థాలు",
            keywords: "glossary meaning terminology dictionary bonus rider surrender అర్థం పదాలు",
            link: "#glossary"
        },

        {
            icon: "❓",
            title: "Frequently Asked Questions",
            telugu: "తరచుగా అడిగే ప్రశ్నలు",
            keywords: "faq questions doubts answers help సందేహాలు ప్రశ్నలు",
            link: "#faq"
        },

        {
            icon: "📅",
            title: "Book Appointment",
            telugu: "అపాయింట్‌మెంట్ బుక్ చేయండి",
            keywords: "appointment meeting booking consultation అపాయింట్‌మెంట్ సమావేశం",
            link: "#appointment"
        },

        {
            icon: "📞",
            title: "Contact Information",
            telugu: "సంప్రదింపు వివరాలు",
            keywords: "contact phone mobile number whatsapp email address call tadipatri సంప్రదించండి ఫోన్ నంబర్ వాట్సాప్",
            link: "#contact"
        }

    ];


    /* DISPLAY SEARCH RESULTS */

    function searchWebsite() {

        const query = input.value
            .normalize("NFC")
            .toLowerCase()
            .trim();

        results.replaceChildren();

        clearButton.hidden = input.value.length === 0;

        if (!query) {

            results.hidden = true;
            status.textContent = "";

            return;
        }

        const words = query.split(/\s+/);

        const matches = searchData.filter(item => {

            const searchableText = (

                item.title + " " +
                item.telugu + " " +
                item.keywords

            ).normalize("NFC").toLowerCase();

            return words.every(word =>
                searchableText.includes(word)
            );

        });

        if (matches.length === 0) {

            results.hidden = true;

            status.textContent =
                "No results found. మరో పదంతో వెతకండి.";

            return;
        }


        /* CREATE SAFE RESULT ELEMENTS */

        matches.forEach(item => {

            const link = document.createElement("a");

            link.className = "website-result-link";
            link.href = item.link;

            const icon = document.createElement("span");

            icon.className = "website-result-icon";
            icon.textContent = item.icon;
            icon.setAttribute("aria-hidden", "true");

            const content = document.createElement("div");

            content.className = "website-result-content";

            const title = document.createElement("strong");

            title.textContent = item.title;

            const subtitle = document.createElement("small");

            subtitle.textContent = item.telugu;

            const arrow = document.createElement("span");

            arrow.className = "website-result-arrow";
            arrow.textContent = "→";
            arrow.setAttribute("aria-hidden", "true");

            content.append(title, subtitle);

            link.append(icon, content, arrow);

            results.appendChild(link);

        });

        results.hidden = false;

        status.textContent =
            matches.length + " results found";

    }


    /* LIVE SEARCH */

    input.addEventListener("input", searchWebsite);


    /* CLEAR SEARCH */

    clearButton.addEventListener("click", () => {

        input.value = "";

        searchWebsite();

        input.focus();

    });


    /* POPULAR SEARCH BUTTONS */

    document.querySelectorAll(
        ".website-popular-searches [data-search]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            input.value = button.dataset.search;

            searchWebsite();

        });

    });


    /* CLOSE RESULTS USING ESCAPE */

    input.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            input.value = "";

            searchWebsite();

        }

    });


    /* CLOSE RESULTS AFTER SECTION SELECTION */

    results.addEventListener("click", event => {

        const link = event.target.closest("a");

        if (!link) return;

        if (link.getAttribute("href").startsWith("#")) {

            input.value = "";

            searchWebsite();

        }

    });

})();
