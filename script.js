// Language Switcher Logic

document.addEventListener("DOMContentLoaded", () => {
    const btnUr = document.getElementById("btn-ur");
    const btnEn = document.getElementById("btn-en");
    const htmlTag = document.getElementById("html-tag");
    const bodyTag = document.body;
    const transElements = document.querySelectorAll(".trans");

    function setLanguage(lang) {
        // Update html and body attributes
        htmlTag.setAttribute("lang", lang);
        htmlTag.setAttribute("dir", lang === "ur" ? "rtl" : "ltr");

        bodyTag.classList.remove("lang-ur", "lang-en");
        bodyTag.classList.add(`lang-${lang}`);

        // Update button states
        if (lang === "ur") {
            btnUr.classList.add("active");
            btnEn.classList.remove("active");
        } else {
            btnEn.classList.add("active");
            btnUr.classList.remove("active");
        }

        // Loop through all translatable elements and change their content
        transElements.forEach(el => {
            const newText = el.getAttribute(`data-${lang}`);
            if (newText) {
                // If it's an input/textarea placeholder, handle differently (future-proofing)
                if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
                    el.placeholder = newText;
                } else {
                    el.textContent = newText;
                }
            }
        });
    }

    // Event Listeners for Buttons
    btnUr.addEventListener("click", () => setLanguage("ur"));
    btnEn.addEventListener("click", () => setLanguage("en"));

    // Set initial language based on html lang attribute
    setLanguage("ur");

    // ===================================
    // Payment Form Logic
    // ===================================
    const methodBtns = document.querySelectorAll(".method-btn");
    const paymentPanes = document.querySelectorAll(".payment-pane");
    const bankSearchInput = document.getElementById("bank-search");
    const bankListContainer = document.getElementById("bank-list");
    const bankDetailsDisplay = document.getElementById("bank-details-display");

    // Comprehensive Bank Details Data
    const bankDataList = [
        { id: "mcb", name: "مسلم کمرشل بینک (MCB)", nameEn: "Muslim Commercial Bank (MCB)", logo: "MCB", color: "#F8991D", account: "1881-2", iban: "PK00 MCBX 0000 0000 1881 2" },
        { id: "meezan", name: "میزان بینک لمیٹڈ", nameEn: "Meezan Bank Ltd.", logo: "Meezan", color: "#6c2b85", account: "0990-123456", iban: "PK12 MEZN 0000 0000 1234 56" },
        { id: "albaraka", name: "البرکہ بینک", nameEn: "Al Baraka Bank", logo: "AlBaraka", color: "#d92b38", account: "4567-890", iban: "PK34 ALBA 0000 0000 4567 89" },
        { id: "abl", name: "الائیڈ بینک لمیٹڈ (ABL)", nameEn: "Allied Bank Limited (ABL)", logo: "ABL", color: "#f47a20", account: "7890-123", iban: "PK56 ABPA 0000 0000 7890 12" },
        { id: "askari", name: "عسکری بینک", nameEn: "Askari Bank", logo: "Askari", color: "#173b2c", account: "9876-001", iban: "PK78 ASKB 0000 0000 9876 00" },
        { id: "alfalah", name: "بینک الفلاح", nameEn: "Bank Alfalah", logo: "Alfalah", color: "#e81b24", account: "1122-334", iban: "PK90 ALFH 0000 0000 1122 33" },
        { id: "alhabib", name: "بینک الحبیب", nameEn: "Bank AL Habib", logo: "AL Habib", color: "#bf1e2e", account: "9988-776", iban: "PK12 BBAH 0000 0000 9988 77" },
        { id: "bop", name: "بینک آف پنجاب (BOP)", nameEn: "Bank of Punjab (BOP)", logo: "BOP", color: "#e87a27", account: "5544-332", iban: "PK34 BPUN 0000 0000 5544 33" },
        { id: "faysal", name: "فیصل بینک", nameEn: "Faysal Bank", logo: "Faysal", color: "#0067b8", account: "3322-110", iban: "PK56 FAYS 0000 0000 3322 11" },
        { id: "hbl", name: "حبیب بینک لمیٹڈ (HBL)", nameEn: "Habib Bank Limited (HBL)", logo: "HBL", color: "#00826b", account: "6677-889", iban: "PK78 HABB 0000 0000 6677 88" },
        { id: "hmb", name: "حبیب میٹروپولیٹن بینک", nameEn: "Habib Metropolitan Bank", logo: "HMB", color: "#6c2c8f", account: "4455-667", iban: "PK90 HMBL 0000 0000 4455 66" },
        { id: "js", name: "جے ایس بینک", nameEn: "JS Bank", logo: "JS", color: "#005a9c", account: "2233-445", iban: "PK12 JSBL 0000 0000 2233 44" },
        { id: "nbp", name: "نیشنل بینک آف پاکستان (NBP)", nameEn: "National Bank of Pakistan (NBP)", logo: "NBP", color: "#008540", account: "8899-001", iban: "PK34 NBPA 0000 0000 8899 00" },
        { id: "silk", name: "سلک بینک", nameEn: "Silkbank", logo: "Silk", color: "#cc0000", account: "7766-554", iban: "PK56 SILK 0000 0000 7766 55" },
        { id: "sindh", name: "سندھ بینک", nameEn: "Sindh Bank", logo: "Sindh", color: "#006aa9", account: "5566-778", iban: "PK78 SIND 0000 0000 5566 77" },
        { id: "soneri", name: "سونیری بینک", nameEn: "Soneri Bank", logo: "Soneri", color: "#193687", account: "1100-223", iban: "PK90 SONE 0000 0000 1100 22" },
        { id: "scb", name: "اسٹینڈرڈ چارٹرڈ بینک", nameEn: "Standard Chartered Bank", logo: "SCB", color: "#00853f", account: "3344-556", iban: "PK12 SCBL 0000 0000 3344 55" },
        { id: "ubl", name: "یونائیٹڈ بینک لمیٹڈ (UBL)", nameEn: "United Bank Limited (UBL)", logo: "UBL", color: "#006eb7", account: "9900-112", iban: "PK34 UNIL 0000 0000 9900 11" },
        { id: "dib", name: "دبئی اسلامک بینک", nameEn: "Dubai Islamic Bank", logo: "DIB", color: "#2E5C9F", account: "6655-443", iban: "PK56 DIBL 0000 0000 6655 44" },
        { id: "bisl", name: "بینک اسلامی", nameEn: "BankIslami", logo: "BankIslami", color: "#008540", account: "1133-557", iban: "PK78 BKIS 0000 0000 1133 55" }
    ];

    if (methodBtns && paymentPanes) {
        methodBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                // Remove active from all buttons and panes
                methodBtns.forEach(b => b.classList.remove("active"));
                paymentPanes.forEach(p => p.classList.remove("active"));

                // Add active to clicked button and corresponding pane
                btn.classList.add("active");
                const targetMethod = btn.getAttribute("data-method");
                const targetPane = document.getElementById("pane-" + targetMethod);

                if (targetPane) {
                    targetPane.classList.add("active");

                    // Reset forms to initial state when switching panes
                    if (targetMethod === "easypaisa") {
                        const epCheckout = document.getElementById("ep-checkout-body");
                        const epSuccess = document.getElementById("ep-success-screen");
                        if (epCheckout) epCheckout.style.display = "block";
                        if (epSuccess) epSuccess.style.display = "none";
                    } else if (targetMethod === "bank") {
                        const bankCheckout = document.querySelector("#pane-bank .checkout-body");
                        const bankSuccess = document.getElementById("success-screen");
                        if (bankCheckout) bankCheckout.style.display = "block";
                        if (bankSuccess) bankSuccess.style.display = "none";

                        // Hide bank details if switching back (require re-selecting)
                        if (bankDetailsDisplay) {
                            bankDetailsDisplay.style.display = "none";
                            bankSearchInput.value = "";
                            bankListContainer.style.display = "none";
                        }
                    }
                }
            });
        });
    }

    if (bankSearchInput && bankListContainer) {

        // Render Bank List based on search query
        const renderBankList = (query = "") => {
            const currentLang = htmlTag.getAttribute("lang") || "ur";
            bankListContainer.innerHTML = "";
            let hasResults = false;

            bankDataList.forEach(bank => {
                const bNameUr = bank.name.toLowerCase();
                const bNameEn = bank.nameEn.toLowerCase();
                const q = query.toLowerCase();

                if (bNameUr.includes(q) || bNameEn.includes(q)) {
                    hasResults = true;
                    // Create un-translated div so it handles logic explicitly
                    const div = document.createElement("div");
                    div.className = "bank-item trans";
                    div.setAttribute("data-ur", bank.name);
                    div.setAttribute("data-en", bank.nameEn);
                    div.textContent = currentLang === "en" ? bank.nameEn : bank.name;

                    div.addEventListener("click", () => {
                        showBankDetails(bank);
                        bankSearchInput.value = currentLang === "en" ? bank.nameEn : bank.name;
                        bankListContainer.style.display = "none";
                    });

                    bankListContainer.appendChild(div);
                }
            });

            if (!hasResults) {
                const noRes = document.createElement("div");
                noRes.className = "no-bank-found trans";
                noRes.setAttribute("data-ur", "کوئی بینک نہیں ملا...");
                noRes.setAttribute("data-en", "No bank found...");
                noRes.textContent = currentLang === "en" ? "No bank found..." : "کوئی بینک نہیں ملا...";
                bankListContainer.appendChild(noRes);
            }
        };

        // On typing in search input
        bankSearchInput.addEventListener("input", (e) => {
            const val = e.target.value.trim();
            bankListContainer.style.display = "block";
            renderBankList(val);
        });

        // Click outside to close list, click inside to open
        document.addEventListener("click", (e) => {
            if (e.target.id === "bank-search") {
                bankListContainer.style.display = "block";
                renderBankList(bankSearchInput.value.trim());
            } else if (!e.target.closest(".bank-search-container")) {
                bankListContainer.style.display = "none";
            }
        });

        // Function to display selected bank checkout form
        const showBankDetails = (data) => {
            const currentLang = htmlTag.getAttribute("lang") || "ur";

            document.getElementById("gateway-bank-name").textContent = currentLang === "en" ? data.nameEn : data.name;
            document.getElementById("gateway-bank-logo").textContent = data.logo;
            document.getElementById("gateway-bank-logo").style.color = data.color;

            // Reset views safely
            const bankCheckout = document.querySelector("#pane-bank .checkout-body");
            if (bankCheckout) bankCheckout.style.display = "block";

            const successScreen = document.getElementById("success-screen");
            if (successScreen) successScreen.style.display = "none";

            bankDetailsDisplay.style.display = "block";
        };
    }

    // Interactive Payment Handlers (Bank)
    window.startMockPayment = function (btn) {
        // Mock loading
        const originalText = btn.textContent;
        const currentLang = htmlTag.getAttribute("lang") || "ur";
        btn.textContent = currentLang === "en" ? "Processing..." : "پروسیس ہو رہا ہے...";
        btn.disabled = true;

        setTimeout(() => {
            document.querySelector("#pane-bank .checkout-body").style.display = "none";
            document.getElementById("success-screen").style.display = "block";
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    };

    // Interactive Payment Handlers (Easypaisa)
    window.startEpPayment = function (btn) {
        const originalText = btn.textContent;
        const currentLang = htmlTag.getAttribute("lang") || "ur";
        btn.textContent = currentLang === "en" ? "Processing..." : "پروسیس ہو رہا ہے...";
        btn.disabled = true;

        setTimeout(() => {
            document.getElementById("ep-checkout-body").style.display = "none";
            document.getElementById("ep-success-screen").style.display = "block";
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    };
});
