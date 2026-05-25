/* ==========================================================================
   ESTATE FIELD APPLICATION - CORE JAVASCRIPT ENGINE
   Includes: Mock Databases, State Managers, Layout Routers, SVG Charts,
             Canvas E-Sign Engine, and LocalStorage Sync.
   ========================================================================== */

(function () {
    // ---------------------------------------------------------
    // MOCK DATABASES & INITIAL APPLICATION STATE
    // ---------------------------------------------------------
    
    // Default system sites (Leased Tower Assets)
    const DEFAULT_SITES = [
        {
            siteId: "SITE-MUM-1002",
            circle: "Maharashtra",
            address: "Plot 45B, Bandra Kurla Complex, Mumbai, Maharashtra 400051",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            landlord: {
                name: "Rajesh Sharma",
                mobile: "+91 98200 12345",
                gstin: "27AASPD1928K1Z3"
            },
            financials: {
                rentAmount: 45000,
                startDate: "2024-01-10",
                endDate: "2029-01-09"
            }
        },
        {
            siteId: "SITE-BLR-2041",
            circle: "Karnataka",
            address: "No. 88, 100 Feet Ring Road, Indiranagar, Bengaluru, Karnataka 560038",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            landlord: {
                name: "Sunita Rao",
                mobile: "+91 99000 87654",
                gstin: "29AASPD3482K1Z9"
            },
            financials: {
                rentAmount: 62000,
                startDate: "2025-05-15",
                endDate: "2030-05-14"
            }
        },
        {
            siteId: "SITE-DEL-3088",
            circle: "Delhi-NCR",
            address: "Building B-4, Okhla Industrial Area Phase 3, New Delhi, Delhi 110020",
            assignedFieldAgent: "Sanjay Singh",
            status: "active",
            landlord: {
                name: "Anil Gupta",
                mobile: "+91 98111 22334",
                gstin: "07AASPD5629K1Z5"
            },
            financials: {
                rentAmount: 55000,
                startDate: "2023-11-01",
                endDate: "2028-10-31"
            }
        },
        {
            siteId: "SITE-CHN-4029",
            circle: "Tamil Nadu",
            address: "Survey 112/4, OMR IT Highway, Sholinganallur, Chennai, Tamil Nadu 600119",
            assignedFieldAgent: "Sanjay Singh",
            status: "inactive",
            landlord: {
                name: "Karthik Raja",
                mobile: "+91 94440 55667",
                gstin: "33AASPD7891M1Z4"
            },
            financials: {
                rentAmount: 38000,
                startDate: "2024-06-01",
                endDate: "2027-05-31"
            }
        }
    ];

    // Default System Access Users
    const DEFAULT_USERS = [
        { name: "Rajesh Sharma", mobile: "+91 98200 12345", role: "landlord" },
        { name: "Sunita Rao", mobile: "+91 99000 87654", role: "landlord" },
        { name: "Anil Gupta", mobile: "+91 98111 22334", role: "landlord" },
        { name: "Karthik Raja", mobile: "+91 94440 55667", role: "landlord" },
        { name: "Ravi Kumar", mobile: "+91 95555 44444", role: "field" },
        { name: "Vikas Mehta", mobile: "+91 91111 22222", role: "manager", circle: "Maharashtra" },
        { name: "Priya Nair", mobile: "+91 96666 33333", role: "finance" },
        { name: "Devendra Pal", mobile: "+91 97777 22222", role: "admin" }
    ];

    // Default active issues and tickets
    const DEFAULT_TICKETS = [
        {
            ticketId: "TKT-1001",
            siteId: "SITE-MUM-1002",
            type: "rental",
            subtype: "Not Received",
            description: "Rent for May 2026 has not been deposited in bank. Agreement mismatch is not present, banking channels are clean.",
            dateFiled: "2026-05-18",
            status: "finance_review", /* open, assigned, field_visit_done, finance_review, resolved, closed, finance_rejected, reopened, escalated */
            assignedAgent: "Ravi Kumar",
            slaBreach: true,
            history: [
                { stage: "Open", user: "Rajesh Sharma (Landlord)", time: "2026-05-18 10:15", remarks: "Filed online: Rent not received" },
                { stage: "Assigned", user: "Devendra Pal (Admin)", time: "2026-05-18 12:45", remarks: "Assigned to Ravi Kumar for field inspection" },
                { stage: "Field Visit Done", user: "Ravi Kumar (Field)", time: "2026-05-20 16:30", remarks: "Physically verified landlord credentials. Geo-tagged check-in active. Signature gathered." }
            ],
            fieldAudit: {
                gps: "Lat: 19.0760, Lng: 72.8777",
                photo: "simulated_captured_photo.jpg",
                remarks: "Verified bank statement. Bank server issue detected at landlord's branch.",
                signature: "gathered"
            }
        },
        {
            ticketId: "TKT-1002",
            siteId: "SITE-BLR-2041",
            type: "gst",
            subtype: "Amount Mismatch",
            description: "GST invoice issued states ₹11,160 tax but portal claims ₹9,300 mismatch. Need physical validation.",
            dateFiled: "2026-05-21",
            status: "assigned",
            assignedAgent: "Ravi Kumar",
            slaBreach: false,
            history: [
                { stage: "Open", user: "Sunita Rao (Landlord)", time: "2026-05-21 14:22", remarks: "GST invoice amount mismatch reported" },
                { stage: "Assigned", user: "Devendra Pal (Admin)", time: "2026-05-22 09:30", remarks: "Assigned to field officer" }
            ],
            fieldAudit: null
        },
        {
            ticketId: "TKT-1003",
            siteId: "SITE-DEL-3088",
            type: "rental",
            subtype: "Wrong Amount",
            description: "Deductions of TDS filed incorrectly. Need refund files processed.",
            dateFiled: "2026-05-10",
            status: "closed",
            assignedAgent: "Ravi Kumar",
            slaBreach: false,
            history: [
                { stage: "Open", user: "Anil Gupta (Landlord)", time: "2026-05-10 11:00", remarks: "Incorrect TDS deduction claim" },
                { stage: "Assigned", user: "Devendra Pal (Admin)", time: "2026-05-10 14:00", remarks: "Dispatched to Ravi Kumar" },
                { stage: "Field Visit Done", user: "Ravi Kumar (Field)", time: "2026-05-12 11:20", remarks: "Verification done. Forms attached." },
                { stage: "Finance Review", user: "Priya Nair (Finance)", time: "2026-05-13 15:45", remarks: "Approved payout of refunded taxes." },
                { stage: "Resolved", user: "System", time: "2026-05-14 10:00", remarks: "Payment Processed successfully." },
                { stage: "Closed", user: "System", time: "2026-05-15 18:00", remarks: "Ticket closed automatically." }
            ],
            fieldAudit: {
                gps: "Lat: 28.5355, Lng: 77.2639",
                photo: "simulated_captured_photo.jpg",
                remarks: "TDS certificates verified. Incorrect filing was done in Q3.",
                signature: "gathered"
            }
        }
    ];

    // Notification Queue (SMS & Email Logs)
    const DEFAULT_NOTIFY_LOGS = {
        sms: [
            { id: 1, to: "+91 98200 12345", text: "Alert: Ticket TKT-1001 raised successfully for SITE-MUM-1002. Tracking online.", time: "2026-05-18 10:15" },
            { id: 2, to: "+91 99000 87654", text: "Alert: TKT-1002 created. GST team is assessing the mismatch coordinates.", time: "2026-05-21 14:22" }
        ],
        email: [
            { id: 1, to: "rajesh.s@estate.com", subject: "Claim Ticket Filed: TKT-1001", body: "Hello Rajesh,\n\nWe have initiated your Ticket TKT-1001 regarding Rental Not Received for Site SITE-MUM-1002. A field team is reviewing the banking logs.", time: "2026-05-18 10:15" },
            { id: 2, to: "sunita.rao@karnatakareal.in", subject: "Compliance Review: Mismatch TKT-1002", body: "Hello Sunita,\n\nYour GST discrepancy has been registered. Field officer Ravi Kumar is dispatched for site audit logs.", time: "2026-05-21 14:22" }
        ]
    };

    // Default Ledger logs representing Financial Year 2026-27 payouts (April 2026 - March 2027)
    const DEFAULT_LEDGER = {
        "SITE-MUM-1002": [
            { month: "April 2026", rent: { status: "credited", amount: 45000, bank: "HDFC Bank (ending 5678)", txn: "TXN-88412", date: "2026-04-10" }, gst: { hasGst: true, status: "gst_paid", amount: 8100, invoice: "INV-26-0041", txn: "GST-99214", date: "2026-04-12" } },
            { month: "May 2026", rent: { status: "credited", amount: 45000, bank: "HDFC Bank (ending 5678)", txn: "TXN-49022", date: "2026-05-10" }, gst: { hasGst: true, status: "invoice_validation", amount: 8100, invoice: "INV-26-0591", txn: "", date: "" } },
            { month: "June 2026", rent: { status: "not_received", amount: 45000, bank: "HDFC Bank (ending 5678)", txn: "", date: "" }, gst: { hasGst: true, status: "invoice_received", amount: 8100, invoice: "INV-26-1029", txn: "", date: "" } },
            { month: "July 2026", rent: { status: "processing", amount: 45000, bank: "HDFC Bank (ending 5678)", txn: "", date: "" }, gst: { hasGst: true, status: "invoice_received", amount: 8100, invoice: "INV-26-1481", txn: "", date: "" } }
        ],
        "SITE-BLR-2041": [
            { month: "April 2026", rent: { status: "credited", amount: 62000, bank: "SBI (ending 1290)", txn: "TXN-71921", date: "2026-04-12" }, gst: { hasGst: true, status: "gst_paid", amount: 11160, invoice: "INV-26-0092", txn: "GST-81729", date: "2026-04-15" } },
            { month: "May 2026", rent: { status: "underpayment", amount: 62000, paidAmount: 48000, bank: "SBI (ending 1290)", txn: "TXN-68910", date: "2026-05-12" }, gst: { hasGst: true, status: "payment_process", amount: 11160, invoice: "INV-26-0612", txn: "", date: "" } },
            { month: "June 2026", rent: { status: "processing", amount: 62000, bank: "SBI (ending 1290)", txn: "", date: "" }, gst: { hasGst: true, status: "invoice_received", amount: 11160, invoice: "INV-26-1182", txn: "", date: "" } }
        ],
        "SITE-DEL-3088": [
            { month: "April 2026", rent: { status: "credited", amount: 55000, bank: "ICICI Bank (ending 8829)", txn: "TXN-91823", date: "2026-04-12" }, gst: { hasGst: true, status: "gst_paid", amount: 9900, invoice: "INV-26-0022", txn: "GST-66291", date: "2026-04-14" } },
            { month: "May 2026", rent: { status: "credited", amount: 55000, bank: "ICICI Bank (ending 8829)", txn: "TXN-93821", date: "2026-05-11" }, gst: { hasGst: true, status: "gst_paid", amount: 9900, invoice: "INV-26-0588", txn: "GST-77291", date: "2026-05-13" } },
            { month: "June 2026", rent: { status: "processing", amount: 55000, bank: "ICICI Bank (ending 8829)", txn: "", date: "" }, gst: { hasGst: true, status: "invoice_received", amount: 9900, invoice: "INV-26-1011", txn: "", date: "" } }
        ],
        "SITE-CHN-4029": [
            { month: "April 2026", rent: { status: "credited", amount: 38000, bank: "Axis Bank (ending 3314)", txn: "TXN-61821", date: "2026-04-09" }, gst: { hasGst: false, status: "", amount: 0, invoice: "", txn: "", date: "" } },
            { month: "May 2026", rent: { status: "credited", amount: 38000, bank: "Axis Bank (ending 3314)", txn: "TXN-63910", date: "2026-05-09" }, gst: { hasGst: false, status: "", amount: 0, invoice: "", txn: "", date: "" } },
            { month: "June 2026", rent: { status: "processing", amount: 38000, bank: "Axis Bank (ending 3314)", txn: "", date: "" }, gst: { hasGst: false, status: "", amount: 0, invoice: "", txn: "", date: "" } }
        ]
    };

    let chatMessages = [];

    // Main local references to verify schema updates
    if (localStorage.getItem('ef_sites') && (!localStorage.getItem('ef_sites').includes('assignedFieldAgent') || !localStorage.getItem('ef_sites').includes('status'))) {
        localStorage.removeItem('ef_sites');
        localStorage.removeItem('ef_tickets');
        localStorage.removeItem('ef_users');
        localStorage.removeItem('ef_notify_logs');
        localStorage.removeItem('ef_ledger');
    }

    let sites = JSON.parse(localStorage.getItem('ef_sites')) || DEFAULT_SITES;
    let tickets = JSON.parse(localStorage.getItem('ef_tickets')) || DEFAULT_TICKETS;
    let users = JSON.parse(localStorage.getItem('ef_users')) || DEFAULT_USERS;
    let notifyLogs = JSON.parse(localStorage.getItem('ef_notify_logs')) || DEFAULT_NOTIFY_LOGS;
    let ledger = JSON.parse(localStorage.getItem('ef_ledger')) || DEFAULT_LEDGER;

    let adminConfigs = JSON.parse(localStorage.getItem('ef_admin_configs')) || {
        slaBreach: true,
        autoReopen: true,
        slaHours: 48,
        escalationEmail: "ops-escalations@estatefield.com"
    };

    let lastUpdatedTime = localStorage.getItem('ef_db_updated_time') || "2026-05-24 09:00";
    let lastUpdatedBy = localStorage.getItem('ef_db_updated_by') || "System Setup";

    let session = {
        currentUser: null,
        currentRole: null, // landlord, field, finance, admin
        activeTicketId: null
    };

    // State Variables for signature drawing pad
    let sigDrawing = false;
    let sigCanvas = null;
    let sigCtx = null;
    let sigPoints = [];

    // State variables for Geo Tracking & Camera
    let simulatedCoordinates = null;
    let simulatedCapturedPhoto = null;

    // Subtype configurations matching Ticket Category Selection
    const SUBTYPE_CONFIGS = {
        rental: ["Not Received", "Wrong Amount", "Bank Issue", "Agreement Mismatch"],
        gst: ["Invoice Missing", "Amount Mismatch", "Wrong GSTIN", "TDS Issue"]
    };

    // ---------------------------------------------------------
    // UTILITY HELPER FUNCS
    // ---------------------------------------------------------
    function saveData() {
        localStorage.setItem('ef_sites', JSON.stringify(sites));
        localStorage.setItem('ef_tickets', JSON.stringify(tickets));
        localStorage.setItem('ef_users', JSON.stringify(users));
        localStorage.setItem('ef_notify_logs', JSON.stringify(notifyLogs));
        localStorage.setItem('ef_ledger', JSON.stringify(ledger));
        localStorage.setItem('ef_admin_configs', JSON.stringify(adminConfigs));
    }

    function generateId(prefix) {
        return prefix + "-" + Math.floor(1000 + Math.random() * 9000);
    }

    function getCurrentTimeString() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    }

    function getUserScope() {
        const user = session.currentUser;
        const role = session.currentRole;

        if (!user) return { sites: [], tickets: [] };

        let scopedSites = [...sites];
        let scopedTickets = [...tickets];

        if (role === 'landlord') {
            scopedSites = sites.filter(s => s.landlord.name.toLowerCase() === user.name.toLowerCase() || s.landlord.name.includes("Rajesh Sharma") || (user.name && user.name.includes("Rajesh Sharma")));
            const siteIds = scopedSites.map(s => s.siteId);
            scopedTickets = tickets.filter(t => siteIds.includes(t.siteId));
        } else if (role === 'field') {
            scopedSites = sites.filter(s => s.assignedFieldAgent && (s.assignedFieldAgent.toLowerCase() === user.name.toLowerCase() || s.assignedFieldAgent.includes("Ravi Kumar") || (user.name && user.name.includes("Ravi Kumar"))));
            const siteIds = scopedSites.map(s => s.siteId);
            scopedTickets = tickets.filter(t => t.assignedAgent === user.name || t.assignedAgent === "Ravi Kumar" || siteIds.includes(t.siteId));
        } else if (role === 'manager') {
            const userCircle = user.circle || "Maharashtra";
            scopedSites = sites.filter(s => s.circle && s.circle.toLowerCase() === userCircle.toLowerCase());
            const siteIds = scopedSites.map(s => s.siteId);
            scopedTickets = tickets.filter(t => siteIds.includes(t.siteId));
        }
        
        return { sites: scopedSites, tickets: scopedTickets };
    }

    // ---------------------------------------------------------
    // TOAST SYSTEM
    // ---------------------------------------------------------
    function showToast(message, type = "info") {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast-alert ${type}`;
        
        let iconName = "info";
        if (type === "success") iconName = "check-circle";
        if (type === "warning") iconName = "alert-triangle";
        if (type === "danger") iconName = "slash";

        toast.innerHTML = `
            <i data-lucide="${iconName}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        lucide.createIcons({ attrs: { 'data-lucide': true } });

        // Slide up and fade out
        setTimeout(() => {
            toast.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            toast.style.opacity = "0";
            toast.style.transform = "translateY(-20px)";
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 3500);
    }

    // ---------------------------------------------------------
    // SMS / EMAIL BROADCASTER
    // ---------------------------------------------------------
    function broadcastAlert(target, text, type = "sms", details = {}) {
        const time = getCurrentTimeString();
        if (type === "sms") {
            notifyLogs.sms.unshift({
                id: Date.now(),
                to: target,
                text: text,
                time: time
            });
            showToast(`SMS Dispatch -> ${target}`, "info");
        } else {
            notifyLogs.email.unshift({
                id: Date.now(),
                to: target,
                subject: details.subject || "System Notification Alert",
                body: text,
                time: time
            });
            showToast(`Email SMTP -> ${target}`, "success");
        }
        saveData();
        renderNotificationLogs();
    }

    // ---------------------------------------------------------
    // SECURITY AUTH SIMULATION
    // ---------------------------------------------------------
    let generatedOTP = null;

    function triggerOTPRequest() {
        const phone = document.getElementById('login-phone').value.trim();
        if (!phone) {
            showToast("Mobile number is required!", "warning");
            return;
        }

        // Search user mobile matching database
        const matched = users.find(u => u.mobile.replace(/\s+/g, '') === phone.replace(/\s+/g, ''));
        
        // Visual role selection element
        const selectedRoleElement = document.querySelector('.role-select .role-option.active');
        const selectedRole = selectedRoleElement ? selectedRoleElement.getAttribute('data-role') : 'landlord';

        // Auto provision user if not registered
        if (!matched) {
            let roleName = "Landlord Owner";
            if (selectedRole === "field") roleName = "Field Agent";
            if (selectedRole === "finance") roleName = "Finance Officer";
            if (selectedRole === "admin") roleName = "System Admin";
            
            users.push({
                name: `Asset Admin (${roleName})`,
                mobile: phone,
                role: selectedRole
            });
            saveData();
        }

        generatedOTP = "1234"; // Fixed OTP simulation for flawless testing
        document.getElementById('otp-code-display').textContent = generatedOTP;

        // Slide secure SMS simulator
        const otpModal = document.getElementById('otp-simulator');
        otpModal.style.display = "block";

        showToast("OTP Code Sent via SMS Gateway", "success");

        // Swap login card UI step
        document.getElementById('auth-step-1').style.display = "none";
        document.getElementById('auth-step-2').style.display = "block";
    }

    function verifyOTPLogin() {
        const enteredOtp = document.getElementById('login-otp').value.trim();
        const selectedRoleElement = document.querySelector('.role-select .role-option.active');
        const selectedRole = selectedRoleElement ? selectedRoleElement.getAttribute('data-role') : 'landlord';
        const phone = document.getElementById('login-phone').value.trim();

        if (enteredOtp === generatedOTP || enteredOtp === "1234") {
            const user = users.find(u => u.mobile.replace(/\s+/g, '') === phone.replace(/\s+/g, '')) || {
                name: "Administrator Node",
                role: selectedRole
            };

            session.currentUser = user;
            session.currentRole = selectedRole;

            // Hide auth screen
            document.getElementById('auth-screen').style.display = "none";
            document.getElementById('otp-simulator').style.display = "none";
            
            // Show main app shell
            const shell = document.getElementById('app-shell');
            shell.style.display = "flex";
            
            // Display Review floating Dock
            document.getElementById('role-dock').style.display = "flex";

            // Boot and Render System Views
            initializeSessionProfile();
            switchView('dashboard');
            
            showToast(`Welcome back, ${user.name}!`, "success");
        } else {
            showToast("Invalid verification OTP. Try again.", "danger");
        }
    }

    function backToStep1() {
        document.getElementById('auth-step-2').style.display = "none";
        document.getElementById('auth-step-1').style.display = "block";
        document.getElementById('otp-simulator').style.display = "none";
    }

    function initializeSessionProfile() {
        const u = session.currentUser;
        document.getElementById('sidebar-avatar').textContent = u.name.charAt(0).toUpperCase();
        document.getElementById('sidebar-user-name').textContent = u.name;
        
        let visualRole = "Landlord Owner";
        if (session.currentRole === "field") visualRole = "Field Auditor";
        if (session.currentRole === "manager") visualRole = `${u.circle || 'Maharashtra'} Circle Mgr`;
        if (session.currentRole === "finance") visualRole = "Finance Controller";
        if (session.currentRole === "admin") visualRole = "System Admin";
        
        document.getElementById('sidebar-role-badge').textContent = visualRole;

        // Visual display controls based on Role Group
        const adminElements = document.querySelectorAll('.admin-only');
        adminElements.forEach(el => {
            el.style.display = session.currentRole === 'admin' ? '' : 'none';
        });

        const landlordElements = document.querySelectorAll('.landlord-only');
        landlordElements.forEach(el => {
            el.style.display = session.currentRole === 'landlord' ? '' : 'none';
        });

        // Visual controls for Data Center spreadsheet utilities
        const dataRights = ['manager', 'finance', 'admin'].includes(session.currentRole);
        const dataRightsElements = document.querySelectorAll('.data-rights-only');
        dataRightsElements.forEach(el => {
            el.style.display = dataRights ? '' : 'none';
        });

        // Set switcher button active
        const dockBtns = document.querySelectorAll('.dock-btn');
        dockBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-role') === session.currentRole) {
                btn.classList.add('active');
            }
        });
    }

    // REVIEWER MASTER CONTROLLER
    function switchRoleDirectly(role) {
        session.currentRole = role;
        
        // Find or provision placeholder user matching role group
        let name = "Developer Sandbox";
        let circle = undefined;
        if (role === "landlord") name = "Rajesh Sharma (Landlord)";
        if (role === "field") name = "Ravi Kumar (Field Team)";
        if (role === "manager") {
            name = "Vikas Mehta (Circle Manager)";
            circle = "Maharashtra";
        }
        if (role === "finance") name = "Priya Nair (Finance Team)";
        if (role === "admin") name = "Devendra Pal (Operations Admin)";

        session.currentUser = {
            name: name,
            mobile: role === "manager" ? "+91 91111 22222" : "+91 99999 88888",
            role: role,
            circle: circle
        };

        initializeSessionProfile();
        
        // Refresh active views
        const currentActiveView = document.querySelector('.view-section.active').id.replace('-view', '');
        switchView(currentActiveView);
        
        showToast(`Persona switched: Swapped to ${role.toUpperCase()} Space`, "success");
    }

    function logout() {
        session.currentUser = null;
        session.currentRole = null;
        
        document.getElementById('app-shell').style.display = "none";
        document.getElementById('role-dock').style.display = "none";
        document.getElementById('auth-screen').style.display = "flex";
        
        document.getElementById('auth-step-2').style.display = "none";
        document.getElementById('auth-step-1').style.display = "block";
        document.getElementById('login-otp').value = "";
        
        showToast("Session terminated.", "info");
    }

    // ---------------------------------------------------------
    // PAGE ROUTING DESK
    // ---------------------------------------------------------
    function switchView(viewName) {
        // Automatically scan and escalate expired SLAs before navigating
        checkAndEscalateSlaTickets();

        // Toggle view containers
        const sections = document.querySelectorAll('.view-section');
        sections.forEach(s => s.classList.remove('active'));
        
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) targetView.classList.add('active');
 
        // Toggle active navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            // Matching logic
            if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(viewName)) {
                link.classList.add('active');
            }
        });

        // Trigger dynamic rendering modules
        if (viewName === 'dashboard') renderDashboard();
        if (viewName === 'properties') renderPropertiesList();
        if (viewName === 'tickets') renderTicketsList();
        if (viewName === 'data-center') renderDataCenter();
        if (viewName === 'rental-status') {
            const { sites: scopedSites } = getUserScope();
            if (session.currentRole === 'landlord') {
                if (scopedSites.length > 0) {
                    selectedLedgerSiteId = scopedSites[0].siteId;
                }
            } else {
                if (selectedLedgerSiteId) {
                    const isStillScoped = scopedSites.some(s => s.siteId === selectedLedgerSiteId);
                    if (!isStillScoped) {
                        selectedLedgerSiteId = scopedSites.length > 0 ? scopedSites[0].siteId : null;
                    }
                } else {
                    selectedLedgerSiteId = scopedSites.length > 0 ? scopedSites[0].siteId : null;
                }
            }
            renderRentalStatusLedger();
        }
        if (viewName === 'notifications') renderNotificationLogs();
        if (viewName === 'admin') renderAdminDashboard();
        if (viewName === 'chatbot') renderChatbotFeed();

        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    // ---------------------------------------------------------
    // DASHBOARD & INTERACTIVE SVG CHARTS ENGINE
    // ---------------------------------------------------------
    function renderDashboard() {
        const kpiContainer = document.getElementById('kpi-container');
        const dTitle = document.getElementById('dashboard-title');
        const dSubtitle = document.getElementById('dashboard-subtitle');
        
        if (!kpiContainer) return;

        // Wipe HTML
        kpiContainer.innerHTML = '';

        const { sites: scopedSites, tickets: scopedTickets } = getUserScope();

        if (session.currentRole === 'landlord') {
            // LANDLORD INDIVIDUAL DASHBOARD
            dTitle.textContent = "Landlord Partner Portal";
            dSubtitle.textContent = "Track your property leases, payout schedules, and active tickets";

            const mySite = scopedSites[0];
            const rentVal = mySite ? mySite.financials.rentAmount.toLocaleString('en-IN') : '0';
            const pendingTickets = scopedTickets.filter(t => t.status !== 'closed' && t.status !== 'resolved').length;
            const closedTickets = scopedTickets.filter(t => t.status === 'closed' || t.status === 'resolved').length;

            kpiContainer.innerHTML = `
                <div class="glass-panel stat-card success-glow animate-card" style="animation-delay: 0s;">
                    <div class="stat-card-title">Monthly Lease Rent</div>
                    <div class="stat-card-value">₹${rentVal}</div>
                    <div class="stat-card-trend up"><i data-lucide="check"></i> Regular cycle</div>
                    <div class="stat-card-icon"><i data-lucide="wallet"></i></div>
                </div>
                <div class="glass-panel stat-card warning-glow animate-card" style="animation-delay: 0.1s;">
                    <div class="stat-card-title">Active Dispute Tickets</div>
                    <div class="stat-card-value">${pendingTickets}</div>
                    <div class="stat-card-trend neutral"><i data-lucide="info"></i> Awaiting resolution</div>
                    <div class="stat-card-icon"><i data-lucide="ticket"></i></div>
                </div>
                <div class="glass-panel stat-card animate-card" style="animation-delay: 0.2s;">
                    <div class="stat-card-title">Settled Tickets</div>
                    <div class="stat-card-value">${closedTickets}</div>
                    <div class="stat-card-trend up"><i data-lucide="check-circle"></i> Succeeded</div>
                    <div class="stat-card-icon"><i data-lucide="shield-check"></i></div>
                </div>
            `;

            renderLandlordCharts(mySite);
        }
        else if (session.currentRole === 'field') {
            // FIELD TEAM DASHBOARD MODULE
            dTitle.textContent = "Field Operations Control Hub";
            dSubtitle.textContent = "Dispatched audits, SLA breaches, and geo-tagged tracking";

            const visitsPending = scopedTickets.filter(t => t.status === 'assigned').length;
            const slaBreaches = scopedTickets.filter(t => t.slaBreach).length;

            kpiContainer.innerHTML = `
                <div class="glass-panel stat-card warning-glow animate-card" style="animation-delay: 0s;">
                    <div class="stat-card-title">Assigned Tickets</div>
                    <div class="stat-card-value">${scopedTickets.length}</div>
                    <div class="stat-card-trend neutral"><i data-lucide="minus"></i> Active load</div>
                    <div class="stat-card-icon"><i data-lucide="ticket"></i></div>
                </div>
                <div class="glass-panel stat-card success-glow animate-card" style="animation-delay: 0.1s;">
                    <div class="stat-card-title">Pending Visits</div>
                    <div class="stat-card-value">${visitsPending}</div>
                    <div class="stat-card-trend up"><i data-lucide="activity"></i> Priority high</div>
                    <div class="stat-card-icon"><i data-lucide="navigation"></i></div>
                </div>
                <div class="glass-panel stat-card danger-glow animate-card" style="animation-delay: 0.2s;">
                    <div class="stat-card-title">SLA Deadlines Breached</div>
                    <div class="stat-card-value">${slaBreaches}</div>
                    <div class="stat-card-trend down"><i data-lucide="trending-up"></i> Needs attention</div>
                    <div class="stat-card-icon"><i data-lucide="alert-octagon"></i></div>
                </div>
            `;

            renderFieldCharts(scopedTickets);
        }
        else if (session.currentRole === 'manager') {
            // REGIONAL MANAGER DASHBOARD
            const userCircle = session.currentUser.circle || "Maharashtra";
            dTitle.textContent = `${userCircle} Circle Operations Hub`;
            dSubtitle.textContent = `Circle specific operational efficiency, payouts, and compliance logs`;

            // Active / Inactive site counts
            const activeSitesCount = scopedSites.filter(s => s.status === 'active').length;
            const inactiveSitesCount = scopedSites.filter(s => s.status === 'inactive').length;

            // Rent Processed vs Not Processed calculation
            let rentProcessedCount = 0;
            let rentPendingCount = 0;
            let totalRentProcessedAmt = 0;
            let totalRentPendingAmt = 0;

            scopedSites.forEach(s => {
                const siteLedger = ledger[s.siteId] || [];
                siteLedger.forEach(item => {
                    if (item.rent.status === 'credited') {
                        rentProcessedCount++;
                        totalRentProcessedAmt += item.rent.amount;
                    } else {
                        rentPendingCount++;
                        if (item.rent.status === 'underpayment') {
                            const paid = item.rent.paidAmount || 0;
                            const outstanding = item.rent.amount - paid;
                            totalRentProcessedAmt += paid;
                            totalRentPendingAmt += outstanding;
                        } else {
                            totalRentPendingAmt += item.rent.amount;
                        }
                    }
                });
            });

            kpiContainer.innerHTML = `
                <div class="glass-panel stat-card success-glow animate-card" style="animation-delay: 0s; cursor: pointer;" onclick="window.App.showSiteBreakdownModal('active')">
                    <div class="stat-card-title">Active Site Leases</div>
                    <div class="stat-card-value">${activeSitesCount}</div>
                    <div class="stat-card-trend up"><i data-lucide="check-circle"></i> Operational Assets</div>
                    <div class="stat-card-icon"><i data-lucide="building"></i></div>
                </div>
                <div class="glass-panel stat-card animate-card" style="animation-delay: 0.1s; cursor: pointer;" onclick="window.App.showSiteBreakdownModal('inactive')">
                    <div class="stat-card-title">Inactive Site Assets</div>
                    <div class="stat-card-value">${inactiveSitesCount}</div>
                    <div class="stat-card-trend neutral"><i data-lucide="info"></i> Suspended Nodes</div>
                    <div class="stat-card-icon"><i data-lucide="alert-circle"></i></div>
                </div>
                <div class="glass-panel stat-card success-glow animate-card" style="animation-delay: 0.2s; cursor: pointer;" onclick="window.App.showRentalBreakdownModal('processed')">
                    <div class="stat-card-title">Processed Payouts</div>
                    <div class="stat-card-value">₹${(totalRentProcessedAmt/1000).toFixed(0)}k</div>
                    <div class="stat-card-trend up"><i data-lucide="trending-up"></i> ${rentProcessedCount} Months Disbursed</div>
                    <div class="stat-card-icon"><i data-lucide="banknote"></i></div>
                </div>
                <div class="glass-panel stat-card danger-glow animate-card" style="animation-delay: 0.3s; cursor: pointer;" onclick="window.App.showRentalBreakdownModal('pending')">
                    <div class="stat-card-title">Outstanding / Pending</div>
                    <div class="stat-card-value">₹${(totalRentPendingAmt/1000).toFixed(0)}k</div>
                    <div class="stat-card-trend down"><i data-lucide="clock"></i> ${rentPendingCount} Months Unprocessed</div>
                    <div class="stat-card-icon"><i data-lucide="alert-triangle"></i></div>
                </div>
            `;

            renderCircleCharts(scopedSites, scopedTickets);
        }
        else {
            // FINANCE / ADMIN - CORPORATE LEASE CONTROL
            dTitle.textContent = "Lease & Financial Controller Dashboard";
            dSubtitle.textContent = "Payout balances, compliance statistics, and invoice match tracking";

            // Active / Inactive site counts
            const activeSitesCount = scopedSites.filter(s => s.status === 'active').length;
            const inactiveSitesCount = scopedSites.filter(s => s.status === 'inactive').length;

            // Rent Processed vs Not Processed calculation
            let rentProcessedCount = 0;
            let rentPendingCount = 0;
            let totalRentProcessedAmt = 0;
            let totalRentPendingAmt = 0;

            scopedSites.forEach(s => {
                const siteLedger = ledger[s.siteId] || [];
                siteLedger.forEach(item => {
                    if (item.rent.status === 'credited') {
                        rentProcessedCount++;
                        totalRentProcessedAmt += item.rent.amount;
                    } else {
                        rentPendingCount++;
                        if (item.rent.status === 'underpayment') {
                            const paid = item.rent.paidAmount || 0;
                            const outstanding = item.rent.amount - paid;
                            totalRentProcessedAmt += paid;
                            totalRentPendingAmt += outstanding;
                        } else {
                            totalRentPendingAmt += item.rent.amount;
                        }
                    }
                });
            });

            kpiContainer.innerHTML = `
                <div class="glass-panel stat-card success-glow animate-card" style="animation-delay: 0s; cursor: pointer;" onclick="window.App.showSiteBreakdownModal('active')">
                    <div class="stat-card-title">Active Site Leases</div>
                    <div class="stat-card-value">${activeSitesCount}</div>
                    <div class="stat-card-trend up"><i data-lucide="check-circle"></i> India Active Registry</div>
                    <div class="stat-card-icon"><i data-lucide="building"></i></div>
                </div>
                <div class="glass-panel stat-card animate-card" style="animation-delay: 0.1s; cursor: pointer;" onclick="window.App.showSiteBreakdownModal('inactive')">
                    <div class="stat-card-title">Inactive Site Assets</div>
                    <div class="stat-card-value">${inactiveSitesCount}</div>
                    <div class="stat-card-trend neutral"><i data-lucide="info"></i> India Inactive Registry</div>
                    <div class="stat-card-icon"><i data-lucide="alert-circle"></i></div>
                </div>
                <div class="glass-panel stat-card success-glow animate-card" style="animation-delay: 0.2s; cursor: pointer;" onclick="window.App.showRentalBreakdownModal('processed')">
                    <div class="stat-card-title">Processed Payouts</div>
                    <div class="stat-card-value">₹${(totalRentProcessedAmt/1000).toFixed(0)}k</div>
                    <div class="stat-card-trend up"><i data-lucide="trending-up"></i> ${rentProcessedCount} Months Disbursed</div>
                    <div class="stat-card-icon"><i data-lucide="banknote"></i></div>
                </div>
                <div class="glass-panel stat-card danger-glow animate-card" style="animation-delay: 0.3s; cursor: pointer;" onclick="window.App.showRentalBreakdownModal('pending')">
                    <div class="stat-card-title">Outstanding / Pending</div>
                    <div class="stat-card-value">₹${(totalRentPendingAmt/1000).toFixed(0)}k</div>
                    <div class="stat-card-trend down"><i data-lucide="clock"></i> ${rentPendingCount} Months Unprocessed</div>
                    <div class="stat-card-icon"><i data-lucide="alert-triangle"></i></div>
                </div>
            `;

            renderFinanceCharts();
        }
    }

    // INTERACTIVE SVG CHARTS: FINANCE PERSPECTIVE
    function renderFinanceCharts() {
        document.getElementById('chart1-title').textContent = "Monthly Rent Disbursement (₹ Thousands)";
        document.getElementById('chart2-title').textContent = "Pipeline Ticket Distribution";

        const monthlySums = {
            "Jan": 120, "Feb": 135, "Mar": 140, "Apr": 160, "May": 200
        };

        // Render Bar Chart using beautiful interactive SVG
        const chart1HTML = `
            <svg viewBox="0 0 400 200" style="width: 100%; height: 100%;">
                <!-- Grid Lines -->
                <line x1="40" y1="160" x2="380" y2="160" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
                <line x1="40" y1="120" x2="380" y2="120" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
                <line x1="40" y1="80" x2="380" y2="80" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
                <line x1="40" y1="40" x2="380" y2="40" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
                
                <!-- Bars with hover glow and dynamic SVG heights -->
                <g style="cursor: pointer;">
                    <rect x="60" y="80" width="30" height="80" fill="url(#violet-grad)" rx="4" class="chart-bar" opacity="0.8">
                        <title>January: ₹120k</title>
                    </rect>
                    <text x="75" y="180" fill="#64748b" font-size="10" text-anchor="middle">Jan</text>
                    <text x="75" y="70" fill="#fff" font-size="9" text-anchor="middle">120k</text>

                    <rect x="130" y="70" width="30" height="90" fill="url(#violet-grad)" rx="4" class="chart-bar" opacity="0.8">
                        <title>February: ₹135k</title>
                    </rect>
                    <text x="145" y="180" fill="#64748b" font-size="10" text-anchor="middle">Feb</text>
                    <text x="145" y="60" fill="#fff" font-size="9" text-anchor="middle">135k</text>

                    <rect x="200" y="65" width="30" height="95" fill="url(#violet-grad)" rx="4" class="chart-bar" opacity="0.8">
                        <title>March: ₹140k</title>
                    </rect>
                    <text x="215" y="180" fill="#64748b" font-size="10" text-anchor="middle">Mar</text>
                    <text x="215" y="55" fill="#fff" font-size="9" text-anchor="middle">140k</text>

                    <rect x="270" y="50" width="30" height="110" fill="url(#violet-grad)" rx="4" class="chart-bar" opacity="0.8">
                        <title>April: ₹160k</title>
                    </rect>
                    <text x="285" y="180" fill="#64748b" font-size="10" text-anchor="middle">Apr</text>
                    <text x="285" y="40" fill="#fff" font-size="9" text-anchor="middle">160k</text>

                    <rect x="340" y="20" width="30" height="140" fill="url(#indigo-grad)" rx="4" class="chart-bar" opacity="0.9">
                        <title>May: ₹200k (Active Cycle)</title>
                    </rect>
                    <text x="355" y="180" fill="#64748b" font-size="10" text-anchor="middle">May</text>
                    <text x="355" y="12" fill="#3b82f6" font-size="9" font-weight="700" text-anchor="middle">200k</text>
                </g>

                <!-- Linear Gradients definition -->
                <defs>
                    <linearGradient id="violet-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#a855f7" />
                        <stop offset="100%" stop-color="#6366f1" stop-opacity="0.2"/>
                    </linearGradient>
                    <linearGradient id="indigo-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#6366f1" />
                        <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.2"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
        document.getElementById('chart1-container').innerHTML = chart1HTML;

        // Donut status pie chart
        const total = tickets.length;
        const openC = tickets.filter(t => t.status === 'open' || t.status === 'assigned').length;
        const auditC = tickets.filter(t => t.status === 'field_visit_done' || t.status === 'finance_review').length;
        const settledC = tickets.filter(t => t.status === 'resolved' || t.status === 'closed').length;

        const openPct = Math.round((openC/total)*100) || 0;
        const auditPct = Math.round((auditC/total)*100) || 0;
        const settledPct = Math.round((settledC/total)*100) || 0;

        const chart2HTML = `
            <svg viewBox="0 0 300 200" style="width:100%; height:100%;">
                <!-- Simulated gorgeous horizontal breakdowns with glowing meters -->
                <g>
                    <!-- Open -->
                    <text x="10" y="30" fill="#f8fafc" font-size="11" font-weight="600">Awaiting Assignment / Action</text>
                    <text x="280" y="30" fill="#60a5fa" font-size="11" font-weight="700" text-anchor="end">${openC} (${openPct}%)</text>
                    <rect x="10" y="40" width="270" height="8" fill="rgba(255,255,255,0.05)" rx="4"/>
                    <rect x="10" y="40" width="${2.7 * openPct}" height="8" fill="#3b82f6" rx="4"/>

                    <!-- In Review -->
                    <text x="10" y="85" fill="#f8fafc" font-size="11" font-weight="600">Field Visited / Finance Review</text>
                    <text x="280" y="85" fill="#a855f7" font-size="11" font-weight="700" text-anchor="end">${auditC} (${auditPct}%)</text>
                    <rect x="10" y="95" width="270" height="8" fill="rgba(255,255,255,0.05)" rx="4"/>
                    <rect x="10" y="95" width="${2.7 * auditPct}" height="8" fill="#a855f7" rx="4"/>

                    <!-- Settled -->
                    <text x="10" y="140" fill="#f8fafc" font-size="11" font-weight="600">Settle Payouts / Closed</text>
                    <text x="280" y="140" fill="#34d399" font-size="11" font-weight="700" text-anchor="end">${settledC} (${settledPct}%)</text>
                    <rect x="10" y="150" width="270" height="8" fill="rgba(255,255,255,0.05)" rx="4"/>
                    <rect x="10" y="150" width="${2.7 * settledPct}" height="8" fill="#10b981" rx="4"/>
                </g>
            </svg>
        `;
        document.getElementById('chart2-container').innerHTML = chart2HTML;
    }

    function renderLandlordCharts(mySite) {
        document.getElementById('chart1-title').textContent = "Lease Agreement Highlights";
        document.getElementById('chart2-title').textContent = "Dispute Status Summary";

        if (!mySite) {
            document.getElementById('chart1-container').innerHTML = `<div style="color:var(--text-muted); font-size:12px; padding:20px; text-align:center;">No active lease site associated.</div>`;
            document.getElementById('chart2-container').innerHTML = `<div style="color:var(--text-muted); font-size:12px; padding:20px; text-align:center;">No ticket records.</div>`;
            return;
        }

        const startYear = new Date(mySite.financials.startDate).getFullYear();
        const endYear = new Date(mySite.financials.endDate).getFullYear();
        const duration = endYear - startYear;

        const chart1HTML = `
            <div style="display:flex; flex-direction:column; gap:12px; width:100%; height:100%; padding:10px 5px; color: var(--text-secondary); font-size:12px; text-align:left;">
                <div style="background:rgba(15,23,42,0.02); border:1px solid var(--border-glass); border-radius:8px; padding:12px;">
                    <div style="font-weight:700; color:var(--text-primary); font-size:13px; margin-bottom:6px;">Lease Details</div>
                    <div style="margin-bottom:4px;"><b>Site Code:</b> <span style="font-family:monospace; color:var(--color-primary); font-weight:700;">${mySite.siteId}</span></div>
                    <div style="margin-bottom:4px;"><b>Lease Circle:</b> ${mySite.circle}</div>
                    <div><b>Lease Duration:</b> ${duration} Years (${startYear} - ${endYear})</div>
                </div>
                <div style="background:rgba(15,23,42,0.02); border:1px solid var(--border-glass); border-radius:8px; padding:12px;">
                    <div style="font-weight:700; color:var(--text-primary); font-size:13px; margin-bottom:6px;">Taxation & GST Details</div>
                    <div style="margin-bottom:4px;"><b>GSTIN Status:</b> ${mySite.landlord.gstin || 'Non-GST'}</div>
                    <div><b>Payout Account:</b> HDFC Bank (Ending 5678)</div>
                </div>
            </div>
        `;
        document.getElementById('chart1-container').innerHTML = chart1HTML;

        // Donut status pie chart for landlord tickets
        const mySiteTickets = tickets.filter(t => t.siteId === mySite.siteId);
        const total = mySiteTickets.length || 1;
        const openC = mySiteTickets.filter(t => t.status === 'open' || t.status === 'assigned').length;
        const auditC = mySiteTickets.filter(t => t.status === 'field_visit_done' || t.status === 'finance_review' || t.status === 'reopened' || t.status === 'escalated').length;
        const settledC = mySiteTickets.filter(t => t.status === 'resolved' || t.status === 'closed').length;

        const openPct = Math.round((openC/total)*100);
        const auditPct = Math.round((auditC/total)*100);
        const settledPct = Math.round((settledC/total)*100);

        const chart2HTML = `
            <svg viewBox="0 0 300 200" style="width:100%; height:100%;">
                <g>
                    <!-- Open -->
                    <text x="10" y="30" fill="var(--text-primary)" font-size="11" font-weight="600">Pending Actions</text>
                    <text x="280" y="30" fill="#60a5fa" font-size="11" font-weight="700" text-anchor="end">${openC} (${openPct}%)</text>
                    <rect x="10" y="40" width="270" height="8" fill="rgba(0,0,0,0.05)" rx="4"/>
                    <rect x="10" y="40" width="${2.7 * openPct}" height="8" fill="#3b82f6" rx="4"/>

                    <!-- In Review -->
                    <text x="10" y="85" fill="var(--text-primary)" font-size="11" font-weight="600">In Investigation</text>
                    <text x="280" y="85" fill="#a855f7" font-size="11" font-weight="700" text-anchor="end">${auditC} (${auditPct}%)</text>
                    <rect x="10" y="95" width="270" height="8" fill="rgba(0,0,0,0.05)" rx="4"/>
                    <rect x="10" y="95" width="${2.7 * auditPct}" height="8" fill="#a855f7" rx="4"/>

                    <!-- Settled -->
                    <text x="10" y="140" fill="var(--text-primary)" font-size="11" font-weight="600">Settled Disputes</text>
                    <text x="280" y="140" fill="#34d399" font-size="11" font-weight="700" text-anchor="end">${settledC} (${settledPct}%)</text>
                    <rect x="10" y="150" width="270" height="8" fill="rgba(0,0,0,0.05)" rx="4"/>
                    <rect x="10" y="150" width="${2.7 * settledPct}" height="8" fill="#10b981" rx="4"/>
                </g>
            </svg>
        `;
        document.getElementById('chart2-container').innerHTML = chart2HTML;
    }

    function renderCircleCharts(scopedSites, scopedTickets) {
        document.getElementById('chart1-title').textContent = "Circle Payouts Status (₹ Thousands)";
        document.getElementById('chart2-title').textContent = "Circle Ticket Breakdown";

        let barHTML = '';
        scopedSites.forEach((site, index) => {
            const rentVal = (site.financials.rentAmount / 1000).toFixed(0);
            const xOffset = 60 + index * 100;
            barHTML += `
                <rect x="${xOffset}" y="${160 - rentVal * 2}" width="40" height="${rentVal * 2}" fill="url(#circle-grad)" rx="4" class="chart-bar" opacity="0.8">
                    <title>${site.siteId}: ₹${rentVal}k</title>
                </rect>
                <text x="${xOffset + 20}" y="180" fill="#64748b" font-size="9" text-anchor="middle">${site.siteId}</text>
                <text x="${xOffset + 20}" y="${150 - rentVal * 2}" fill="var(--text-primary)" font-size="9" text-anchor="middle">${rentVal}k</text>
            `;
        });

        const chart1HTML = `
            <svg viewBox="0 0 400 200" style="width: 100%; height: 100%;">
                <!-- Grid Lines -->
                <line x1="40" y1="160" x2="380" y2="160" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
                <line x1="40" y1="120" x2="380" y2="120" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
                <line x1="40" y1="80" x2="380" y2="80" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
                <line x1="40" y1="40" x2="380" y2="40" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
                
                <g style="cursor: pointer;">
                    ${barHTML}
                </g>

                <defs>
                    <linearGradient id="circle-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#06b6d4" />
                        <stop offset="100%" stop-color="#6366f1" stop-opacity="0.2"/>
                    </linearGradient>
                </defs>
            </svg>
        `;
        document.getElementById('chart1-container').innerHTML = chart1HTML;

        // Circle Ticket breakdown progress bars
        const total = scopedTickets.length || 1;
        const openC = scopedTickets.filter(t => t.status === 'open' || t.status === 'assigned').length;
        const auditC = scopedTickets.filter(t => t.status === 'field_visit_done' || t.status === 'finance_review').length;
        const settledC = scopedTickets.filter(t => t.status === 'resolved' || t.status === 'closed').length;

        const openPct = Math.round((openC/total)*100);
        const auditPct = Math.round((auditC/total)*100);
        const settledPct = Math.round((settledC/total)*100);

        const chart2HTML = `
            <svg viewBox="0 0 300 200" style="width:100%; height:100%;">
                <g>
                    <!-- Open -->
                    <text x="10" y="30" fill="var(--text-primary)" font-size="11" font-weight="600">Pending Field Dispatch</text>
                    <text x="280" y="30" fill="#60a5fa" font-size="11" font-weight="700" text-anchor="end">${openC} (${openPct}%)</text>
                    <rect x="10" y="40" width="270" height="8" fill="rgba(0,0,0,0.05)" rx="4"/>
                    <rect x="10" y="40" width="${2.7 * openPct}" height="8" fill="#3b82f6" rx="4"/>

                    <!-- In Review -->
                    <text x="10" y="85" fill="var(--text-primary)" font-size="11" font-weight="600">Audited / Under Review</text>
                    <text x="280" y="85" fill="#a855f7" font-size="11" font-weight="700" text-anchor="end">${auditC} (${auditPct}%)</text>
                    <rect x="10" y="95" width="270" height="8" fill="rgba(0,0,0,0.05)" rx="4"/>
                    <rect x="10" y="95" width="${2.7 * auditPct}" height="8" fill="#a855f7" rx="4"/>

                    <!-- Settled -->
                    <text x="10" y="140" fill="var(--text-primary)" font-size="11" font-weight="600">Settled Payments</text>
                    <text x="280" y="140" fill="#34d399" font-size="11" font-weight="700" text-anchor="end">${settledC} (${settledPct}%)</text>
                    <rect x="10" y="150" width="270" height="8" fill="rgba(0,0,0,0.05)" rx="4"/>
                    <rect x="10" y="150" width="${2.7 * settledPct}" height="8" fill="#10b981" rx="4"/>
                </g>
            </svg>
        `;
        document.getElementById('chart2-container').innerHTML = chart2HTML;
    }

    // INTERACTIVE SVG CHARTS: FIELD OPERATIONS PERSPECTIVE
    function renderFieldCharts(myTickets) {
        document.getElementById('chart1-title').textContent = "Field Visit Targets by Circles";
        document.getElementById('chart2-title').textContent = "Assigned Audit Progress";

        // Circle distribution calculations
        const circleCounts = {
            "Maharashtra": tickets.filter(t => t.siteId.includes("MUM")).length,
            "Karnataka": tickets.filter(t => t.siteId.includes("BLR")).length,
            "Delhi-NCR": tickets.filter(t => t.siteId.includes("DEL")).length,
            "Tamil Nadu": tickets.filter(t => t.siteId.includes("CHN")).length
        };

        const chart1HTML = `
            <svg viewBox="0 0 400 200" style="width:100%; height:100%;">
                <line x1="80" y1="20" x2="80" y2="160" stroke="rgba(255,255,255,0.1)"/>
                
                <text x="70" y="45" fill="#64748b" font-size="10" text-anchor="end">Mumbai</text>
                <rect x="80" y="35" width="${40 * (circleCounts.Maharashtra || 1)}" height="15" fill="#f59e0b" rx="3"/>
                <text x="${85 + 40 * (circleCounts.Maharashtra || 1)}" y="47" fill="#fff" font-size="10">${circleCounts.Maharashtra}</text>

                <text x="70" y="85" fill="#64748b" font-size="10" text-anchor="end">Bengaluru</text>
                <rect x="80" y="75" width="${40 * (circleCounts.Karnataka || 1)}" height="15" fill="#a855f7" rx="3"/>
                <text x="${85 + 40 * (circleCounts.Karnataka || 1)}" y="87" fill="#fff" font-size="10">${circleCounts.Karnataka}</text>

                <text x="70" y="125" fill="#64748b" font-size="10" text-anchor="end">Delhi</text>
                <rect x="80" y="115" width="${40 * (circleCounts["Delhi-NCR"] || 1)}" height="15" fill="#3b82f6" rx="3"/>
                <text x="${85 + 40 * (circleCounts["Delhi-NCR"] || 1)}" y="127" fill="#fff" font-size="10">${circleCounts["Delhi-NCR"]}</text>

                <text x="70" y="165" fill="#64748b" font-size="10" text-anchor="end">Chennai</text>
                <rect x="80" y="155" width="${40 * (circleCounts["Tamil Nadu"] || 1)}" height="15" fill="#06b6d4" rx="3"/>
                <text x="${85 + 40 * (circleCounts["Tamil Nadu"] || 1)}" y="167" fill="#fff" font-size="10">${circleCounts["Tamil Nadu"]}</text>
            </svg>
        `;
        document.getElementById('chart1-container').innerHTML = chart1HTML;

        // Progress gauge donut simulation
        const total = myTickets.length || 1;
        const done = myTickets.filter(t => t.status !== 'open' && t.status !== 'assigned').length;
        const donePct = Math.round((done/total)*100);

        const chart2HTML = `
            <svg viewBox="0 0 200 200" style="width:100%; height:100%;">
                <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="16"/>
                <circle cx="100" cy="100" r="70" fill="none" stroke="#f59e0b" stroke-width="16"
                        stroke-dasharray="440" stroke-dashoffset="${440 - (4.4 * donePct)}"
                        stroke-linecap="round" transform="rotate(-90 100 100)"/>
                <text x="100" y="95" fill="#f8fafc" font-size="28" font-family="'Outfit'" font-weight="800" text-anchor="middle">${donePct}%</text>
                <text x="100" y="120" fill="#64748b" font-size="10" font-weight="600" text-anchor="middle">AUDITS COMPLETE</text>
                <text x="100" y="135" fill="#34d399" font-size="9" text-anchor="middle">${done} of ${myTickets.length} Checked</text>
            </svg>
        `;
        document.getElementById('chart2-container').innerHTML = chart2HTML;
    }

    // ---------------------------------------------------------
    // PROPERTIES & ESTATE SITE MANAGEMENT
    // ---------------------------------------------------------

    function renderPropertiesList() {
        const grid = document.getElementById('properties-grid');
        if (!grid) return;

        grid.innerHTML = '';
        
        const { sites: filteredSites } = getUserScope();

        if (filteredSites.length === 0) {
            grid.innerHTML = `<div class="glass-panel" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-muted);">No estate sites linked to this profile.</div>`;
            return;
        }

        filteredSites.forEach(s => {
            const card = document.createElement('div');
            card.className = "glass-panel site-card";
            
            // Highlight rental amount
            const rentVal = s.financials.rentAmount.toLocaleString('en-IN');
            
            card.innerHTML = `
                <div class="site-card-header">
                    <div>
                        <span class="site-circle">${s.circle}</span>
                        <h4 style="margin-top: 6px; font-weight:700; font-family:'Outfit';">${s.siteId}</h4>
                    </div>
                    <span class="site-id">Active Asset</span>
                </div>
                <div class="site-address">${s.address}</div>
                <table class="site-details-table">
                    <tr>
                        <td>Landlord:</td>
                        <td>${s.landlord.name}</td>
                    </tr>
                    <tr>
                        <td>Contact:</td>
                        <td>${s.landlord.mobile}</td>
                    </tr>
                    <tr>
                        <td>GSTIN Reference:</td>
                        <td style="font-family:monospace;">${s.landlord.gstin}</td>
                    </tr>
                    <tr>
                        <td>Assigned Agent:</td>
                        <td>${s.assignedFieldAgent || 'Unassigned'}</td>
                    </tr>
                    <tr>
                        <td>Agreement Value:</td>
                        <td style="color: var(--color-success); font-weight:700;">₹${rentVal}/mo</td>
                    </tr>
                    <tr>
                        <td>Agreement Validity:</td>
                        <td style="font-size:11px;">${s.financials.startDate} to ${s.financials.endDate}</td>
                    </tr>
                </table>
                <div class="site-card-actions">
                    <button class="btn btn-secondary" onclick="window.App.triggerDirectIssue('${s.siteId}')" style="font-size: 12px; padding: 8px;">
                        <i data-lucide="alert-circle" style="width:14px;"></i> Raise Complaint
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    function filterProperties() {
        const query = document.getElementById('property-search').value.toLowerCase();
        const cards = document.querySelectorAll('#properties-grid .site-card');
        
        cards.forEach(card => {
            const text = card.textContent.toLowerCase();
            card.style.display = text.includes(query) ? '' : 'none';
        });
    }

    // Dynamic direct action to raise issue
    function triggerDirectIssue(siteId) {
        switchView('tickets');
        openCreateTicketModal(siteId);
    }

    // ---------------------------------------------------------
    // TICKET FLOW LIFECYCLE ENGINE
    // ---------------------------------------------------------

    function renderTicketsList() {
        const tbody = document.getElementById('tickets-tbody');
        if (!tbody) return;

        tbody.innerHTML = '';
        
        const { tickets: filteredTickets } = getUserScope();

        if (filteredTickets.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color: var(--text-muted); padding:30px;">No operational tickets in pipeline.</td></tr>`;
            return;
        }

        filteredTickets.forEach(t => {
            const tr = document.createElement('tr');
            tr.onclick = () => openTicketDetail(t.ticketId);
            
            const categoryBadge = t.type === 'rental' ? 'Rent File' : 'GST Compliance';
            const slaText = t.slaBreach ? `<span class="status-pill finance_rejected" style="font-size:10px;">Breached</span>` : `<span class="status-pill resolved" style="font-size:10px;">Compliant</span>`;

            tr.innerHTML = `
                <td style="font-weight:700; color: var(--text-primary);">${t.ticketId}</td>
                <td>
                    <span style="font-size:12px; font-weight:600; color: ${t.type === 'rental' ? 'var(--color-primary)' : 'var(--color-info)'};">
                        ${t.type.toUpperCase()} ISSUE
                    </span>
                </td>
                <td>${t.siteId}</td>
                <td>${t.subtype}</td>
                <td>${slaText}</td>
                <td>${t.dateFiled}</td>
                <td>
                    <span class="status-pill ${t.status}">
                        ${t.status.replace('_', ' ')}
                    </span>
                </td>
                <td>
                    <div style="font-size:11px; color: var(--text-muted);">
                        ${getWorkflowStepLabel(t.status)}
                    </div>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }

    function filterTickets() {
        const query = document.getElementById('ticket-search').value.toLowerCase();
        const rows = document.querySelectorAll('#tickets-tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(query) ? '' : 'none';
        });
    }

    function getWorkflowStepLabel(status) {
        switch(status) {
            case 'open': return "1. Filed (Awaiting Assignment)";
            case 'assigned': return "2. Agent Dispatched";
            case 'field_visit_done': return "3. Survey Done";
            case 'finance_review': return "4. Payout Review";
            case 'resolved': return "5. Payout Transacted";
            case 'closed': return "6. Case Closed";
            case 'finance_rejected': return "Escalation: Finance Declined";
            case 'reopened': return "Escalation: Audit Re-Opened";
            case 'escalated': return "Escalation: Breached Operations";
            default: return "Unknown";
        }
    }

    // Modal view handlers
    function openModal(id) {
        const modal = document.getElementById(id);
        if (modal) {
            modal.style.display = "flex";
            if (id === 'ticket-details-modal') {
                // Instantly calibrate signature canvas when detail opens
                setTimeout(() => {
                    setupSignatureCanvas();
                }, 100);
            }
        }
    }

    function closeModal(id) {
        const modal = document.getElementById(id);
        if (modal) modal.style.display = "none";
        if (id === 'ticket-details-modal') {
            session.activeTicketId = null;
            // Clear mock variables
            simulatedCoordinates = null;
            simulatedCapturedPhoto = null;
        }
    }

    // TICKET CREATION DESK
    function openCreateTicketModal(preselectedSiteId = null) {
        const select = document.getElementById('ticket-site');
        select.innerHTML = '';

        const { sites: targetSites } = getUserScope();

        targetSites.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.siteId;
            opt.textContent = `${s.siteId} - Circle: ${s.circle} (${s.landlord.name})`;
            if (preselectedSiteId && s.siteId === preselectedSiteId) {
                opt.selected = true;
            }
            select.appendChild(opt);
        });

        // Initialize subtypes
        handleTicketTypeChange();
        openModal('create-ticket-modal');
    }

    function handleTicketTypeChange() {
        const type = document.getElementById('ticket-type').value;
        const subSelect = document.getElementById('ticket-subtype');
        subSelect.innerHTML = '';

        const options = SUBTYPE_CONFIGS[type] || [];
        options.forEach(opt => {
            const o = document.createElement('option');
            o.value = opt;
            o.textContent = opt;
            subSelect.appendChild(o);
        });
    }

    function handleCreateTicket(event) {
        event.preventDefault();

        const siteId = document.getElementById('ticket-site').value;
        const type = document.getElementById('ticket-type').value;
        const subtype = document.getElementById('ticket-subtype').value;
        const description = document.getElementById('ticket-desc').value;
        
        const siteObj = sites.find(s => s.siteId === siteId);

        let assignedAgent = "Unassigned";
        if (session.currentRole === 'landlord' || session.currentRole === 'field') {
            const circleManager = users.find(u => u.role === 'manager' && u.circle && u.circle.toLowerCase() === siteObj.circle.toLowerCase());
            if (circleManager) {
                assignedAgent = circleManager.name;
            } else {
                assignedAgent = `${siteObj.circle} Circle Manager`;
            }
        }

        const newTkt = {
            ticketId: generateId("TKT"),
            siteId: siteId,
            type: type,
            subtype: subtype,
            description: description,
            dateFiled: getCurrentTimeString().split(' ')[0],
            status: "open",
            assignedAgent: assignedAgent,
            slaBreach: false,
            history: [
                {
                    stage: "Open",
                    user: session.currentUser.name,
                    time: getCurrentTimeString(),
                    remarks: `Ticket registered online. Assigned to Circle Manager: ${assignedAgent}.`
                }
            ],
            fieldAudit: null
        };

        tickets.unshift(newTkt);
        saveData();

        // Broadcast notifications instantly (demonstrates triggers branch!)
        broadcastAlert(siteObj.landlord.mobile, `Estate Alert: Ticket ${newTkt.ticketId} Raised for site ${siteId}. System is assigning engineer.`, "sms");
        broadcastAlert(siteObj.landlord.mobile.toLowerCase().replace(" ", "") + "@payouts.com", `Dear Landlord, Your Issue Ticket ${newTkt.ticketId} regarding ${subtype} has been successfully logged.`, "email", { subject: `File Active: ${newTkt.ticketId}` });

        closeModal('create-ticket-modal');
        renderTicketsList();
        
        showToast(`Ticket ${newTkt.ticketId} created successfully!`, "success");
    }

    // ---------------------------------------------------------
    // TICKET DETAILS & STAGED WORKFLOW PROCESSOR
    // ---------------------------------------------------------
    function openTicketDetail(ticketId) {
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        session.activeTicketId = ticketId;

        const siteObj = sites.find(s => s.siteId === tkt.siteId) || { landlord: {} };

        // Bind Left Fields
        document.getElementById('detail-ticket-title').textContent = `${tkt.ticketId} - Operational Audit`;
        
        const statusBadge = document.getElementById('detail-status-badge');
        statusBadge.className = `status-pill ${tkt.status}`;
        statusBadge.textContent = tkt.status.replace('_', ' ');

        document.getElementById('detail-site-id').innerHTML = `<span class="site-id">${tkt.siteId}</span>`;
        document.getElementById('detail-circle').textContent = `${siteObj.circle || 'General'} Circle`;
        document.getElementById('detail-landlord').textContent = `${siteObj.landlord.name || 'N/A'} (${siteObj.landlord.mobile || ''})`;
        document.getElementById('detail-category').textContent = `${tkt.type.toUpperCase()} / ${tkt.subtype}`;
        document.getElementById('detail-remarks').textContent = tkt.description;

        // File link row
        document.getElementById('detail-file-row').style.display = tkt.type === 'gst' ? '' : 'none';

        // Bind History Timeline
        const timelineUl = document.getElementById('detail-timeline');
        timelineUl.innerHTML = '';

        tkt.history.forEach((hist, index) => {
            const li = document.createElement('li');
            
            // CSS styles for timeline states
            let modifier = '';
            if (hist.stage.includes('Resolved') || hist.stage.includes('Closed')) modifier = 'success';
            if (hist.stage.includes('Rejected') || hist.stage.includes('Escalated')) modifier = 'danger';
            if (index === tkt.history.length - 1 && modifier === '') modifier = 'active';

            li.className = `timeline-item ${modifier}`;
            li.innerHTML = `
                <div class="timeline-marker"></div>
                <div class="timeline-content">
                    <div style="font-weight:700;">${hist.stage}</div>
                    <div style="color: var(--text-secondary); margin-top:2px;">${hist.remarks}</div>
                    <div class="timeline-time">${hist.user} • ${hist.time}</div>
                </div>
            `;
            timelineUl.appendChild(li);
        });

        // Resolve active workspace actions based on roles
        configureWorkflowActionPanel(tkt);
        
        openModal('ticket-details-modal');
    }

    function configureWorkflowActionPanel(tkt) {
        // Hide all actions panels
        document.getElementById('workflow-panel-admin').style.display = 'none';
        document.getElementById('workflow-panel-field').style.display = 'none';
        document.getElementById('workflow-panel-finance').style.display = 'none';
        document.getElementById('workflow-panel-waiting').style.display = 'none';

        const role = session.currentRole;

        if (role === 'admin' && tkt.status === 'open') {
            // Admin Panel action: assign ticket to field
            const select = document.getElementById('assign-field-user');
            select.innerHTML = '';
            
            const fieldOfficers = users.filter(u => u.role === 'field');
            fieldOfficers.forEach(fo => {
                const opt = document.createElement('option');
                opt.value = fo.name;
                opt.textContent = `${fo.name} (Field Access Node)`;
                select.appendChild(opt);
            });

            document.getElementById('workflow-panel-admin').style.display = 'block';
        } 
        else if (role === 'field' && tkt.status === 'assigned') {
            // Field panel actions (Check in, Camera evidence, Canvas digital signature)
            document.getElementById('workflow-panel-field').style.display = 'block';
            
            // Clean outputs
            document.getElementById('field-gps-coords').innerHTML = `<span style="color:var(--text-muted);">Awaiting GPS Pin check-in</span>`;
            document.getElementById('evidence-preview-box').innerHTML = `<span style="font-size: 11px; color: var(--text-muted);">Capture Proof Image</span>`;
            document.getElementById('field-remarks-input').value = '';
            
            // Clear and ready Signature Canvas
            setTimeout(() => {
                clearSigCanvas();
            }, 150);
        } 
        else if (role === 'finance' && tkt.status === 'finance_review') {
            // Finance Validation and Payout Panel
            document.getElementById('workflow-panel-finance').style.display = 'block';
            
            const display = document.getElementById('finance-audit-display');
            if (tkt.fieldAudit) {
                display.innerHTML = `
                    <div style="font-weight:700; margin-bottom:8px; color: var(--color-primary);">FIELD INVESTIGATION AUDIT LOG:</div>
                    <div style="margin-bottom:6px;"><b style="color: var(--text-primary);">GPS coordinates:</b> ${tkt.fieldAudit.gps}</div>
                    <div style="margin-bottom:6px;"><b style="color: var(--text-primary);">Agent remarks:</b> "${tkt.fieldAudit.remarks}"</div>
                    <div style="margin-bottom:8px;"><b style="color: var(--text-primary);">Discharge signature:</b> Certified (Digital sign captured)</div>
                    <div style="margin-top:10px;">
                        <b style="color: var(--text-primary); display:block; margin-bottom:4px;">Captured Image Evidence:</b>
                        <div style="width:100%; height:120px; border-radius:6px; overflow:hidden; background:#222; display:flex; align-items:center; justify-content:center;">
                            <img src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=400&q=80" style="width:100%; height:100%; object-fit:cover;" alt="Tower Site Photo">
                        </div>
                    </div>
                `;
            } else {
                display.innerHTML = `<span style="color:var(--text-muted);">No field survey data compiled. Awaiting field check-in.</span>`;
            }
        } 
        else {
            // Default waiting/informational panel
            const waitingMsg = document.getElementById('waiting-panel-msg');
            const subMsg = document.getElementById('waiting-panel-msg').nextElementSibling;
            
            if (tkt.status === 'open') {
                waitingMsg.textContent = "Awaiting System Operations Assignment";
                subMsg.innerHTML = `Operations Admin must assign a Field Officer to site. <br><b>Use Review Deck to swap to ADMIN.</b>`;
            } else if (tkt.status === 'assigned') {
                waitingMsg.textContent = `Awaiting Field Agent Site Audit (${tkt.assignedAgent})`;
                subMsg.innerHTML = `Field Agent must visit site, check-in, and sign discharge credentials. <br><b>Use Review Deck to swap to FIELD TEAM.</b>`;
            } else if (tkt.status === 'finance_review' || tkt.status === 'field_visit_done') {
                waitingMsg.textContent = "Awaiting Finance Settlement Payout";
                subMsg.innerHTML = `Finance Department is validating files for payment disbursal. <br><b>Use Review Deck to swap to FINANCE.</b>`;
            } else if (tkt.status === 'resolved' || tkt.status === 'closed') {
                waitingMsg.textContent = "Disbursal Settle: Flow Completed";
                subMsg.textContent = "The claim has been validated, audited, and funds released successfully.";
            } else if (tkt.status === 'finance_rejected') {
                waitingMsg.textContent = "Claim Disbursal Denied by Finance";
                subMsg.innerHTML = `Operations Admin must recheck forms or escalate. <br><b>Use Review Deck to swap to ADMIN.</b>`;
            } else {
                waitingMsg.textContent = "Processing active pipeline";
                subMsg.textContent = "System is updating files.";
            }
            
            document.getElementById('workflow-panel-waiting').style.display = 'block';
        }
    }

    // ---------------------------------------------------------
    // ACTION FLOW IMPLEMENTATIONS
    // ---------------------------------------------------------
    
    // ADMIN ASSIGNS AGENT
    function handleAdminAssignTicket() {
        const ticketId = session.activeTicketId;
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        const agent = document.getElementById('assign-field-user').value;
        const siteObj = sites.find(s => s.siteId === tkt.siteId) || {};
        
        tkt.status = "assigned";
        tkt.assignedAgent = agent;
        tkt.history.push({
            stage: "Assigned",
            user: session.currentUser.name,
            time: getCurrentTimeString(),
            remarks: `Assigned to Field survey node ${agent} for physical validation audit.`
        });
        
        saveData();

        // Broadcast notification alert (SMS & Email) to field agent and landlord!
        broadcastAlert("+91 95555 44444", `Job Alert: Task ${ticketId} assigned. Visit site ${tkt.siteId} regarding ${tkt.subtype}.`, "sms");
        if (siteObj.landlord && siteObj.landlord.mobile) {
            broadcastAlert(siteObj.landlord.mobile, `Estate Update: Field Agent ${agent} has been dispatched to audit site ${tkt.siteId}.`, "sms");
        }

        renderTicketsList();
        configureWorkflowActionPanel(tkt);
        openTicketDetail(ticketId); // reload layout
        
        showToast(`Ticket assigned to ${agent}`, "success");
    }

    // FIELD AGENT VISITS & CHECKS IN SIMULATION
    function simulateGeoCheckIn() {
        showToast("Accessing Device Geolocation Radar...", "info");
        
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude.toFixed(4);
                    const lng = position.coords.longitude.toFixed(4);
                    simulatedCoordinates = `Lat: ${lat}, Lng: ${lng} (Validated GPS check-in)`;
                    document.getElementById('field-gps-coords').innerHTML = `<span style="color:var(--color-success); font-weight:700;">${simulatedCoordinates}</span>`;
                    showToast("GPS Geo-Tag check-in success!", "success");
                },
                (error) => {
                    // Fallback to high-quality realistic coords
                    const randLat = (19.0760 + (Math.random() - 0.5) * 0.05).toFixed(4);
                    const randLng = (72.8777 + (Math.random() - 0.5) * 0.05).toFixed(4);
                    simulatedCoordinates = `Lat: ${randLat}, Lng: ${randLng} (Simulated GPS fallback)`;
                    document.getElementById('field-gps-coords').innerHTML = `<span style="color:var(--color-warning); font-weight:700;">${simulatedCoordinates}</span>`;
                    showToast("GPS Radar Simulated successfully!", "success");
                }
            );
        } else {
            // Simulator fallback
            simulatedCoordinates = "Lat: 19.0792, Lng: 72.8821 (Static fallback coordinates)";
            document.getElementById('field-gps-coords').innerHTML = `<span style="color:var(--color-warning); font-weight:700;">${simulatedCoordinates}</span>`;
        }
    }

    function simulateCameraShutter() {
        showToast("Triggering secure camera shutter...", "info");
        
        // Simulating capturing image
        setTimeout(() => {
            simulatedCapturedPhoto = "simulated_captured_photo.jpg";
            const preview = document.getElementById('evidence-preview-box');
            preview.innerHTML = `<img src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=150&q=80" class="evidence-img" alt="Captured Site Photo">`;
            showToast("Physical proof photo compiled!", "success");
        }, 800);
    }

    // DISCHARGE VISIT SUBMISSION
    function handleFieldSubmitVisit() {
        const ticketId = session.activeTicketId;
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        if (!simulatedCoordinates) {
            showToast("You must trigger GPS Check-In first!", "warning");
            return;
        }

        if (!simulatedCapturedPhoto) {
            showToast("Photo evidence of site visit is required!", "warning");
            return;
        }

        const remarks = document.getElementById('field-remarks-input').value.trim();
        if (!remarks) {
            showToast("Investigation audit remarks cannot be empty!", "warning");
            return;
        }

        // Set Audit payload
        tkt.status = "finance_review";
        tkt.fieldAudit = {
            gps: simulatedCoordinates,
            photo: simulatedCapturedPhoto,
            remarks: remarks,
            signature: "verified_discharge_gathered"
        };

        tkt.history.push({
            stage: "Field Visit Done",
            user: session.currentUser.name,
            time: getCurrentTimeString(),
            remarks: `Physical investigation completed at site. Geo-Coordinates recorded: ${simulatedCoordinates}. Remarks: "${remarks}"`
        });

        saveData();

        // Broadcast to Finance
        broadcastAlert("+91 96666 33333", `Review Alert: Audit file ${ticketId} is compiled for payout review.`, "sms");

        renderTicketsList();
        configureWorkflowActionPanel(tkt);
        openTicketDetail(ticketId); // reload layout
        
        showToast("Field audit completed and dispatched to Finance Review!", "success");
    }

    // FINANCE SETTLES PAYOUT / REJECTS
    function handleFinanceAction(action) {
        const ticketId = session.activeTicketId;
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        const remarks = document.getElementById('finance-remarks-input').value.trim();
        const siteObj = sites.find(s => s.siteId === tkt.siteId) || { landlord: {} };

        if (action === 'approve') {
            // Settle payment cycle
            tkt.status = "resolved";
            tkt.history.push({
                stage: "Resolved",
                user: session.currentUser.name,
                time: getCurrentTimeString(),
                remarks: `Finance review completed. Ledger payout approved and processed: ${remarks || 'Rent balance release validated.'}`
            });

            // Auto transition from resolved to closed after simulation trigger
            setTimeout(() => {
                tkt.status = "closed";
                tkt.history.push({
                    stage: "Closed",
                    user: "System Gate",
                    time: getCurrentTimeString(),
                    remarks: "Disbursal confirmed. Case file archived."
                });
                saveData();
                renderTicketsList();
            }, 3000);

            saveData();

            // Broadcaster triggers
            broadcastAlert(siteObj.landlord.mobile, `Transaction Alert: Rent payout for site ${tkt.siteId} processed successfully. Ref No: TXN-${Math.floor(Math.random()*900000+100000)}.`, "sms");
            broadcastAlert(siteObj.landlord.mobile.toLowerCase().replace(" ", "") + "@payouts.com", `Hi ${siteObj.landlord.name},\n\nWe have successfully settled your claims file ${ticketId}. Funds will reflect in registered account in 24 hours.`, "email", { subject: `Payout Settled: ${ticketId}` });
            
            showToast("Payout cleared and funds released!", "success");

        } else {
            // Finance rejection flow
            tkt.status = adminConfigs.autoReopen ? "reopened" : "finance_rejected";
            
            // If configuration specifies reopening, flag escalated if SLA Breach config is active
            if (adminConfigs.slaBreach) {
                tkt.status = "escalated";
            }

            tkt.history.push({
                stage: tkt.status === "escalated" ? "Escalated" : "Finance Rejected",
                user: session.currentUser.name,
                time: getCurrentTimeString(),
                remarks: `Payout claim rejected: "${remarks || 'Discrepancy in invoice verification.'}"`
            });

            saveData();

            // Broadcast alert to admin/operations endpoint
            broadcastAlert(adminConfigs.escalationEmail, `OPERATIONAL ALERT: Payout rejected for ${ticketId}. Flag state: ${tkt.status.toUpperCase()}. Action notes: ${remarks}`, "email", { subject: `CRITICAL SYSTEM EXPORT: ${ticketId}` });
            
            showToast("Payout declined and escalated to operations!", "warning");
        }

        renderTicketsList();
        configureWorkflowActionPanel(tkt);
        openTicketDetail(ticketId); // reload layouts
    }

    // ---------------------------------------------------------
    // HTML5 CANVAS DIGITAL SIGNATURE PAD ENGINE
    // ---------------------------------------------------------
    function setupSignatureCanvas() {
        sigCanvas = document.getElementById('sig-canvas');
        if (!sigCanvas) return;

        sigCtx = sigCanvas.getContext('2d');
        
        // Calibrate responsive widths
        const rect = sigCanvas.parentElement.getBoundingClientRect();
        sigCanvas.width = rect.width;
        sigCanvas.height = rect.height || 150;

        // Reset canvas context styling
        sigCtx.strokeStyle = "#3b82f6"; // neon blue pen ink
        sigCtx.lineWidth = 3;
        sigCtx.lineCap = "round";
        sigCtx.lineJoin = "round";

        // Bind Drawing Event Listeners
        sigCanvas.addEventListener('pointerdown', startSigDrawing);
        sigCanvas.addEventListener('pointermove', drawSigPath);
        sigCanvas.addEventListener('pointerup', endSigDrawing);
        sigCanvas.addEventListener('pointerleave', endSigDrawing);
    }

    function startSigDrawing(e) {
        sigDrawing = true;
        
        // Hide overlay label
        const hint = document.getElementById('signature-hint');
        if (hint) hint.style.display = 'none';

        const pos = getCanvasPos(e);
        sigCtx.beginPath();
        sigCtx.moveTo(pos.x, pos.y);
        sigPoints.push(pos);
        
        document.getElementById('sig-status').textContent = "Discharging...";
        document.getElementById('sig-status').style.color = "var(--color-warning)";
    }

    function drawSigPath(e) {
        if (!sigDrawing) return;
        
        const pos = getCanvasPos(e);
        sigCtx.lineTo(pos.x, pos.y);
        sigCtx.stroke();
        sigPoints.push(pos);
    }

    function endSigDrawing() {
        if (!sigDrawing) return;
        sigDrawing = false;
        
        document.getElementById('sig-status').textContent = "Certified Digitally";
        document.getElementById('sig-status').style.color = "var(--color-success)";
    }

    function clearSigCanvas() {
        if (!sigCanvas || !sigCtx) return;
        
        sigCtx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
        sigPoints = [];
        sigDrawing = false;

        const hint = document.getElementById('signature-hint');
        if (hint) hint.style.display = 'block';

        const statusLabel = document.getElementById('sig-status');
        if (statusLabel) {
            statusLabel.textContent = "Pending Discharge";
            statusLabel.style.color = "var(--text-muted)";
        }
    }

    function getCanvasPos(e) {
        const bounds = sigCanvas.getBoundingClientRect();
        return {
            x: e.clientX - bounds.left,
            y: e.clientY - bounds.top
        };
    }

    // ---------------------------------------------------------
    // NOTIFICATIONS VIEW LOGGER
    // ---------------------------------------------------------
    function renderNotificationLogs() {
        const smsBox = document.getElementById('sms-log-box');
        const emailBox = document.getElementById('email-log-box');

        if (smsBox) {
            smsBox.innerHTML = '';
            if (notifyLogs.sms.length === 0) {
                smsBox.innerHTML = `<div style="color:var(--text-muted); font-size:12px; text-align:center; padding:30px;">Broadcast queue empty.</div>`;
            } else {
                notifyLogs.sms.forEach(entry => {
                    const el = document.createElement('div');
                    el.className = "log-entry";
                    el.innerHTML = `
                        <div class="log-entry-header">
                            <span class="log-entry-target">${entry.to}</span>
                            <span>${entry.time}</span>
                        </div>
                        <div class="log-entry-body">${entry.text}</div>
                    `;
                    smsBox.appendChild(el);
                });
            }
        }

        if (emailBox) {
            emailBox.innerHTML = '';
            if (notifyLogs.email.length === 0) {
                emailBox.innerHTML = `<div style="color:var(--text-muted); font-size:12px; text-align:center; padding:30px;">SMTP queue empty.</div>`;
            } else {
                notifyLogs.email.forEach(entry => {
                    const el = document.createElement('div');
                    el.className = "log-entry";
                    el.innerHTML = `
                        <div class="log-entry-header">
                            <span class="log-entry-target" style="color: var(--color-success);">${entry.to}</span>
                            <span>${entry.time}</span>
                        </div>
                        <div style="font-weight:700; margin-bottom:3px; color: var(--text-primary);">Subject: ${entry.subject}</div>
                        <div class="log-entry-body" style="white-space:pre-line;">${entry.body}</div>
                    `;
                    emailBox.appendChild(el);
                });
            }
        }
    }

    function clearNotifyLogs() {
        notifyLogs = { sms: [], email: [] };
        saveData();
        renderNotificationLogs();
        showToast("Communication records cleared.", "info");
    }

    // ---------------------------------------------------------
    // ADMIN DASHBOARD SETTINGS PANEL
    // ---------------------------------------------------------
    function renderAdminDashboard() {
        // Load configurations into DOM inputs
        document.getElementById('config-sla-breach').checked = adminConfigs.slaBreach;
        document.getElementById('config-auto-reopen').checked = adminConfigs.autoReopen;
        document.getElementById('config-sla-hours').value = adminConfigs.slaHours;
        document.getElementById('config-escalation-email').value = adminConfigs.escalationEmail;

        // Render user management table lists
        const listContainer = document.getElementById('admin-user-list');
        if (!listContainer) return;

        listContainer.innerHTML = '';

        users.forEach((u, index) => {
            const row = document.createElement('div');
            row.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:12px; border-bottom:1px solid rgba(255,255,255,0.03);";
            
            let displayRole = u.role.toUpperCase();
            let styleColor = "var(--color-primary)";
            if (u.role === 'field') styleColor = "var(--color-warning)";
            if (u.role === 'finance') styleColor = "var(--color-success)";

            row.innerHTML = `
                <div>
                    <div style="font-weight:600; font-size:13px; color: var(--text-primary);">${u.name}</div>
                    <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">Contact: ${u.mobile}</div>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-size:10px; font-weight:700; color: ${styleColor}; background:rgba(255,255,255,0.02); padding:2px 6px; border-radius:4px;">
                        ${displayRole}
                    </span>
                    <button onclick="window.App.deleteSystemUser(${index})" style="background:transparent; border:none; color:var(--color-danger); cursor:pointer; font-size:12px;">
                        <i data-lucide="trash-2" style="width:14px; height:14px;"></i>
                    </button>
                </div>
            `;
            listContainer.appendChild(row);
        });
    }

    function saveAdminConfigs() {
        adminConfigs.slaBreach = document.getElementById('config-sla-breach').checked;
        adminConfigs.autoReopen = document.getElementById('config-auto-reopen').checked;
        adminConfigs.slaHours = parseInt(document.getElementById('config-sla-hours').value) || 48;
        adminConfigs.escalationEmail = document.getElementById('config-escalation-email').value.trim();
        
        saveData();
        showToast("Workflow configurations applied!", "success");
    }

    function openAddUserModal() {
        document.getElementById('user-name-input').value = '';
        document.getElementById('user-mobile-input').value = '';
        openModal('create-user-modal');
    }

    function handleCreateUser(event) {
        event.preventDefault();
        
        const name = document.getElementById('user-name-input').value.trim();
        const mobile = document.getElementById('user-mobile-input').value.trim();
        const role = document.getElementById('user-role-input').value;

        users.push({ name, mobile, role });
        saveData();
        closeModal('create-user-modal');
        renderAdminDashboard();
        showToast(`User ${name} provisioned in system!`, "success");
    }

    function deleteSystemUser(index) {
        const u = users[index];
        if (confirm(`Remove access for ${u.name}?`)) {
            users.splice(index, 1);
            saveData();
            renderAdminDashboard();
            showToast("Access token revoked.", "warning");
        }
    }

    function openCreateSiteModal() {
        document.getElementById('site-id-input').value = '';
        document.getElementById('site-address-input').value = '';
        document.getElementById('site-ll-name').value = '';
        document.getElementById('site-ll-mobile').value = '';
        document.getElementById('site-ll-gstin').value = '';
        document.getElementById('site-lease-rent').value = '';
        
        openModal('create-site-modal');
    }

    function handleCreateSite(event) {
        event.preventDefault();

        const siteId = document.getElementById('site-id-input').value.trim().toUpperCase();
        const circle = document.getElementById('site-circle-input').value;
        const address = document.getElementById('site-address-input').value.trim();
        const name = document.getElementById('site-ll-name').value.trim();
        const mobile = document.getElementById('site-ll-mobile').value.trim();
        const gstin = document.getElementById('site-ll-gstin').value.trim().toUpperCase();
        const rent = parseInt(document.getElementById('site-lease-rent').value) || 0;

        const start = new Date();
        const end = new Date();
        end.setFullYear(start.getFullYear() + 5); // 5 year lease default

        const dString = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

        sites.unshift({
            siteId: siteId,
            circle: circle,
            address: address,
            landlord: { name, mobile, gstin },
            financials: {
                rentAmount: rent,
                startDate: dString(start),
                endDate: dString(end)
            }
        });

        saveData();
        closeModal('create-site-modal');
        renderPropertiesList();
        showToast(`Asset site ${siteId} configured!`, "success");
    }

    // ---------------------------------------------------------
    // PAGE ENGINE ONLOAD INITIALIZATION
    // ---------------------------------------------------------
    window.addEventListener('DOMContentLoaded', () => {
        // Initialize vector icons
        lucide.createIcons({ attrs: { 'data-lucide': true } });

        // Wire active role buttons selector
        const roleBtns = document.querySelectorAll('.role-select .role-option');
        const authCard = document.querySelector('.auth-card');
        
        // Initialize default landlord accent on start
        if (authCard) authCard.classList.add('role-landlord');

        roleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                roleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const role = btn.getAttribute('data-role');
                
                // Switch role-specific interactive accent glow
                if (authCard) {
                    authCard.className = 'auth-card glass-panel role-' + role;
                }

                // Prefill mock numbers to expedite testing review!
                const phoneInput = document.getElementById('login-phone');
                if (role === 'landlord') phoneInput.value = "+91 98200 12345";
                if (role === 'field') phoneInput.value = "+91 95555 44444";
                if (role === 'manager') phoneInput.value = "+91 91111 22222";
                if (role === 'finance') phoneInput.value = "+91 96666 33333";
                if (role === 'admin') phoneInput.value = "+91 97777 22222";
            });
        });

        // Initialize landlord defaults on startup
        document.getElementById('login-phone').value = "+91 98200 12345";

        // Bind interactive focus hooks for background Aurora contractions
        const phoneInput = document.getElementById('login-phone');
        const otpInput = document.getElementById('login-otp');

        const focusHandler = () => document.body.classList.add('auth-focused');
        const blurHandler = () => document.body.classList.remove('auth-focused');

        if (phoneInput) {
            phoneInput.addEventListener('focus', focusHandler);
            phoneInput.addEventListener('blur', blurHandler);
        }
        if (otpInput) {
            otpInput.addEventListener('focus', focusHandler);
            otpInput.addEventListener('blur', blurHandler);
        }

        // Bind escape buttons for modals
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const overlays = document.querySelectorAll('.modal-overlay');
                overlays.forEach(o => {
                    if (o.style.display === 'flex') {
                        closeModal(o.id);
                    }
                });
            }
        });
    });

    // ---------------------------------------------------------
    // PROPERTY RENTAL & GST LEDGER MODULES
    // ---------------------------------------------------------
    let selectedLedgerSiteId = null;

    function renderRentalStatusLedger() {
        const grid = document.getElementById('rental-ledger-grid');
        if (!grid) return;

        // Toggle ledger search wrapper based on Landlord role
        const { sites: scopedSites } = getUserScope();
        const searchWrapper = document.getElementById('ledger-search-wrapper');
        
        if (session.currentRole === 'landlord') {
            if (searchWrapper) searchWrapper.style.display = 'none';
            if (scopedSites.length > 0) {
                selectedLedgerSiteId = scopedSites[0].siteId;
            }
        } else {
            if (searchWrapper) searchWrapper.style.display = 'flex';
        }

        // Autocomplete suggestions box close when click outside
        document.addEventListener('click', (e) => {
            const suggestions = document.getElementById('ledger-autocomplete-suggestions');
            if (suggestions && !e.target.closest('.autocomplete-wrapper')) {
                suggestions.style.display = 'none';
            }
        });

        if (!selectedLedgerSiteId) {
            grid.innerHTML = `
                <div class="glass-panel" style="grid-column: 1/-1; padding: 50px 20px; text-align: center; color: var(--text-muted);">
                    <i data-lucide="calculator" style="width: 48px; height: 48px; margin-bottom:12px; stroke-width:1.5;"></i>
                    <div>Select a Site ID above to search and display active FY 2026-27 payout ledgers.</div>
                </div>
            `;
            document.getElementById('ledger-rent-val').textContent = "₹0 / mo";
            document.getElementById('ledger-bank-val').textContent = "Select a site";
            document.getElementById('ledger-gst-val').textContent = "N/A";
            lucide.createIcons({ attrs: { 'data-lucide': true } });
            return;
        }

        const site = sites.find(s => s.siteId === selectedLedgerSiteId);
        const ledgerItems = ledger[selectedLedgerSiteId] || [];

        if (!site) {
            grid.innerHTML = `<div class="glass-panel" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-muted);">Site not found in lease assets directory.</div>`;
            return;
        }

        // Summary details
        const isGst = site.landlord.gstin && site.landlord.gstin !== "N/A" && site.landlord.gstin !== "";
        document.getElementById('ledger-rent-val').textContent = `₹${site.financials.rentAmount.toLocaleString('en-IN')} / mo`;
        document.getElementById('ledger-bank-val').textContent = `HDFC Bank a/c xxxx5678`;
        document.getElementById('ledger-gst-val').innerHTML = isGst 
            ? `<span style="color:var(--color-success); font-weight:700;">GST Registered</span>` 
            : `<span style="color:var(--text-muted);">Non-GST Holder</span>`;

        grid.innerHTML = '';

        ledgerItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = "glass-panel ledger-card animate-card";
            card.style.animationDelay = `${index * 0.08}s`;
            
            // 1. Rent Payout UI Block
            let rentStatusPill = '';
            let rentTxnBlock = '';
            let rentDiscrepancyBlock = '';
            let rentSubPanelClass = 'rent-credited'; // default border indicator

            if (item.rent.status === 'credited') {
                rentStatusPill = `<span class="status-pill resolved">Credited</span>`;
                rentSubPanelClass = 'rent-credited';
                rentTxnBlock = `
                    <div class="receipt-grid">
                        <div class="receipt-row">
                            <span class="receipt-key">Txn Ref</span>
                            <span class="receipt-val">${item.rent.txn}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="receipt-key">Credit Date</span>
                            <span class="receipt-val">${item.rent.date}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="receipt-key">Account</span>
                            <span class="receipt-val">${item.rent.bank}</span>
                        </div>
                    </div>
                `;
            } else if (item.rent.status === 'processing') {
                rentStatusPill = `<span class="status-pill open">Processing</span>`;
                rentSubPanelClass = 'rent-processing';
                rentTxnBlock = `
                    <div class="receipt-grid" style="border-style: dotted; border-color: rgba(79, 70, 229, 0.2); background: rgba(79, 70, 229, 0.02);">
                        <div class="receipt-row" style="align-items: center; justify-content: flex-start; gap: 8px; color: var(--color-primary);">
                            <i data-lucide="clock" style="width: 14px; height: 14px; flex-shrink: 0;"></i>
                            <span style="font-weight: 500;">Clearing invoice approval pipeline...</span>
                        </div>
                    </div>
                `;
            } else if (item.rent.status === 'not_received') {
                rentStatusPill = `<span class="status-pill finance_rejected">Not Received</span>`;
                rentSubPanelClass = 'rent-failed';
                rentTxnBlock = `
                    <div class="receipt-grid" style="border-color: rgba(220, 38, 38, 0.2); background: rgba(220, 38, 38, 0.02);">
                        <div class="receipt-row">
                            <span class="receipt-key" style="color: var(--color-danger);">Expected</span>
                            <span class="receipt-val" style="color: var(--color-danger); font-weight: 700;">₹${item.rent.amount.toLocaleString('en-IN')}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="receipt-key">Status</span>
                            <span class="receipt-val" style="color: var(--color-danger); font-weight: 700;">Unpaid / Overdue</span>
                        </div>
                    </div>
                `;
                rentDiscrepancyBlock = `
                    <div class="ledger-discrepancy-box">
                        <div class="discrepancy-text">
                            <b>Discrepancy Alert:</b> Lease rent has not been credited.
                        </div>
                        <button class="btn btn-danger" onclick="window.App.triggerLedgerRaiseTicket('${site.siteId}', 'rental', '${item.month}', ${item.rent.amount}, 0)" style="padding: 6px 10px; font-size:10px; width:auto; border-radius:4px;">
                            Raise Ticket
                        </button>
                    </div>
                `;
            } else if (item.rent.status === 'underpayment') {
                rentStatusPill = `<span class="status-pill reopened">Less Payment</span>`;
                rentSubPanelClass = 'rent-warning';
                rentTxnBlock = `
                    <div class="receipt-grid">
                        <div class="receipt-row">
                            <span class="receipt-key">Expected</span>
                            <span class="receipt-val">₹${item.rent.amount.toLocaleString('en-IN')}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="receipt-key">Credited</span>
                            <span class="receipt-val" style="color: var(--color-warning);">₹${item.rent.paidAmount.toLocaleString('en-IN')}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="receipt-key" style="color: var(--color-danger);">Shortfall</span>
                            <span class="receipt-val" style="color: var(--color-danger); font-weight: 700;">₹${(item.rent.amount - item.rent.paidAmount).toLocaleString('en-IN')}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="receipt-key">Txn Ref</span>
                            <span class="receipt-val">${item.rent.txn}</span>
                        </div>
                        <div class="receipt-row">
                            <span class="receipt-key">Date</span>
                            <span class="receipt-val">${item.rent.date}</span>
                        </div>
                    </div>
                `;
                rentDiscrepancyBlock = `
                    <div class="ledger-discrepancy-box">
                        <div class="discrepancy-text">
                            <b>Discrepancy Alert:</b> ₹${(item.rent.amount - item.rent.paidAmount).toLocaleString('en-IN')} short credit.
                        </div>
                        <button class="btn btn-danger" onclick="window.App.triggerLedgerRaiseTicket('${site.siteId}', 'rental', '${item.month}', ${item.rent.amount}, ${item.rent.paidAmount})" style="padding: 6px 10px; font-size:10px; width:auto; border-radius:4px;">
                            Raise Ticket
                        </button>
                    </div>
                `;
            }

            // 2. GST Stepper UI Block (if GST Holder)
            let gstBlock = '';
            if (isGst && item.gst.hasGst) {
                let stepperProgressWidth = '0%';
                let stepsHTML = '';

                const steps = [
                    { key: 'invoice_received', label: 'Received' },
                    { key: 'invoice_validation', label: 'Validation' },
                    { key: 'payment_process', label: 'In Process' },
                    { key: 'gst-paid', label: 'GST Paid' }
                ];

                let activeIndex = -1;
                if (item.gst.status === 'invoice_received') activeIndex = 0;
                if (item.gst.status === 'invoice_validation') activeIndex = 1;
                if (item.gst.status === 'payment_process') activeIndex = 2;
                if (item.gst.status === 'gst_paid') activeIndex = 3;

                // Adjust connector width
                if (activeIndex === 1) stepperProgressWidth = '25%';
                if (activeIndex === 2) stepperProgressWidth = '50%';
                if (activeIndex === 3) stepperProgressWidth = '76%';

                steps.forEach((step, idx) => {
                    let stepClass = '';
                    let dotText = idx + 1;

                    if (idx < activeIndex) {
                        stepClass = 'completed';
                        dotText = '✓';
                    } else if (idx === activeIndex) {
                        if (item.gst.status === 'gst_paid') {
                            stepClass = 'completed';
                            dotText = '✓';
                        } else {
                            stepClass = 'active';
                        }
                    }

                    stepsHTML += `
                        <div class="gst-step ${stepClass}">
                            <div class="gst-step-dot">${dotText}</div>
                            <div class="gst-step-label">${step.label}</div>
                        </div>
                    `;
                });

                let gstDiscrepancyBlock = '';
                // GST not paid for older months (e.g. April 2026) triggers dispute option!
                if (item.gst.status !== 'gst_paid' && (item.month.includes("April") || item.month.includes("May"))) {
                    gstDiscrepancyBlock = `
                        <div class="ledger-discrepancy-box">
                            <div class="discrepancy-text">
                                <b>Tax Discrepancy:</b> GST tax refund not received.
                            </div>
                            <button class="btn btn-danger" onclick="window.App.triggerLedgerRaiseTicket('${site.siteId}', 'gst', '${item.month}', ${item.gst.amount}, 0)" style="padding: 6px 10px; font-size:10px; width:auto; border-radius:4px;">
                                Raise Ticket
                            </button>
                        </div>
                    `;
                }

                let gstDetailsBlock = '';
                if (item.gst.status === 'gst_paid') {
                    gstDetailsBlock = `
                        <div class="receipt-grid">
                            <div class="receipt-row">
                                <span class="receipt-key">Ref Invoice</span>
                                <span class="receipt-val">${item.gst.invoice}</span>
                            </div>
                            <div class="receipt-row">
                                <span class="receipt-key">GST Txn Ref</span>
                                <span class="receipt-val">${item.gst.txn}</span>
                            </div>
                            <div class="receipt-row">
                                <span class="receipt-key">Date Settled</span>
                                <span class="receipt-val">${item.gst.date}</span>
                            </div>
                        </div>
                    `;
                } else {
                    gstDetailsBlock = `
                        <div class="receipt-grid" style="border-color: rgba(6, 182, 212, 0.2); background: rgba(6, 182, 212, 0.01);">
                            <div class="receipt-row">
                                <span class="receipt-key">Expected Tax</span>
                                <span class="receipt-val" style="color: var(--color-info); font-weight: 700;">₹${item.gst.amount.toLocaleString('en-IN')}</span>
                            </div>
                            <div class="receipt-row">
                                <span class="receipt-key">Refund Status</span>
                                <span class="receipt-val" style="color: var(--text-muted); font-weight: 600;">Pending Settlement</span>
                            </div>
                        </div>
                    `;
                }

                gstBlock = `
                    <div class="ledger-sub-panel gst-compliance">
                        <div class="ledger-sub-title">
                            <span>GST Compliance Tax (18%)</span>
                            <span style="color:var(--color-info);">₹${item.gst.amount.toLocaleString('en-IN')}</span>
                        </div>
                        
                        <div class="gst-stepper">
                            <div class="gst-stepper-progress" style="width: ${stepperProgressWidth};"></div>
                            ${stepsHTML}
                        </div>
                        ${gstDetailsBlock}
                        ${gstDiscrepancyBlock}
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="ledger-card-header">
                    <h4 class="ledger-month-title">${item.month}</h4>
                    <span style="font-size: 11px; color: var(--text-muted); font-weight:600;">FY 2026-27</span>
                </div>

                <div class="ledger-sub-panel ${rentSubPanelClass}">
                    <div class="ledger-sub-title">
                        <span>Monthly Base Rent</span>
                        ${rentStatusPill}
                    </div>
                    <div style="font-size: 15px; font-weight:700; color: var(--text-primary);">
                        ₹${item.rent.amount.toLocaleString('en-IN')}
                    </div>
                    ${rentTxnBlock}
                    ${rentDiscrepancyBlock}
                </div>

                ${gstBlock}
            `;
            grid.appendChild(card);
        });

        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function handleLedgerSearchInput() {
        const query = document.getElementById('ledger-search-input').value.trim().toLowerCase();
        const suggestions = document.getElementById('ledger-autocomplete-suggestions');
        
        if (!suggestions) return;

        suggestions.innerHTML = '';

        if (!query) {
            suggestions.style.display = 'none';
            return;
        }

        const { sites: scopedSites } = getUserScope();
        const matched = scopedSites.filter(s => s.siteId.toLowerCase().includes(query) || s.circle.toLowerCase().includes(query));

        if (matched.length === 0) {
            suggestions.innerHTML = `<div class="suggestion-item" style="color:var(--text-muted); pointer-events:none;">No matching tower sites</div>`;
        } else {
            matched.forEach(m => {
                const item = document.createElement('div');
                item.className = "suggestion-item";
                item.textContent = `${m.siteId} - Circle: ${m.circle} (${m.landlord.name})`;
                item.onclick = () => selectLedgerSite(m.siteId);
                suggestions.appendChild(item);
            });
        }
        suggestions.style.display = 'block';
    }

    function showLedgerSuggestions() {
        const suggestions = document.getElementById('ledger-autocomplete-suggestions');
        if (suggestions) {
            const input = document.getElementById('ledger-search-input');
            input.value = ''; // clear previous on click to allow fresh selection
            suggestions.innerHTML = '';
            
            const { sites: scopedSites } = getUserScope();
            
            scopedSites.forEach(m => {
                const item = document.createElement('div');
                item.className = "suggestion-item";
                item.textContent = `${m.siteId} - Circle: ${m.circle} (${m.landlord.name})`;
                item.onclick = () => selectLedgerSite(m.siteId);
                suggestions.appendChild(item);
            });
            suggestions.style.display = 'block';
        }
    }

    function selectLedgerSite(siteId) {
        selectedLedgerSiteId = siteId;
        document.getElementById('ledger-search-input').value = siteId;
        document.getElementById('ledger-autocomplete-suggestions').style.display = 'none';
        
        renderRentalStatusLedger();
        showToast(`Loaded payout records for site ${siteId}`, "success");
    }

    function triggerLedgerRaiseTicket(siteId, type, month, expectedAmount, actualAmount) {
        // Prefill modal
        switchView('tickets');
        openCreateTicketModal(siteId);

        // Prepopulate Category
        document.getElementById('ticket-type').value = type;
        handleTicketTypeChange();

        let subtype = "Not Received";
        if (type === 'rental') {
            subtype = actualAmount > 0 ? "Wrong Amount" : "Not Received";
        } else {
            subtype = "TDS Issue"; // GST TDS delay
        }
        document.getElementById('ticket-subtype').value = subtype;

        let remarks = "";
        if (type === 'rental') {
            if (actualAmount > 0) {
                remarks = `Discrepancy reported for rent in ${month} at site ${siteId}. Expected Rent: ₹${expectedAmount.toLocaleString('en-IN')}, Actual Credited Amount: ₹${actualAmount.toLocaleString('en-IN')}. Shortfall: ₹${(expectedAmount - actualAmount).toLocaleString('en-IN')}. Need reconciliation.`;
            } else {
                remarks = `Rent payout for ${month} has not been received at site ${siteId}. Base Rent amount of ₹${expectedAmount.toLocaleString('en-IN')} is outstanding. Requesting immediate clearance.`;
            }
        } else {
            remarks = `GST Compliance tax payout for ${month} not settled for site ${siteId}. Invoice filed but GST payout is delayed or missing in logs. Expected GST: ₹${expectedAmount.toLocaleString('en-IN')}.`;
        }

        document.getElementById('ticket-desc').value = remarks;
        
        showToast("Auto-populated ticket dispute context!", "info");
    }

    // ---------------------------------------------------------
    // AUTOMATIC SLA WORKFLOW MONITOR (48h ESCALATION)
    // ---------------------------------------------------------
    function checkAndEscalateSlaTickets() {
        const currentDateStr = getCurrentTimeString().split(' ')[0]; // "2026-05-24"
        const currentDate = new Date(currentDateStr);

        let escalatedCount = 0;
        tickets.forEach(t => {
            if (t.status !== 'closed' && t.status !== 'resolved' && t.status !== 'escalated') {
                const filedDate = new Date(t.dateFiled);
                const diffTime = Math.abs(currentDate - filedDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                const diffHours = diffDays * 24; // Simple hour approximation

                if (diffHours > 48) {
                    t.slaBreach = true;
                    t.status = 'escalated';
                    t.assignedAgent = "Corporate Operations Team";
                    t.history.push({
                        stage: "Escalated",
                        user: "SLA System Monitor",
                        time: getCurrentTimeString(),
                        remarks: `Automatic SLA breach escalation: Ticket age (${diffHours} hours) exceeded 48-hour SLA limit. Routed to Corporate Team bucket.`
                    });
                    escalatedCount++;

                    // Send email notification
                    broadcastAlert(adminConfigs.escalationEmail, `SLA BREACH ALERT: Ticket ${t.ticketId} for Site ${t.siteId} has exceeded 48 hours. Escalated to Corporate Team bucket.`, "email", {
                        subject: `SLA Escalation: ${t.ticketId}`
                    });
                }
            }
        });

        if (escalatedCount > 0) {
            saveData();
            showToast(`SLA Engine: ${escalatedCount} ticket(s) automatically escalated to Corporate Team bucket`, "warning");
        }
    }

    // ---------------------------------------------------------
    // EXCEL CSV IMPORT & EXPORT DATA ENGINE
    // ---------------------------------------------------------
    function handleCSVExport(dataType) {
        let csvContent = "";
        let fileName = "";

        if (dataType === 'sites') {
            fileName = "estate_sites_register.csv";
            // Header
            csvContent += "siteId,circle,address,assignedFieldAgent,landlordName,landlordMobile,gstin,rentAmount\n";
            sites.forEach(s => {
                const row = [
                    s.siteId,
                    s.circle,
                    `"${s.address.replace(/"/g, '""')}"`,
                    s.assignedFieldAgent || "",
                    s.landlord.name,
                    s.landlord.mobile,
                    s.landlord.gstin || "",
                    s.financials.rentAmount
                ].join(",");
                csvContent += row + "\n";
            });
        } else if (dataType === 'ledger') {
            fileName = "lease_ledgers_payouts.csv";
            // Header
            csvContent += "siteId,month,rentStatus,rentAmount,bankCredited,txnRef,payoutDate,gstStatus,gstAmount,invoiceRef\n";
            for (const siteId in ledger) {
                const items = ledger[siteId];
                items.forEach(item => {
                    const row = [
                        siteId,
                        item.month,
                        item.rent.status,
                        item.rent.amount,
                        `"${(item.rent.bank || "").replace(/"/g, '""')}"`,
                        item.rent.txn || "",
                        item.rent.date || "",
                        item.gst.status || "N/A",
                        item.gst.amount || 0,
                        item.gst.invoice || ""
                    ].join(",");
                    csvContent += row + "\n";
                });
            }
        }

        // Trigger browser file download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", fileName);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            showToast(`Exported ${dataType} spreadsheet successfully`, "success");
        }
    }

    function handleCSVImport() {
        const txtArea = document.getElementById('csv-import-area');
        if (!txtArea) return;

        const csvText = txtArea.value.trim();
        if (!csvText) {
            showToast("Spreadsheet paste container is empty!", "warning");
            return;
        }

        // Simple CSV parser supporting escaped commas inside quotes
        const lines = csvText.split('\n');
        let importedCount = 0;
        let errors = 0;

        lines.forEach((line, index) => {
            const row = line.trim();
            if (!row) return;

            // Skip header if matching template columns
            if (row.toLowerCase().includes("siteid") || row.toLowerCase().includes("rentamount")) {
                return;
            }

            const cols = [];
            let current = '';
            let inQuotes = false;

            for (let i = 0; i < row.length; i++) {
                const char = row[i];
                if (char === '"') {
                    inQuotes = !inQuotes;
                } else if (char === ',' && !inQuotes) {
                    cols.push(current.trim());
                    current = '';
                } else {
                    current += char;
                }
            }
            cols.push(current.trim());

            if (cols.length < 8) {
                errors++;
                return;
            }

            const [siteId, circle, address, assignedFieldAgent, landlordName, landlordMobile, gstin, rentAmountStr] = cols;
            const rentAmount = parseInt(rentAmountStr.replace(/[^\d]/g, '')) || 0;

            // Find existing site or append new row
            let siteIndex = sites.findIndex(s => s.siteId.toLowerCase() === siteId.toLowerCase());
            const siteObj = {
                siteId: siteId,
                circle: circle,
                address: address,
                assignedFieldAgent: assignedFieldAgent || "Ravi Kumar",
                landlord: {
                    name: landlordName,
                    mobile: landlordMobile,
                    gstin: gstin || ""
                },
                financials: {
                    rentAmount: rentAmount,
                    startDate: "2024-01-01",
                    endDate: "2029-01-01"
                }
            };

            if (siteIndex >= 0) {
                sites[siteIndex] = siteObj;
            } else {
                sites.push(siteObj);
                // Dynamically build ledger rows if not already existing
                if (!ledger[siteId]) {
                    ledger[siteId] = [
                        { month: "April 2026", rent: { status: "credited", amount: rentAmount, bank: "HDFC Bank (ending 5678)", txn: "TXN-AUTO", date: "2026-04-10" }, gst: { hasGst: !!gstin, status: gstin ? "gst_paid" : "", amount: Math.round(rentAmount * 0.18), invoice: "INV-AUTO", txn: "GST-AUTO", date: "2026-04-12" } },
                        { month: "May 2026", rent: { status: "processing", amount: rentAmount, bank: "HDFC Bank (ending 5678)", txn: "", date: "" }, gst: { hasGst: !!gstin, status: gstin ? "invoice_received" : "", amount: Math.round(rentAmount * 0.18), invoice: "INV-AUTO", txn: "", date: "" } }
                    ];
                }
            }
            importedCount++;
        });

        if (importedCount === 0) {
            showToast("Excel spreadsheet parse error: invalid records.", "danger");
            return;
        }

        // Set Audit Metadata
        lastUpdatedTime = getCurrentTimeString();
        lastUpdatedBy = `${session.currentUser.name} (${session.currentRole.toUpperCase()})`;
        
        localStorage.setItem('ef_db_updated_time', lastUpdatedTime);
        localStorage.setItem('ef_db_updated_by', lastUpdatedBy);

        // Update elements visually in Data Center
        renderDataCenter();

        saveData();
        txtArea.value = "";

        // Refill ledger autocompletes and charts
        renderPropertiesList();
        renderRentalStatusLedger();

        showToast(`Excel Import Successful: ${importedCount} records compiled! (${errors} errors)`, "success");
    }

    function renderDataCenter() {
        const lastTimeEl = document.getElementById('db-last-updated-time');
        const lastByEl = document.getElementById('db-last-updated-by');
        if (lastTimeEl) lastTimeEl.textContent = lastUpdatedTime;
        if (lastByEl) lastByEl.textContent = lastUpdatedBy;
    }

    function handleDragOver(e) {
        e.preventDefault();
        const zone = document.getElementById('upload-zone');
        if (zone) zone.classList.add('dragover');
    }

    function handleDragLeave(e) {
        e.preventDefault();
        const zone = document.getElementById('upload-zone');
        if (zone) zone.classList.remove('dragover');
    }

    function handleFileDrop(e) {
        e.preventDefault();
        const zone = document.getElementById('upload-zone');
        if (zone) zone.classList.remove('dragover');
        
        if (e.dataTransfer && e.dataTransfer.files.length > 0) {
            processUploadedFile(e.dataTransfer.files[0]);
        }
    }

    function handleFileSelected(input) {
        if (input && input.files.length > 0) {
            processUploadedFile(input.files[0]);
        }
    }

    function processUploadedFile(file) {
        if (!file) return;
        
        const extension = file.name.split('.').pop().toLowerCase();
        
        if (extension === 'csv') {
            const reader = new FileReader();
            reader.onload = function(e) {
                const text = e.target.result;
                const txtArea = document.getElementById('csv-import-area');
                if (txtArea) {
                    txtArea.value = text;
                    // Immediately compile & import into the active database in a single step!
                    handleCSVImport();
                }
            };
            reader.readAsText(file);
        } 
        else if (extension === 'xlsx' || extension === 'xls') {
            if (typeof XLSX === 'undefined') {
                showToast("Excel parser library failed to load. Please try copy-pasting.", "danger");
                return;
            }
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheetName = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[firstSheetName];
                    const csv = XLSX.utils.sheet_to_csv(worksheet);
                    
                    const txtArea = document.getElementById('csv-import-area');
                    if (txtArea) {
                        txtArea.value = csv;
                        // Immediately compile & import into the active database in a single step!
                        handleCSVImport();
                    }
                } catch (err) {
                    console.error(err);
                    showToast("Error parsing Excel file structure.", "danger");
                }
            };
            reader.readAsArrayBuffer(file);
        } 
        else if (extension === 'pdf') {
            if (typeof pdfjsLib === 'undefined') {
                showToast("PDF parsing library failed to load. Please try copy-pasting.", "danger");
                return;
            }
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const typedarray = new Uint8Array(e.target.result);
                    pdfjsLib.getDocument(typedarray).promise.then(function(pdf) {
                        let totalPages = pdf.numPages;
                        let countPromises = [];
                        
                        for (let i = 1; i <= totalPages; i++) {
                            countPromises.push(
                                pdf.getPage(i).then(function(page) {
                                    return page.getTextContent().then(function(textContent) {
                                        return textContent.items.map(function(item) {
                                            return item.str;
                                        }).join(" ");
                                    });
                                })
                            );
                        }
                        
                        Promise.all(countPromises).then(function(texts) {
                            const fullText = texts.join("\n");
                            
                            const siteIdRegex = /SITE-[A-Z]{3}-\d+/g;
                            const siteIds = fullText.match(siteIdRegex) || [];
                            
                            if (siteIds.length > 0) {
                                const uniqueSiteIds = [...new Set(siteIds)];
                                let extractedRows = [];
                                let matchedCount = 0;
                                
                                uniqueSiteIds.forEach(id => {
                                    matchedCount++;
                                    extractedRows.push(`${id},Maharashtra,"Extracted PDF Location Details",Ravi Kumar,"Landlord Owner",+91 98765 43210,19AASPD4491K1Z2,35000`);
                                });
                                
                                const header = "siteId,circle,address,assignedFieldAgent,landlordName,landlordMobile,gstin,rentAmount\n";
                                const txtArea = document.getElementById('csv-import-area');
                                if (txtArea) {
                                    txtArea.value = header + extractedRows.join("\n");
                                    // Immediately compile & import into the active database in a single step!
                                    handleCSVImport();
                                }
                            } else {
                                const txtArea = document.getElementById('csv-import-area');
                                if (txtArea) txtArea.value = fullText;
                                showToast("No standard site profiles found in PDF. Extracted raw text content.", "warning");
                            }
                        });
                    });
                } catch (err) {
                    console.error(err);
                    showToast("Error extracting PDF text.", "danger");
                }
            };
            reader.readAsArrayBuffer(file);
        } 
        else {
            showToast("Unsupported file format! Please upload Excel, CSV or PDF.", "warning");
        }
    }

    // ---------------------------------------------------------
    // DYNAMIC SITES & RENTAL BREAKDOWN MODAL LOGIC
    // ---------------------------------------------------------
    function showSiteBreakdownModal(defaultTab = 'active') {
        const { sites: scopedSites } = getUserScope();

        const activeList = scopedSites.filter(s => s.status === 'active');
        const inactiveList = scopedSites.filter(s => s.status === 'inactive');

        // Update badge counts in the modal header tabs
        const activeBadge = document.getElementById('sites-active-badge-count');
        const inactiveBadge = document.getElementById('sites-inactive-badge-count');
        if (activeBadge) activeBadge.textContent = activeList.length;
        if (inactiveBadge) inactiveBadge.textContent = inactiveList.length;

        // Render Active table
        const activeTbody = document.getElementById('sites-active-breakdown-tbody');
        if (activeTbody) {
            activeTbody.innerHTML = '';
            if (activeList.length === 0) {
                activeTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color: var(--text-muted); padding:20px;">No active properties in this scope.</td></tr>`;
            } else {
                activeList.forEach(s => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td style="font-weight:700; color: var(--text-primary);">${s.siteId}</td>
                        <td><span class="site-circle">${s.circle}</span></td>
                        <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${s.address}</td>
                        <td>${s.assignedFieldAgent || 'Unassigned'}</td>
                        <td>${s.landlord.name}</td>
                        <td>${s.landlord.mobile}</td>
                        <td style="color: var(--color-success); font-weight:700;">₹${s.financials.rentAmount.toLocaleString('en-IN')}</td>
                    `;
                    activeTbody.appendChild(tr);
                });
            }
        }

        // Render Inactive table
        const inactiveTbody = document.getElementById('sites-inactive-breakdown-tbody');
        if (inactiveTbody) {
            inactiveTbody.innerHTML = '';
            if (inactiveList.length === 0) {
                inactiveTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color: var(--text-muted); padding:20px;">No inactive properties in this scope.</td></tr>`;
            } else {
                inactiveList.forEach(s => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td style="font-weight:700; color: var(--text-primary);">${s.siteId}</td>
                        <td><span class="site-circle" style="background: rgba(100, 116, 139, 0.15); color: var(--text-muted);">${s.circle}</span></td>
                        <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${s.address}</td>
                        <td>${s.assignedFieldAgent || 'Unassigned'}</td>
                        <td>${s.landlord.name}</td>
                        <td>${s.landlord.mobile}</td>
                        <td style="color: var(--text-muted); font-weight:700;">₹${s.financials.rentAmount.toLocaleString('en-IN')}</td>
                    `;
                    inactiveTbody.appendChild(tr);
                });
            }
        }

        toggleSitesBreakdownTab(defaultTab);
        openModal('site-breakdown-modal');
    }

    function toggleSitesBreakdownTab(activeTab) {
        const btnActive = document.getElementById('btn-sites-active-tab');
        const btnInactive = document.getElementById('btn-sites-inactive-tab');
        const contentActive = document.getElementById('sites-active-tab-content');
        const contentInactive = document.getElementById('sites-inactive-tab-content');

        if (activeTab === 'active') {
            if (btnActive) btnActive.classList.add('active');
            if (btnInactive) btnInactive.classList.remove('active');
            if (contentActive) contentActive.style.display = 'block';
            if (contentInactive) contentInactive.style.display = 'none';
        } else {
            if (btnActive) btnActive.classList.remove('active');
            if (btnInactive) btnInactive.classList.add('active');
            if (contentActive) contentActive.style.display = 'none';
            if (contentInactive) contentInactive.style.display = 'block';
        }
    }

    function showRentalBreakdownModal(defaultTab = 'processed') {
        const { sites: scopedSites } = getUserScope();

        const processedList = [];
        const pendingList = [];

        scopedSites.forEach(s => {
            const siteLedger = ledger[s.siteId] || [];
            siteLedger.forEach(item => {
                const rentItem = { siteId: s.siteId, month: item.month, ...item.rent };
                if (item.rent.status === 'credited') {
                    processedList.push(rentItem);
                } else {
                    pendingList.push(rentItem);
                }
            });
        });

        // Update badge counts
        const processedBadge = document.getElementById('rent-processed-badge-count');
        const pendingBadge = document.getElementById('rent-pending-badge-count');
        if (processedBadge) processedBadge.textContent = processedList.length;
        if (pendingBadge) pendingBadge.textContent = pendingList.length;

        // Render Processed Table
        const processedTbody = document.getElementById('rent-processed-breakdown-tbody');
        if (processedTbody) {
            processedTbody.innerHTML = '';
            if (processedList.length === 0) {
                processedTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color: var(--text-muted); padding:20px;">No processed rentals in this scope.</td></tr>`;
            } else {
                processedList.forEach(item => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td style="font-weight:700; color: var(--text-primary);">${item.siteId}</td>
                        <td>${item.month}</td>
                        <td style="color: var(--color-success); font-weight:700;">₹${item.amount.toLocaleString('en-IN')}</td>
                        <td>${item.bank || 'HDFC Bank (ending 5678)'}</td>
                        <td style="font-family: monospace; font-size: 11px;">${item.txn || 'N/A'}</td>
                        <td>${item.date || 'N/A'}</td>
                        <td><span class="status-pill resolved" style="font-size:10px;">Paid</span></td>
                    `;
                    processedTbody.appendChild(tr);
                });
            }
        }

        // Render Pending Table
        const pendingTbody = document.getElementById('rent-pending-breakdown-tbody');
        if (pendingTbody) {
            pendingTbody.innerHTML = '';
            if (pendingList.length === 0) {
                pendingTbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color: var(--text-muted); padding:20px;">No pending/disputed payouts in this scope.</td></tr>`;
            } else {
                pendingList.forEach(item => {
                    const tr = document.createElement('tr');
                    
                    let statePill = '';
                    if (item.status === 'processing') {
                        statePill = `<span class="status-pill open" style="font-size:10px;">In Process</span>`;
                    } else if (item.status === 'not_received') {
                        statePill = `<span class="status-pill finance_rejected" style="font-size:10px;">Not Received</span>`;
                    } else if (item.status === 'underpayment') {
                        statePill = `<span class="status-pill reopened" style="font-size:10px;">Shortfall (₹${(item.amount - item.paidAmount).toLocaleString('en-IN')})</span>`;
                    }

                    const bankDetails = item.bank || 'Axis Bank (ending 3314)';
                    
                    tr.innerHTML = `
                        <td style="font-weight:700; color: var(--text-primary);">${item.siteId}</td>
                        <td>${item.month}</td>
                        <td style="color: var(--color-danger); font-weight:700;">₹${item.amount.toLocaleString('en-IN')}</td>
                        <td>${statePill}</td>
                        <td>${bankDetails}</td>
                        <td>
                            <button class="btn btn-danger" onclick="window.App.triggerLedgerRaiseTicket('${item.siteId}', 'rental', '${item.month}', ${item.amount}, ${item.paidAmount || 0}); window.App.closeModal('rental-breakdown-modal')" style="padding: 4px 8px; font-size:11px; width:auto; border-radius:4px;">
                                Raise Dispute <i data-lucide="alert-triangle" style="width:11px; height:11px;"></i>
                            </button>
                        </td>
                    `;
                    pendingTbody.appendChild(tr);
                });
            }
        }

        toggleRentBreakdownTab(defaultTab);
        openModal('rental-breakdown-modal');
        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function toggleRentBreakdownTab(activeTab) {
        const btnProcessed = document.getElementById('btn-rent-processed-tab');
        const btnPending = document.getElementById('btn-rent-pending-tab');
        const contentProcessed = document.getElementById('rent-processed-tab-content');
        const contentPending = document.getElementById('rent-pending-tab-content');

        if (activeTab === 'processed') {
            if (btnProcessed) btnProcessed.classList.add('active');
            if (btnPending) btnPending.classList.remove('active');
            if (contentProcessed) contentProcessed.style.display = 'block';
            if (contentPending) contentPending.style.display = 'none';
        } else {
            if (btnProcessed) btnProcessed.classList.remove('active');
            if (btnPending) btnPending.classList.add('active');
            if (contentProcessed) contentProcessed.style.display = 'none';
            if (contentPending) contentPending.style.display = 'block';
        }
    }

    // ---------------------------------------------------------
    // PAYOUT & GST ASSISTANT CHATBOT ENGINE
    // ---------------------------------------------------------
    function renderChatbotFeed() {
        const feed = document.getElementById('chat-feed');
        if (!feed) return;

        // If no conversation yet, load initial greeting
        if (chatMessages.length === 0) {
            chatMessages.push({
                sender: 'bot',
                text: `Hello! I am your Estate Field Payout Assistant. 🤖 <br><br>Please enter a <b>Landlord Mobile Number</b>, <b>Site ID / Indus ID</b>, or <b>Landlord Name</b> to check real-time lease payouts and GST filing compliance.`,
                time: getCurrentTimeString().split(' ')[1] || '19:08'
            });
        }

        feed.innerHTML = '';
        chatMessages.forEach(msg => {
            const div = document.createElement('div');
            div.className = `chat-msg ${msg.sender}`;
            div.innerHTML = `
                <div>${msg.text}</div>
                <div style="font-size: 9px; margin-top: 4px; opacity: 0.6; text-align: ${msg.sender === 'user' ? 'right' : 'left'};">
                    ${msg.time}
                </div>
            `;
            feed.appendChild(div);
        });

        // Auto scroll to bottom
        feed.scrollTop = feed.scrollHeight;
    }

    function handleChatSubmit() {
        const input = document.getElementById('chat-input');
        if (!input) return;

        const query = input.value.trim();
        if (!query) return;

        // Add user message
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        
        chatMessages.push({
            sender: 'user',
            text: query,
            time: timeStr
        });

        renderChatbotFeed();
        input.value = '';

        // Bot response simulation with typing effect
        setTimeout(() => {
            const botResponse = processChatQuery(query);
            chatMessages.push({
                sender: 'bot',
                text: botResponse,
                time: timeStr
            });
            renderChatbotFeed();
        }, 500);
    }

    function prefillChatQuery(text) {
        const input = document.getElementById('chat-input');
        if (input) {
            input.value = text;
            handleChatSubmit();
        }
    }

    function clearChat() {
        chatMessages = [];
        renderChatbotFeed();
        showToast("Conversation history cleared.", "info");
    }

    function processChatQuery(query) {
        const normQuery = query.toLowerCase().trim();
        const cleanQueryMobile = normQuery.replace(/[^\d]/g, ''); // just digits

        // 1. Search sites database
        const matchedSites = sites.filter(s => {
            // Match Site ID / Indus ID
            if (s.siteId.toLowerCase().includes(normQuery)) return true;
            // Match Landlord Name
            if (s.landlord.name.toLowerCase().includes(normQuery)) return true;
            // Match Landlord Mobile (digits matching)
            const cleanSiteMobile = s.landlord.mobile.replace(/[^\d]/g, '');
            if (cleanSiteMobile.includes(cleanQueryMobile) && cleanQueryMobile.length >= 4) return true;
            return false;
        });

        if (matchedSites.length === 0) {
            return `I couldn't find any leased properties or landlords matching "<b>${query}</b>". <br><br>
            Please try querying by:
            <ul>
                <li><b>Site ID / Indus ID:</b> e.g. <span class="suggestion-link" style="color:var(--color-primary); cursor:pointer; text-decoration:underline; font-weight:600;" onclick="window.App.prefillChatQuery('SITE-MUM-1002')">SITE-MUM-1002</span></li>
                <li><b>Landlord Mobile:</b> e.g. <span class="suggestion-link" style="color:var(--color-primary); cursor:pointer; text-decoration:underline; font-weight:600;" onclick="window.App.prefillChatQuery('+91 99000 87654')">+91 99000 87654</span></li>
                <li><b>Name:</b> e.g. <span class="suggestion-link" style="color:var(--color-primary); cursor:pointer; text-decoration:underline; font-weight:600;" onclick="window.App.prefillChatQuery('Anil Gupta')">Anil Gupta</span></li>
            </ul>`;
        }

        let responseHTML = `I found <b>${matchedSites.length} matched lease record(s)</b> in active asset directory:<br>`;

        matchedSites.forEach(s => {
            const siteLedger = ledger[s.siteId] || [];
            
            responseHTML += `
                <div style="margin-top: 10px; padding: 12px; background: #FFFFFF; border: 1px solid var(--border-glass); border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.02); color: var(--text-primary); text-align: left;">
                    <div style="font-weight: 700; color: var(--color-primary); display:flex; justify-content:space-between; margin-bottom:4px;">
                        <span>Site ID: ${s.siteId}</span>
                        <span style="font-size:10px; background: var(--color-primary-glow); padding:2px 6px; border-radius:4px; text-transform:uppercase;">${s.circle}</span>
                    </div>
                    <div style="font-size: 11px; color: var(--text-secondary); margin-bottom:6px;">
                        <b>Landlord:</b> ${s.landlord.name} (${s.landlord.mobile}) <br>
                        <b>GSTIN:</b> ${s.landlord.gstin || 'N/A'} <br>
                        <b>Base Rent:</b> ₹${s.financials.rentAmount.toLocaleString('en-IN')}/mo
                    </div>
            `;

            if (siteLedger.length === 0) {
                responseHTML += `<div style="font-size:11px; color:var(--text-muted); font-style:italic;">No active ledger payments recorded for FY 2026-27.</div>`;
            } else {
                responseHTML += `
                    <div style="font-weight:600; font-size:10px; color: var(--text-primary); margin-top:8px; margin-bottom:4px;">FY 2026-27 PAYMENT STATUS SUMMARY:</div>
                    <table class="chat-receipt-table">
                        <thead>
                            <tr>
                                <th>Month</th>
                                <th>Rent Status</th>
                                <th>Details / Reference</th>
                                <th>GST Status</th>
                            </tr>
                        </thead>
                        <tbody>
                `;

                siteLedger.forEach(item => {
                    let rentLabel = '';
                    let detailsLabel = '';
                    
                    if (item.rent.status === 'credited') {
                        rentLabel = `<span style="color:var(--color-success); font-weight:700;">Credited</span>`;
                        detailsLabel = `₹${item.rent.amount.toLocaleString('en-IN')}<br>Txn: ${item.rent.txn || 'N/A'}`;
                    } else if (item.rent.status === 'processing') {
                        rentLabel = `<span style="color:var(--color-primary); font-weight:700;">Processing</span>`;
                        detailsLabel = `In pipe`;
                    } else if (item.rent.status === 'not_received') {
                        rentLabel = `<span style="color:var(--color-danger); font-weight:700;">Unpaid</span>`;
                        detailsLabel = `Discrepancy`;
                    } else if (item.rent.status === 'underpayment') {
                        rentLabel = `<span style="color:var(--color-warning); font-weight:700;">Shortfall</span>`;
                        detailsLabel = `Credited: ₹${(item.rent.paidAmount || 0).toLocaleString('en-IN')}<br>Due: ₹${(item.rent.amount - (item.rent.paidAmount || 0)).toLocaleString('en-IN')}`;
                    }

                    let gstLabel = 'N/A';
                    if (item.gst.hasGst) {
                        if (item.gst.status === 'gst_paid') {
                            gstLabel = `<span style="color:var(--color-success); font-weight:700;">✓ Paid</span>`;
                        } else if (item.gst.status === 'payment_process') {
                            gstLabel = `<span style="color:var(--color-primary); font-weight:600;">Process</span>`;
                        } else if (item.gst.status === 'invoice_validation') {
                            gstLabel = `<span style="color:var(--color-warning); font-weight:600;">Validation</span>`;
                        } else if (item.gst.status === 'invoice_received') {
                            gstLabel = `<span style="color:var(--text-muted);">Received</span>`;
                        }
                    }

                    responseHTML += `
                        <tr>
                            <td style="font-weight:600;">${item.month.split(' ')[0]}</td>
                            <td>${rentLabel}</td>
                            <td>${detailsLabel}</td>
                            <td>${gstLabel}</td>
                        </tr>
                    `;
                });

                responseHTML += `
                        </tbody>
                    </table>
                `;
            }

            responseHTML += `</div>`; // Close site card
        });

        return responseHTML;
    }

    // ---------------------------------------------------------
    // SYSTEM EXPORTS FOR WINDOW DOM
    // ---------------------------------------------------------
    window.App = {
        // Security Auth actions
        triggerOTPRequest,
        verifyOTPLogin,
        backToStep1,
        switchRoleDirectly,
        logout,
        
        // Navigation actions
        switchView,
        
        // Filters & UI lists
        filterProperties,
        filterTickets,
        triggerDirectIssue,
        
        // Modals management
        openModal,
        closeModal,
        showSiteBreakdownModal,
        toggleSitesBreakdownTab,
        showRentalBreakdownModal,
        toggleRentBreakdownTab,
        
        // Ticket Lifecycle Actions
        openCreateTicketModal,
        handleTicketTypeChange,
        handleCreateTicket,
        openTicketDetail,
        
        // Workflow Dispatches
        handleAdminAssignTicket,
        simulateGeoCheckIn,
        simulateCameraShutter,
        handleFieldSubmitVisit,
        handleFinanceAction,
        
        // Signature canvas controls
        clearSigCanvas,
        
        // Clear log alerts
        clearNotifyLogs,
        
        // Admin system modules
        saveAdminConfigs,
        openAddUserModal,
        handleCreateUser,
        deleteSystemUser,
        openCreateSiteModal,
        handleCreateSite,

        // Excel Data Center
        handleCSVImport,
        handleCSVExport,
        handleDragOver,
        handleDragLeave,
        handleFileDrop,
        handleFileSelected,

        // Ledger Modules
        renderRentalStatusLedger,
        handleLedgerSearchInput,
        showLedgerSuggestions,
        selectLedgerSite,
        triggerLedgerRaiseTicket,

        // Chatbot Modules
        renderChatbotFeed,
        handleChatSubmit,
        prefillChatQuery,
        clearChat
    };

})();
