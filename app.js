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
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-06-01",
            escalationPercent: 5,
            siteOwnerName: "Rajesh Sharma",
            operatorsLinked: ["Airtel", "Jio", "Vodafone Idea"],
            landlordsList: [
                { name: "Rajesh Sharma", share: 70, payeeName: "Rajesh Sharma", role: "Primary Payee", pan: "ABCPS1234A" },
                { name: "Sarla Sharma", share: 30, payeeName: "Sarla Sharma", role: "Co-Owner Payee", pan: "ABCPS5678B" }
            ],
            landlord: { name: "Rajesh Sharma", mobile: "+91 98200 12345", gstin: "27AASPD1928K1Z3" },
            financials: { rentAmount: 45000, startDate: "2024-01-10", endDate: "2029-01-09" }
        },
        {
            siteId: "SITE-BLR-2041",
            circle: "Karnataka",
            address: "No. 88, 100 Feet Ring Road, Indiranagar, Bengaluru, Karnataka 560038",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-05-01",
            escalationPercent: 8,
            siteOwnerName: "Sunita Rao",
            operatorsLinked: ["Jio", "Airtel", "BSNL"],
            landlordsList: [
                { name: "Sunita Rao", share: 100, payeeName: "Sunita Rao", role: "Primary Payee", pan: "XYZPS9876C" }
            ],
            landlord: { name: "Sunita Rao", mobile: "+91 99000 87654", gstin: "29AASPD3482K1Z9" },
            financials: { rentAmount: 62000, startDate: "2025-05-15", endDate: "2030-05-14" }
        },
        {
            siteId: "SITE-DEL-3088",
            circle: "Delhi",
            address: "Building B-4, Okhla Industrial Area Phase 3, New Delhi, Delhi 110020",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-08-01",
            escalationPercent: 7,
            siteOwnerName: "Manpreet Singh",
            operatorsLinked: ["Airtel", "Jio"],
            landlordsList: [
                { name: "Manpreet Singh", share: 100, payeeName: "Manpreet Singh", role: "Primary Payee", pan: "MNPST4321D" }
            ],
            landlord: { name: "Manpreet Singh", mobile: "+91 98111 22334", gstin: "07AASPD5678J1Z2" },
            financials: { rentAmount: 55000, startDate: "2023-08-01", endDate: "2028-07-31" }
        },
        {
            siteId: "SITE-CHN-4029",
            circle: "Tamil Nadu",
            address: "Old No. 12, New No. 25, G.N. Chetty Road, T. Nagar, Chennai, Tamil Nadu 600017",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-06-01",
            escalationPercent: 5,
            siteOwnerName: "Karthik Raja",
            operatorsLinked: ["Jio", "Vodafone Idea"],
            landlordsList: [
                { name: "Karthik Raja", share: 100, payeeName: "Karthik Raja", role: "Primary Payee", pan: "KRTPS8899F" }
            ],
            landlord: { name: "Karthik Raja", mobile: "+91 94440 55667", gstin: "" },
            financials: { rentAmount: 38000, startDate: "2024-06-01", endDate: "2027-05-31" }
        },
        {
            siteId: "SITE-KOL-5011",
            circle: "West Bengal",
            address: "Salt Lake Sector V, Block GP, Kolkata, West Bengal 700091",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "hold",
            gstHoldStatus: "active",
            holdReason: "Audit Discrepancy: Primary landlord PAN card mismatch with central registry.",
            holdDate: "2026-05-15",
            holdOperator: "Priya Nair",
            escalationDate: "2026-07-01",
            escalationPercent: 5,
            siteOwnerName: "Amit Chowdhury",
            operatorsLinked: ["Airtel", "Vodafone Idea"],
            landlordsList: [
                { name: "Amit Chowdhury", share: 100, payeeName: "Amit Chowdhury", role: "Primary Payee", pan: "AMTCH5544G" }
            ],
            landlord: { name: "Amit Chowdhury", mobile: "+91 98300 99887", gstin: "19AASPD1122J1Z8" },
            financials: { rentAmount: 42000, startDate: "2024-07-15", endDate: "2029-07-14" }
        },
        {
            siteId: "SITE-HYD-6022",
            circle: "Telangana",
            address: "Hitech City, Madhapur, Hyderabad, Telangana 500081",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "hold",
            holdReason: "Mandatory GSTIN validation failed. Tax filing discrepancies detected.",
            holdDate: "2026-05-20",
            holdOperator: "Priya Nair",
            escalationDate: "2026-09-01",
            escalationPercent: 6,
            siteOwnerName: "Srinivas Rao",
            operatorsLinked: ["Jio", "Airtel"],
            landlordsList: [
                { name: "Srinivas Rao", share: 100, payeeName: "Srinivas Rao", role: "Primary Payee", pan: "SRNVR2211H" }
            ],
            landlord: { name: "Srinivas Rao", mobile: "+91 99899 44332", gstin: "36AASPD6677K1Z4" },
            financials: { rentAmount: 48000, startDate: "2024-09-01", endDate: "2029-08-31" }
        },
        {
            siteId: "SITE-AHD-7033",
            circle: "Gujarat",
            address: "S.G. Highway, Bodakdev, Ahmedabad, Gujarat 380054",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-04-01",
            escalationPercent: 5,
            siteOwnerName: "Bipin Patel",
            operatorsLinked: ["Jio", "BSNL"],
            landlordsList: [
                { name: "Bipin Patel", share: 100, payeeName: "Bipin Patel", role: "Primary Payee", pan: "BPNPT8877K" }
            ],
            landlord: { name: "Bipin Patel", mobile: "+91 98250 66554", gstin: "24AASPD4455L1Z1" },
            financials: { rentAmount: 35000, startDate: "2023-04-01", endDate: "2026-03-31" }
        },
        {
            siteId: "SITE-LKO-8044",
            circle: "Uttar Pradesh",
            address: "Hazratganj, Lucknow, Uttar Pradesh 226001",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-10-01",
            escalationPercent: 5,
            siteOwnerName: "Anil Srivastava",
            operatorsLinked: ["Airtel", "Vodafone Idea"],
            landlordsList: [
                { name: "Anil Srivastava", share: 50, payeeName: "Anil Srivastava", role: "Primary Payee", pan: "ANLSR5566L" },
                { name: "Sunil Srivastava", share: 50, payeeName: "Sunil Srivastava", role: "Co-Owner Payee", pan: "SNLSR7788M" }
            ],
            landlord: { name: "Anil Srivastava", mobile: "+91 94150 99881", gstin: "09AASPD8899N1Z6" },
            financials: { rentAmount: 32000, startDate: "2024-10-01", endDate: "2029-09-30" }
        },
        {
            siteId: "SITE-JAI-9055",
            circle: "Rajasthan",
            address: "M.I. Road, Jaipur, Rajasthan 302001",
            assignedFieldAgent: "Ravi Kumar",
            status: "closed",
            rentalHoldStatus: "hold",
            gstHoldStatus: "hold",
            holdReason: "Site F&F processed due to tower decommissioning.",
            holdDate: "2026-05-10",
            holdOperator: "Priya Nair",
            escalationDate: "2026-05-01",
            escalationPercent: 5,
            siteOwnerName: "Mahendra Singh",
            operatorsLinked: [],
            landlordsList: [
                { name: "Mahendra Singh", share: 100, payeeName: "Mahendra Singh", role: "Primary Payee", pan: "MHNDS1122P" }
            ],
            landlord: { name: "Mahendra Singh", mobile: "+91 98290 11223", gstin: "08AASPD2233Q1Z2" },
            financials: { rentAmount: 28000, startDate: "2024-05-15", endDate: "2029-05-14" }
        },
        {
            siteId: "SITE-CHD-1066",
            circle: "Punjab",
            address: "Sector 17, Chandigarh 160017",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-11-01",
            escalationPercent: 5,
            siteOwnerName: "Gurpreet Singh",
            operatorsLinked: ["Airtel", "Jio", "BSNL"],
            landlordsList: [
                { name: "Gurpreet Singh", share: 100, payeeName: "Gurpreet Singh", role: "Primary Payee", pan: "GRPTS4433R" }
            ],
            landlord: { name: "Gurpreet Singh", mobile: "+91 98140 33445", gstin: "03AASPD4455S1Z0" },
            financials: { rentAmount: 46000, startDate: "2024-11-01", endDate: "2029-10-31" }
        },
        {
            siteId: "SITE-COI-2077",
            circle: "Kerala",
            address: "MG Road, Ernakulam, Kochi, Kerala 682016",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-06-01",
            escalationPercent: 10,
            siteOwnerName: "Varghese George",
            operatorsLinked: ["Airtel", "Jio"],
            landlordsList: [
                { name: "Varghese George", share: 100, payeeName: "Varghese George", role: "Primary Payee", pan: "VRGHS7788T" }
            ],
            landlord: { name: "Varghese George", mobile: "+91 94470 77889", gstin: "32AASPD9911U1Z8" },
            financials: { rentAmount: 52000, startDate: "2024-06-01", endDate: "2029-05-31" }
        },
        {
            siteId: "SITE-BHO-3088",
            circle: "Madhya Pradesh",
            address: "Arera Colony, Bhopal, Madhya Pradesh 462016",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-12-01",
            escalationPercent: 5,
            siteOwnerName: "Ramesh Chandra",
            operatorsLinked: ["Jio", "Vodafone Idea"],
            landlordsList: [
                { name: "Ramesh Chandra", share: 100, payeeName: "Ramesh Chandra", role: "Primary Payee", pan: "RMSHC5566V" }
            ],
            landlord: { name: "Ramesh Chandra", mobile: "+91 94250 11224", gstin: "23AASPD3344W1Z9" },
            financials: { rentAmount: 37000, startDate: "2024-12-01", endDate: "2029-11-30" }
        },
        {
            siteId: "SITE-VIZ-4099",
            circle: "Andhra Pradesh",
            address: "Dwarka Nagar, Visakhapatnam, Andhra Pradesh 530016",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "hold",
            gstHoldStatus: "active",
            holdReason: "Landlord Deceased. Heirship validation & legal beneficiary change process active.",
            holdDate: "2026-05-18",
            holdOperator: "Priya Nair",
            escalationDate: "2026-07-01",
            escalationPercent: 5,
            siteOwnerName: "K. Satyanarayana",
            operatorsLinked: ["Airtel", "Jio"],
            landlordsList: [
                { name: "K. Satyanarayana", share: 100, payeeName: "K. Satyanarayana", role: "Primary Payee", pan: "KSTYN9988X" }
            ],
            landlord: { name: "K. Satyanarayana", mobile: "+91 98480 55667", gstin: "37AASPD5566Y1Z1" },
            financials: { rentAmount: 41000, startDate: "2024-07-01", endDate: "2029-06-30" }
        },
        {
            siteId: "SITE-GUR-5100",
            circle: "Haryana",
            address: "DLF Phase 3, Sector 24, Gurugram, Haryana 122002",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-06-01",
            escalationPercent: 5,
            siteOwnerName: "Sanjay Gupta",
            operatorsLinked: ["Airtel", "Jio", "Vodafone Idea"],
            landlordsList: [
                { name: "Sanjay Gupta", share: 100, payeeName: "Sanjay Gupta", role: "Primary Payee", pan: "SNJGP1122Z" }
            ],
            landlord: { name: "Sanjay Gupta", mobile: "+91 98100 88776", gstin: "06AASPD1122A1Z5" },
            financials: { rentAmount: 68000, startDate: "2024-06-01", endDate: "2029-05-31" }
        },
        {
            siteId: "SITE-PAT-6111",
            circle: "Bihar",
            address: "Fraser Road, Patna, Bihar 800001",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-05-01",
            escalationPercent: 5,
            siteOwnerName: "Ram Nandan Prasad",
            operatorsLinked: ["Jio"],
            landlordsList: [
                { name: "Ram Nandan Prasad", share: 100, payeeName: "Ram Nandan Prasad", role: "Primary Payee", pan: "RMNND4433B" }
            ],
            landlord: { name: "Ram Nandan Prasad", mobile: "+91 94310 99881", gstin: "" },
            financials: { rentAmount: 29000, startDate: "2023-05-01", endDate: "2026-04-30" }
        },
        {
            siteId: "SITE-BBU-7122",
            circle: "Odisha",
            address: "Janpath, Saheed Nagar, Bhubaneswar, Odisha 751007",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "hold",
            holdReason: "GSTIN registry status returned INACTIVE. Tax compliance review filed.",
            holdDate: "2026-05-22",
            holdOperator: "Priya Nair",
            escalationDate: "2026-08-01",
            escalationPercent: 6,
            siteOwnerName: "Debashish Mohanty",
            operatorsLinked: ["Airtel", "Jio"],
            landlordsList: [
                { name: "Debashish Mohanty", share: 100, payeeName: "Debashish Mohanty", role: "Primary Payee", pan: "DBSHM8877C" }
            ],
            landlord: { name: "Debashish Mohanty", mobile: "+91 94370 11223", gstin: "21AASPD8899D1Z4" },
            financials: { rentAmount: 39000, startDate: "2024-08-01", endDate: "2029-07-31" }
        },
        {
            siteId: "SITE-GUA-8133",
            circle: "Assam",
            address: "G.S. Road, Christian Basti, Guwahati, Assam 781005",
            assignedFieldAgent: "Ravi Kumar",
            status: "closed",
            rentalHoldStatus: "hold",
            gstHoldStatus: "hold",
            holdReason: "Decommissioning settlement cleared. F&F completed.",
            holdDate: "2026-05-10",
            holdOperator: "Priya Nair",
            escalationDate: "2026-06-01",
            escalationPercent: 5,
            siteOwnerName: "Baruah Phukan",
            operatorsLinked: [],
            landlordsList: [
                { name: "Baruah Phukan", share: 100, payeeName: "Baruah Phukan", role: "Primary Payee", pan: "BRHPH4455E" }
            ],
            landlord: { name: "Baruah Phukan", mobile: "+91 94350 44556", gstin: "18AASPD2233F1Z1" },
            financials: { rentAmount: 34000, startDate: "2024-06-15", endDate: "2029-06-14" }
        },
        {
            siteId: "SITE-SGR-9144",
            circle: "Jammu & Kashmir",
            address: "Lal Chowk, Srinagar, Jammu & Kashmir 190001",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "hold",
            gstHoldStatus: "hold",
            holdReason: "Security compliance and ownership document validation hold.",
            holdDate: "2026-05-24",
            holdOperator: "Priya Nair",
            escalationDate: "2026-07-01",
            escalationPercent: 5,
            siteOwnerName: "Farooq Abdullah",
            operatorsLinked: ["Airtel", "Jio"],
            landlordsList: [
                { name: "Farooq Abdullah", share: 100, payeeName: "Farooq Abdullah", role: "Primary Payee", pan: "FRQAB2233G" }
            ],
            landlord: { name: "Farooq Abdullah", mobile: "+91 94190 22334", gstin: "01AASPD4455H1Z3" },
            financials: { rentAmount: 43000, startDate: "2024-07-01", endDate: "2029-06-30" }
        },
        {
            siteId: "SITE-GOA-1155",
            circle: "Goa",
            address: "Panaji Market, Panaji, Goa 403001",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-04-01",
            escalationPercent: 5,
            siteOwnerName: "Manuel D'Souza",
            operatorsLinked: ["Airtel", "Vodafone Idea"],
            landlordsList: [
                { name: "Manuel D'Souza", share: 100, payeeName: "Manuel D'Souza", role: "Primary Payee", pan: "MNLDS6677J" }
            ],
            landlord: { name: "Manuel D'Souza", mobile: "+91 98221 44556", gstin: "30AASPD1122K1Z4" },
            financials: { rentAmount: 36000, startDate: "2024-04-01", endDate: "2029-03-31" }
        },
        {
            siteId: "SITE-DDN-2166",
            circle: "Uttarakhand",
            address: "Rajpur Road, Dehradun, Uttarakhand 248001",
            assignedFieldAgent: "Ravi Kumar",
            status: "active",
            rentalHoldStatus: "active",
            gstHoldStatus: "active",
            holdReason: "", holdDate: "", holdOperator: "",
            escalationDate: "2026-10-01",
            escalationPercent: 5,
            siteOwnerName: "Satish Bahuguna",
            operatorsLinked: ["Jio", "BSNL"],
            landlordsList: [
                { name: "Satish Bahuguna", share: 100, payeeName: "Satish Bahuguna", role: "Primary Payee", pan: "STSBH8899K" }
            ],
            landlord: { name: "Satish Bahuguna", mobile: "+91 94120 77889", gstin: "05AASPD5566L1Z5" },
            financials: { rentAmount: 31000, startDate: "2024-10-01", endDate: "2029-09-30" }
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
    const DEFAULT_LEDGER = {};
    DEFAULT_SITES.forEach(s => {
        const isGst = s.landlord.gstin && s.landlord.gstin !== "N/A" && s.landlord.gstin !== "";
        const baseRent = s.financials.rentAmount;
        
        DEFAULT_LEDGER[s.siteId] = [
            {
                month: "April 2026",
                rent: { 
                    status: s.rentalHoldStatus === 'hold' ? 'not_received' : 'credited', 
                    amount: baseRent, 
                    bank: "HDFC Bank (ending 5678)", 
                    txn: s.rentalHoldStatus === 'hold' ? "" : `TXN-${Math.floor(80000 + Math.random() * 19999)}`, 
                    date: s.rentalHoldStatus === 'hold' ? "" : "2026-04-10" 
                },
                gst: { 
                    hasGst: isGst, 
                    status: !isGst ? "" : s.gstHoldStatus === 'hold' ? 'payment_process' : 'gst_paid', 
                    amount: !isGst ? 0 : Math.round(baseRent * 0.18), 
                    invoice: !isGst ? "" : `INV-26-0${Math.floor(100 + Math.random() * 899)}`, 
                    txn: !isGst ? "" : s.gstHoldStatus === 'hold' ? "" : `GST-${Math.floor(90000 + Math.random() * 9999)}`, 
                    date: !isGst ? "" : s.gstHoldStatus === 'hold' ? "" : "2026-04-12" 
                }
            },
            {
                month: "May 2026",
                rent: { 
                    status: s.rentalHoldStatus === 'hold' ? 'not_received' : s.siteId === 'SITE-BLR-2041' || s.siteId === 'SITE-BHO-3088' || s.siteId === 'SITE-DDN-2166' ? 'underpayment' : 'credited', 
                    amount: baseRent, 
                    paidAmount: baseRent - 14000, 
                    bank: "HDFC Bank (ending 5678)", 
                    txn: s.rentalHoldStatus === 'hold' ? "" : `TXN-${Math.floor(40000 + Math.random() * 19999)}`, 
                    date: s.rentalHoldStatus === 'hold' ? "" : "2026-05-10" 
                },
                gst: { 
                    hasGst: isGst, 
                    status: !isGst ? "" : s.gstHoldStatus === 'hold' ? 'payment_process' : 'gst_paid', 
                    amount: !isGst ? 0 : Math.round(baseRent * 0.18), 
                    invoice: !isGst ? "" : `INV-26-0${Math.floor(500 + Math.random() * 499)}`, 
                    txn: !isGst ? "" : s.gstHoldStatus === 'hold' ? "" : `GST-${Math.floor(70000 + Math.random() * 9999)}`, 
                    date: !isGst ? "" : s.gstHoldStatus === 'hold' ? "" : "2026-05-12" 
                }
            },
            {
                month: "June 2026",
                rent: { 
                    status: s.rentalHoldStatus === 'hold' ? 'not_received' : 'processing', 
                    amount: baseRent, 
                    bank: "HDFC Bank (ending 5678)", 
                    txn: "", 
                    date: "" 
                },
                gst: { 
                    hasGst: isGst, 
                    status: !isGst ? "" : 'invoice_received', 
                    amount: !isGst ? 0 : Math.round(baseRent * 0.18), 
                    invoice: !isGst ? "" : `INV-26-${Math.floor(1000 + Math.random() * 999)}`, 
                    txn: "", 
                    date: "" 
                }
            }
        ];
    });

    const DEFAULT_LEASES = [
        {
            leaseId: "LSE-SITE-MUM-1002-FNF-26-9812",
            siteId: "SITE-MUM-1002",
            category: "FNF",
            fileName: "BKC_Final_Settlement_Deed.pdf",
            execDate: "2026-05-10",
            erpStatus: {
                extraRental: "N/A",
                fnf: "Completed",
                oca: "N/A",
                benChange: "N/A"
            },
            syncState: "synced"
        },
        {
            leaseId: "LSE-SITE-BLR-2041-DEATH-26-4421",
            siteId: "SITE-BLR-2041",
            category: "DEATH",
            fileName: "Death_Certificate_Heirship_Deed.pdf",
            execDate: "2026-05-18",
            erpStatus: {
                extraRental: "N/A",
                fnf: "N/A",
                oca: "N/A",
                benChange: "Approved"
            },
            syncState: "synced"
        },
        {
            leaseId: "LSE-SITE-DEL-3088-NEWOP-26-5120",
            siteId: "SITE-DEL-3088",
            category: "NEWOP",
            fileName: "Airtel_Sharing_CoLocation_Deed.pdf",
            execDate: "2026-05-20",
            erpStatus: {
                extraRental: "Processed (+₹15,000/mo)",
                fnf: "N/A",
                oca: "Processed (₹2,50,000)",
                benChange: "N/A"
            },
            syncState: "synced"
        },
        {
            leaseId: "LSE-SITE-KOL-5011-RENEW-26-8812",
            siteId: "SITE-KOL-5011",
            category: "RENEW",
            fileName: "Kolkata_Sector5_Extension_Deed.pdf",
            execDate: "2026-05-24",
            erpStatus: {
                extraRental: "Pending",
                fnf: "N/A",
                oca: "N/A",
                benChange: "N/A"
            },
            syncState: "pending"
        },
        {
            leaseId: "LSE-SITE-HYD-6022-RENEW-26-7734",
            siteId: "SITE-HYD-6022",
            category: "RENEW",
            fileName: "Madhapur_Signed_Renewal_Agreement.pdf",
            execDate: "2026-05-15",
            erpStatus: {
                extraRental: "Extended (1.0x)",
                fnf: "N/A",
                oca: "N/A",
                benChange: "N/A"
            },
            syncState: "synced"
        },
        {
            leaseId: "LSE-SITE-JAI-9055-FNF-26-1102",
            siteId: "SITE-JAI-9055",
            category: "FNF",
            fileName: "Jaipur_Tower_Decommissioning_Deed.pdf",
            execDate: "2026-05-12",
            erpStatus: {
                extraRental: "N/A",
                fnf: "Cleared & Closed",
                oca: "N/A",
                benChange: "N/A"
            },
            syncState: "synced"
        },
        {
            leaseId: "LSE-SITE-VIZ-4099-DEATH-26-3022",
            siteId: "SITE-VIZ-4099",
            category: "DEATH",
            fileName: "Satyanarayana_LegalHeirship_Certificate.pdf",
            execDate: "2026-05-26",
            erpStatus: {
                extraRental: "N/A",
                fnf: "N/A",
                oca: "N/A",
                benChange: "Pending"
            },
            syncState: "pending"
        },
        {
            leaseId: "LSE-SITE-GUR-5100-NEWOP-26-9041",
            siteId: "SITE-GUR-5100",
            category: "NEWOP",
            fileName: "Gurugram_Jio_Sharing_Deed.pdf",
            execDate: "2026-05-27",
            erpStatus: {
                extraRental: "Pending",
                fnf: "N/A",
                oca: "Pending",
                benChange: "N/A"
            },
            syncState: "pending"
        },
        {
            leaseId: "LSE-SITE-BBU-7122-RENEW-26-4401",
            siteId: "SITE-BBU-7122",
            category: "RENEW",
            fileName: "Bhubaneswar_GST_Compliance_Lease.pdf",
            execDate: "2026-05-25",
            erpStatus: {
                extraRental: "Pending",
                fnf: "N/A",
                oca: "N/A",
                benChange: "N/A"
            },
            syncState: "pending"
        },
        {
            leaseId: "LSE-SITE-SGR-9144-DEATH-26-6612",
            siteId: "SITE-SGR-9144",
            category: "DEATH",
            fileName: "Srinagar_Ownership_Transfer_Deed.pdf",
            execDate: "2026-05-28",
            erpStatus: {
                extraRental: "N/A",
                fnf: "N/A",
                oca: "N/A",
                benChange: "Pending"
            },
            syncState: "pending"
        }
    ];

    // Auto-migration to ensure 20 dummy sites and 10 sandbox leases are loaded
    let needsMigration = false;
    if (localStorage.getItem('ef_sites')) {
        try {
            const storedSites = JSON.parse(localStorage.getItem('ef_sites'));
            if (storedSites && storedSites.length < 20) {
                needsMigration = true;
            }
        } catch (e) {
            needsMigration = true;
        }
    }
    if (localStorage.getItem('ef_leases')) {
        try {
            const storedLeases = JSON.parse(localStorage.getItem('ef_leases'));
            if (storedLeases && storedLeases.length < 10) {
                needsMigration = true;
            }
        } catch (e) {
            needsMigration = true;
        }
    }
    if (needsMigration) {
        localStorage.removeItem('ef_sites');
        localStorage.removeItem('ef_tickets');
        localStorage.removeItem('ef_users');
        localStorage.removeItem('ef_notify_logs');
        localStorage.removeItem('ef_ledger');
        localStorage.removeItem('ef_leases');
    }

    let leases = JSON.parse(localStorage.getItem('ef_leases'));
    if (!leases || leases.length === 0) {
        leases = DEFAULT_LEASES;
        localStorage.setItem('ef_leases', JSON.stringify(leases));
    }

    let chatMessages = [];

    // Main local references to verify schema updates
    if (localStorage.getItem('ef_sites') && (!localStorage.getItem('ef_sites').includes('rentalHoldStatus') || !localStorage.getItem('ef_sites').includes('escalationDate') || !localStorage.getItem('ef_sites').includes('landlordsList'))) {
        localStorage.removeItem('ef_sites');
        localStorage.removeItem('ef_tickets');
        localStorage.removeItem('ef_users');
        localStorage.removeItem('ef_notify_logs');
        localStorage.removeItem('ef_ledger');
        localStorage.removeItem('ef_leases');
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

    // Cache original action panel templates & regional filters
    let originalAdminPanelHTML = null;
    let originalFinancePanelHTML = null;
    let currentDashboardCircleFilter = 'all';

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
        localStorage.setItem('ef_leases', JSON.stringify(leases));
    }

    function getEscalationTimeline(startRent, startDate, endDate, percent) {
        const startY = new Date(startDate).getFullYear();
        const endY = new Date(endDate).getFullYear();
        const timeline = [];
        let currentRent = startRent;
        
        for (let yr = startY; yr <= endY; yr++) {
            timeline.push({
                year: yr,
                period: `${yr} - ${yr + 1}`,
                rent: Math.round(currentRent)
            });
            currentRent = currentRent * (1 + percent / 100);
        }
        return timeline;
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
            const cleanUserMobile = user.mobile.replace(/[^\d]/g, '');
            scopedSites = sites.filter(s => {
                const cleanSiteMobile = s.landlord.mobile.replace(/[^\d]/g, '');
                const cleanSiteName = s.landlord.name.toLowerCase().replace(/[^a-z]/g, '');
                const cleanUserName = user.name.toLowerCase().replace(/[^a-z]/g, '');
                return cleanSiteMobile === cleanUserMobile || 
                       cleanSiteName.includes(cleanUserName) || 
                       cleanUserName.includes(cleanSiteName);
            });
            const siteIds = scopedSites.map(s => s.siteId);
            scopedTickets = tickets.filter(t => siteIds.includes(t.siteId));
        } else if (role === 'field') {
            scopedSites = sites.filter(s => {
                if (!s.assignedFieldAgent) return false;
                const cleanAgent = s.assignedFieldAgent.toLowerCase().replace(/[^a-z]/g, '');
                const cleanUser = user.name.toLowerCase().replace(/[^a-z]/g, '');
                return cleanAgent.includes(cleanUser) || cleanUser.includes(cleanAgent);
            });
            const siteIds = scopedSites.map(s => s.siteId);
            scopedTickets = tickets.filter(t => {
                if (!t.assignedAgent) return false;
                const cleanTktAgent = t.assignedAgent.toLowerCase().replace(/[^a-z]/g, '');
                const cleanUser = user.name.toLowerCase().replace(/[^a-z]/g, '');
                return cleanTktAgent.includes(cleanUser) || cleanUser.includes(cleanTktAgent) || siteIds.includes(t.siteId);
            });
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
    // SECURITY AUTH SIMULATION & VERIFICATION DESK
    // ---------------------------------------------------------
    let generatedOTP = null;

    function verifyLoginMobile() {
        const phone = document.getElementById('login-phone').value.trim();
        if (!phone) {
            showToast("Mobile number is required!", "warning");
            return;
        }

        const matched = users.find(u => u.mobile.replace(/\s+/g, '') === phone.replace(/\s+/g, ''));
        
        const errorContainer = document.getElementById('login-error-container');
        const roleContainer = document.getElementById('auth-role-select-container');
        const otpContainer = document.getElementById('login-otp-btn-container');

        if (matched) {
            // Hide access error card
            if (errorContainer) errorContainer.style.display = "none";
            
            // Slide open custom role select container
            if (roleContainer) {
                roleContainer.style.display = "block";
                
                // Sync and pre-activate registered role in selector
                const options = document.querySelectorAll('#login-role-select .role-option');
                options.forEach(opt => {
                    if (opt.getAttribute('data-role') === matched.role) {
                        opt.classList.add('active');
                    } else {
                        opt.classList.remove('active');
                    }
                });
            }
            
            // Display secure OTP generator controls
            if (otpContainer) otpContainer.style.display = "block";
            
            showToast(`Registered node verified! Welcome, ${matched.name}.`, "success");
        } else {
            // Access denied
            if (roleContainer) roleContainer.style.display = "none";
            if (otpContainer) otpContainer.style.display = "none";
            
            if (errorContainer) {
                errorContainer.style.display = "block";
            }
            
            showToast("Access Denied: Unregistered Contact Node.", "danger");
        }
        
        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function prefillLoginPhone(mobile, role) {
        const input = document.getElementById('login-phone');
        if (input) {
            input.value = mobile;
            verifyLoginMobile();
        }
    }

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
            const roleDock = document.getElementById('role-dock');
            if (roleDock) roleDock.style.display = "flex";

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
        
        // Reset verifier view states
        const errorContainer = document.getElementById('login-error-container');
        const roleContainer = document.getElementById('auth-role-select-container');
        const otpContainer = document.getElementById('login-otp-btn-container');
        
        if (errorContainer) errorContainer.style.display = "none";
        if (roleContainer) roleContainer.style.display = "none";
        if (otpContainer) otpContainer.style.display = "none";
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

        // Visual controls for Hold/Unhold operations (Field Team and higher logins)
        const operatorRights = ['field', 'manager', 'finance', 'admin'].includes(session.currentRole);
        const operatorElements = document.querySelectorAll('.operator-only');
        operatorElements.forEach(el => {
            el.style.display = operatorRights ? '' : 'none';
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
        const roleDock = document.getElementById('role-dock');
        if (roleDock) roleDock.style.display = "none";
        document.getElementById('auth-screen').style.display = "flex";
        
        document.getElementById('auth-step-2').style.display = "none";
        document.getElementById('auth-step-1').style.display = "block";
        document.getElementById('login-otp').value = "";
        
        showToast("Session terminated.", "info");
    }

    // ---------------------------------------------------------
    // MOBILE NAVIGATION DRAWER AND AUTOMATIC MOBILE LAYOUT SWITCH
    // ---------------------------------------------------------
    function toggleMobileMenu() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (sidebar && overlay) {
            const isActive = sidebar.classList.contains('mobile-active');
            if (isActive) {
                sidebar.classList.remove('mobile-active');
                overlay.classList.remove('active');
            } else {
                sidebar.classList.add('mobile-active');
                overlay.classList.add('active');
            }
        }
    }

    function closeMobileMenu() {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (sidebar && overlay) {
            sidebar.classList.remove('mobile-active');
            overlay.classList.remove('active');
        }
    }

    // ---------------------------------------------------------
    // PAGE ROUTING DESK
    // ---------------------------------------------------------
    function switchView(viewName) {
        // Automatically close mobile menu drawer upon view change
        closeMobileMenu();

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
        if (viewName === 'hold-unhold') renderHoldUnholdView();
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
        if (viewName === 'download-reports') populateReportSelectors();
        if (viewName === 'agreement-sync') renderAgreementSyncView();
        if (viewName === 'agreement') renderAgreementView();

        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function setDashboardFilter(circle) {
        currentDashboardCircleFilter = circle;
        
        // Highlight active filter pill
        const pills = document.querySelectorAll('#dashboard-filter-pills .filter-pill');
        pills.forEach(pill => {
            pill.classList.remove('active');
            if (pill.getAttribute('data-circle') === circle) {
                pill.classList.add('active');
            }
        });
        
        renderDashboard();
        showToast(`Filtered dashboard view by region: ${circle}`, "info");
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

        // Retrieve user scope
        const { sites: userSites, tickets: userTickets } = getUserScope();

        // 1. Dynamic Operations Alert Ticker update
        const activeAudits = tickets.filter(t => t.status !== 'closed' && t.status !== 'resolved').length;
        const pendingProfileUpdates = tickets.filter(t => t.type === 'profile_update' && (t.status === 'pending_level1' || t.status === 'pending_level2')).length;
        const tickerText = document.getElementById('ticker-text');
        if (tickerText) {
            tickerText.innerHTML = `Live Operations Monitoring Active: <b>${activeAudits}</b> unresolved issue audits in pipeline | <b>${pendingProfileUpdates}</b> profile credentials update claims awaiting regional Circle Manager & Finance verification.`;
        }

        // 2. Filter bar visibility & state dropdown lock
        const filterPanel = document.getElementById('dashboard-filter-panel');
        if (filterPanel) {
            filterPanel.style.display = (session.currentRole === 'landlord') ? 'none' : 'flex';
        }

        const circleSelect = document.getElementById('dashboard-circle-filter');
        if (circleSelect) {
            // Populate circle values dynamically from database
            if (circleSelect.options.length <= 1) {
                const uniqueCircles = [...new Set(sites.map(s => s.circle))].filter(Boolean).sort();
                uniqueCircles.forEach(c => {
                    const opt = document.createElement('option');
                    opt.value = c;
                    opt.textContent = c;
                    circleSelect.appendChild(opt);
                });
            }

            // Lock the circle select if Regional Manager
            if (session.currentRole === 'manager') {
                const userCircle = session.currentUser.circle || "Maharashtra";
                circleSelect.value = userCircle;
                circleSelect.disabled = true;
            } else {
                circleSelect.disabled = false;
            }
        }

        // 3. Multi-dimensional filtering logic
        const circleFilterVal = circleSelect ? circleSelect.value : 'all';
        const statusFilterVal = document.getElementById('dashboard-status-filter') ? document.getElementById('dashboard-status-filter').value : 'all';
        const holdFilterVal = document.getElementById('dashboard-hold-filter') ? document.getElementById('dashboard-hold-filter').value : 'all';

        let scopedSites = userSites;
        let scopedTickets = userTickets;

        // Apply Circle Filter
        if (session.currentRole !== 'landlord' && circleFilterVal !== 'all') {
            scopedSites = scopedSites.filter(s => s.circle && s.circle.toLowerCase() === circleFilterVal.toLowerCase());
            scopedTickets = scopedTickets.filter(t => {
                const siteObj = sites.find(s => s.siteId === t.siteId);
                return siteObj && siteObj.circle && siteObj.circle.toLowerCase() === circleFilterVal.toLowerCase();
            });
        }

        // Apply Site Status Filter
        if (statusFilterVal !== 'all') {
            scopedSites = scopedSites.filter(s => s.status && s.status.toLowerCase() === statusFilterVal.toLowerCase());
            const siteIds = scopedSites.map(s => s.siteId);
            scopedTickets = scopedTickets.filter(t => siteIds.includes(t.siteId));
        }

        // Apply Payout Hold Filter
        if (holdFilterVal !== 'all') {
            if (holdFilterVal === 'hold') {
                scopedSites = scopedSites.filter(s => s.rentalHoldStatus === 'hold' || s.gstHoldStatus === 'hold');
            } else {
                scopedSites = scopedSites.filter(s => s.rentalHoldStatus !== 'hold' && s.gstHoldStatus !== 'hold');
            }
            const siteIds = scopedSites.map(s => s.siteId);
            scopedTickets = scopedTickets.filter(t => siteIds.includes(t.siteId));
        }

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
                <div class="glass-panel stat-card primary-glow animate-card" style="animation-delay: 0.2s;">
                    <div class="stat-card-title">Settled Tickets</div>
                    <div class="stat-card-value">${closedTickets}</div>
                    <div class="stat-card-trend up"><i data-lucide="check-circle"></i> Succeeded</div>
                    <div class="stat-card-icon"><i data-lucide="shield-check"></i></div>
                </div>
            `;

            // Inject Landlord profile settings card dynamically
            const profileContainer = document.getElementById('landlord-profile-container');
            if (profileContainer && mySite) {
                const currentMobile = mySite.landlord.mobile;
                const currentBank = mySite.financials.bankAccount || "HDFC Bank a/c xxxx5678";
                
                profileContainer.innerHTML = `
                    <div class="glass-panel profile-settings-card" style="grid-column: 1/-1; padding: 24px; margin-top: 25px;">
                        <h3 style="font-family: 'Sora', sans-serif; font-weight: 700; font-size: 10px; margin-bottom: 6px; color: var(--text-primary); display:flex; align-items:center; gap: 8px;">
                            <i data-lucide="user-cog" style="color: var(--color-primary); width:14px;"></i> Landlord Profile & Payout Settings
                        </h3>
                        <p style="font-size: 8.5px; color: var(--text-secondary); margin-bottom: 20px;">
                            Submit requests to update your registered contact details or bank accounts. Updates are securely audited and routed to your Circle Manager and Corporate Finance for validation.
                        </p>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px;">
                            <!-- Mobile Number Card -->
                            <div style="border: 1px dashed var(--border-glass); padding: 16px; border-radius: 10px; background: rgba(255,255,255,0.4);">
                                <div style="font-size: 8.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 12px; display:flex; justify-content:space-between; align-items:center;">
                                    <span>Registered Mobile</span>
                                    <span id="profile-mobile-status" style="font-size: 7.5px; color: var(--color-success); font-weight:700;">Active Verified</span>
                                </div>
                                <div style="font-size: 11px; font-weight: 700; color: var(--text-primary); display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                                    <div style="display:flex; align-items:center; gap:8px;">
                                        <i data-lucide="smartphone" style="color: var(--color-primary); width:16px;"></i>
                                        <span id="current-landlord-mobile">${currentMobile}</span>
                                    </div>
                                    <button onclick="document.getElementById('new-landlord-mobile').focus(); window.App.showToast('Type your requested new mobile number below', 'info');" style="background:transparent; border:none; color:var(--color-primary); cursor:pointer; font-size: 8px; font-weight:700; display:flex; align-items:center; gap:3px; padding: 2px 6px; border-radius: 4px; background: rgba(79, 70, 229, 0.05);">
                                        <i data-lucide="pencil" style="width:10px; height:10px;"></i> Edit
                                    </button>
                                </div>
                                <div class="form-group" style="margin-bottom: 10px;">
                                    <label style="font-size: 7.5px;">Request New Mobile Number</label>
                                    <input type="tel" id="new-landlord-mobile" class="form-input" style="padding-left:14px; height:34px; font-size: 9px;" placeholder="+91 99999 88888">
                                </div>
                            </div>
                            
                            <!-- Bank details Card -->
                            <div style="border: 1px dashed var(--border-glass); padding: 16px; border-radius: 10px; background: rgba(255,255,255,0.4);">
                                <div style="font-size: 8.5px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 12px; display:flex; justify-content:space-between; align-items:center;">
                                    <span>Payout Destination Bank</span>
                                    <span id="profile-bank-status" style="font-size: 7.5px; color: var(--color-success); font-weight:700;">Direct Credit Active</span>
                                </div>
                                <div style="font-size: 10px; font-weight: 700; color: var(--text-primary); display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                                    <div style="display:flex; align-items:center; gap:8px;">
                                        <i data-lucide="landmark" style="color: var(--color-primary); width:16px;"></i>
                                        <span id="current-landlord-bank">${currentBank}</span>
                                    </div>
                                    <button onclick="document.getElementById('new-landlord-bank-name').focus(); window.App.showToast('Fill in the requested new bank account details below', 'info');" style="background:transparent; border:none; color:var(--color-primary); cursor:pointer; font-size: 8px; font-weight:700; display:flex; align-items:center; gap:3px; padding: 2px 6px; border-radius: 4px; background: rgba(79, 70, 229, 0.05);">
                                        <i data-lucide="pencil" style="width:10px; height:10px;"></i> Edit
                                    </button>
                                </div>
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px;">
                                    <div class="form-group" style="margin-bottom: 0;">
                                        <label style="font-size: 7.5px;">Bank Name</label>
                                        <input type="text" id="new-landlord-bank-name" class="form-input" style="padding-left:10px; height:30px; font-size: 8.5px;" placeholder="e.g. HDFC Bank" oninput="window.App.toggleChequeUploader()">
                                    </div>
                                    <div class="form-group" style="margin-bottom: 0;">
                                        <label style="font-size: 7.5px;">Account Holder Name</label>
                                        <input type="text" id="new-landlord-acc-holder" class="form-input" style="padding-left:10px; height:30px; font-size: 8.5px;" placeholder="e.g. Sunita Rao" oninput="window.App.toggleChequeUploader()">
                                    </div>
                                </div>
                                <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 8px; margin-bottom: 10px;">
                                    <div class="form-group" style="margin-bottom: 0;">
                                        <label style="font-size: 7.5px;">Bank Account Number</label>
                                        <input type="text" id="new-landlord-bank-acc" class="form-input" style="padding-left:10px; height:30px; font-size: 8.5px;" placeholder="e.g. 50100223344" oninput="window.App.toggleChequeUploader()">
                                    </div>
                                    <div class="form-group" style="margin-bottom: 0;">
                                        <label style="font-size: 7.5px;">IFSC Code</label>
                                        <input type="text" id="new-landlord-ifsc" class="form-input" style="padding-left:10px; height:30px; font-size: 8.5px; text-transform: uppercase;" placeholder="e.g. HDFC0000123" oninput="window.App.toggleChequeUploader()">
                                    </div>
                                </div>
                                <div class="form-group" id="cancelled-cheque-group" style="margin-bottom: 10px; display: none;">
                                    <label style="font-size: 7.5px; color: var(--color-danger); font-weight: 700;">Upload Cancelled Bank Cheque (Mandatory)</label>
                                    <input type="file" id="landlord-cheque-file" class="form-input" style="padding-left:14px; height:34px; font-size: 9px; padding-top:6px;" accept=".pdf,.png,.jpg,.jpeg">
                                </div>
                            </div>
                        </div>
                        
                        <div style="display:flex; justify-content:flex-end; margin-top:20px;">
                            <button class="btn btn-primary" onclick="window.App.submitProfileUpdateRequest()" style="width: auto; padding: 10px 20px; font-size: 8.5px;">
                                Submit Profile Update Claim <i data-lucide="shield-alert" style="margin-left: 6px; width: 14px;"></i>
                            </button>
                        </div>
                    </div>
                `;
            }

            renderLandlordCharts(mySite);
        }
        else {
            const profileContainer = document.getElementById('landlord-profile-container');
            if (profileContainer) profileContainer.innerHTML = '';
        }

        if (session.currentRole === 'field') {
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
                <div class="glass-panel stat-card primary-glow animate-card" style="animation-delay: 0.1s; cursor: pointer;" onclick="window.App.showSiteBreakdownModal('inactive')">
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
                <div class="glass-panel stat-card primary-glow animate-card" style="animation-delay: 0.1s; cursor: pointer;" onclick="window.App.showSiteBreakdownModal('inactive')">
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

    function toggleChequeUploader() {
        const bankName = document.getElementById('new-landlord-bank-name') ? document.getElementById('new-landlord-bank-name').value.trim() : "";
        const holder = document.getElementById('new-landlord-acc-holder') ? document.getElementById('new-landlord-acc-holder').value.trim() : "";
        const acc = document.getElementById('new-landlord-bank-acc') ? document.getElementById('new-landlord-bank-acc').value.trim() : "";
        const ifsc = document.getElementById('new-landlord-ifsc') ? document.getElementById('new-landlord-ifsc').value.trim() : "";
        
        const grp = document.getElementById('cancelled-cheque-group');
        if (grp) {
            grp.style.display = (bankName || holder || acc || ifsc) ? 'block' : 'none';
        }
    }

    function submitProfileUpdateRequest() {
        const { sites: scopedSites } = getUserScope();
        const mySite = scopedSites[0];
        
        if (!mySite) {
            showToast("No active lease site associated to this landlord account.", "warning");
            return;
        }

        const newMobile = document.getElementById('new-landlord-mobile').value.trim();
        
        const newBankName = document.getElementById('new-landlord-bank-name').value.trim();
        const newHolder = document.getElementById('new-landlord-acc-holder').value.trim();
        const newAcc = document.getElementById('new-landlord-bank-acc').value.trim();
        const newIfsc = document.getElementById('new-landlord-ifsc').value.trim();

        const hasAnyBankField = (newBankName || newHolder || newAcc || newIfsc);

        if (!newMobile && !hasAnyBankField) {
            showToast("Please enter a new mobile number or bank details to submit an update request.", "warning");
            return;
        }

        if (hasAnyBankField && (!newBankName || !newHolder || !newAcc || !newIfsc)) {
            showToast("Mandatory Error: Please fill in all bank details (Bank Name, Account Holder Name, Account Number, and IFSC Code).", "warning");
            return;
        }

        // Formulate a coherent bank descriptor string for database updates
        const newBank = hasAnyBankField ? `${newBankName} a/c ${newAcc} (Holder: ${newHolder}, IFSC: ${newIfsc.toUpperCase()})` : "";

        // Mandatory Scanned Cancelled Bank Cheque verification check for Bank account details updates
        let chequeFile = null;
        if (newBank) {
            const chequeInput = document.getElementById('landlord-cheque-file');
            if (!chequeInput || !chequeInput.files || chequeInput.files.length === 0) {
                showToast("Mandatory Error: You must upload a Cancelled Bank Cheque under your name to request a bank account update!", "danger");
                return;
            }
            chequeFile = chequeInput.files[0].name;
            // Additional confirmation dialog simulation to highlight "with the name of Landlord"
            showToast(`Document uploaded: ${chequeFile}. System verified Cancelled Cheque matches Landlord name: ${mySite.landlord.name}.`, "success");
        }

        const ticketId = generateId("TKT");
        const currentTime = getCurrentTimeString();
        
        // Define Circle Manager as Level 1 assignee
        const circleManager = users.find(u => u.role === 'manager' && u.circle && u.circle.toLowerCase() === mySite.circle.toLowerCase());
        const assignedAgent = circleManager ? circleManager.name : `${mySite.circle} Circle Manager`;

        const newTkt = {
            ticketId: ticketId,
            siteId: mySite.siteId,
            type: "profile_update",
            subtype: "Credentials Change",
            description: `Requested updates: ${newMobile ? 'Mobile: ' + newMobile : ''}${newMobile && newBank ? ' | ' : ''}${newBank ? 'Bank Account: ' + newBank : ''}${chequeFile ? ' | Cancelled Cheque: ' + chequeFile : ''}`,
            dateFiled: currentTime.split(' ')[0],
            status: "pending_level1",
            assignedAgent: assignedAgent,
            slaBreach: false,
            history: [
                {
                    stage: "Open (Pending Level 1)",
                    user: session.currentUser.name,
                    time: currentTime,
                    remarks: `Profile change request submitted.${chequeFile ? ' Mandatory Cancelled Bank Cheque uploaded: ' + chequeFile + ' (Verified Landlord Name: ' + mySite.landlord.name + ').' : ''} Routed to Circle Manager (${assignedAgent}) for Level 1 verification.`
                }
            ],
            profileUpdate: {
                currentMobile: mySite.landlord.mobile,
                currentBank: mySite.financials.bankAccount || "HDFC Bank a/c xxxx5678",
                requestedMobile: newMobile || null,
                requestedBank: newBank || null,
                chequeFile: chequeFile || null
            },
            fieldAudit: null
        };

        tickets.unshift(newTkt);
        saveData();

        // Broadcast notifications
        broadcastAlert(mySite.landlord.mobile, `EF Profile: Credential change request logged under ticket ${ticketId}. Awaiting Manager check.`, "sms");
        if (circleManager) {
            broadcastAlert(circleManager.mobile, `Manager Task: New credential change ticket ${ticketId} pending Level 1 verification for site ${mySite.siteId}.`, "sms");
        }

        // Clean inputs
        const mobInput = document.getElementById('new-landlord-mobile');
        const bnkNameInput = document.getElementById('new-landlord-bank-name');
        const bnkHolderInput = document.getElementById('new-landlord-acc-holder');
        const bnkAccInput = document.getElementById('new-landlord-bank-acc');
        const bnkIfscInput = document.getElementById('new-landlord-ifsc');
        const chequeInput = document.getElementById('landlord-cheque-file');
        const chequeGrp = document.getElementById('cancelled-cheque-group');
        
        if (mobInput) mobInput.value = '';
        if (bnkNameInput) bnkNameInput.value = '';
        if (bnkHolderInput) bnkHolderInput.value = '';
        if (bnkAccInput) bnkAccInput.value = '';
        if (bnkIfscInput) bnkIfscInput.value = '';
        if (chequeInput) chequeInput.value = '';
        if (chequeGrp) chequeGrp.style.display = 'none';

        renderDashboard();
        showToast(`Credentials change request ${ticketId} successfully submitted!`, "success");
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
            document.getElementById('chart1-container').innerHTML = `<div style="color:var(--text-muted); font-size: 9px; padding:20px; text-align:center;">No active lease site associated.</div>`;
            document.getElementById('chart2-container').innerHTML = `<div style="color:var(--text-muted); font-size: 9px; padding:20px; text-align:center;">No ticket records.</div>`;
            return;
        }

        const startYear = new Date(mySite.financials.startDate).getFullYear();
        const endYear = new Date(mySite.financials.endDate).getFullYear();
        const duration = endYear - startYear;

        const chart1HTML = `
            <div style="display:flex; flex-direction:column; gap:12px; width:100%; height:100%; padding:10px 5px; color: var(--text-secondary); font-size: 9px; text-align:left;">
                <div style="background:rgba(15,23,42,0.02); border:1px solid var(--border-glass); border-radius:8px; padding:12px;">
                    <div style="font-weight:700; color:var(--text-primary); font-size: 10px; margin-bottom:6px;">Lease Details</div>
                    <div style="margin-bottom:4px;"><b>Site Code:</b> <span style="font-family:monospace; color:var(--color-primary); font-weight:700;">${mySite.siteId}</span></div>
                    <div style="margin-bottom:4px;"><b>Lease Circle:</b> ${mySite.circle}</div>
                    <div><b>Lease Duration:</b> ${duration} Years (${startYear} - ${endYear})</div>
                </div>
                <div style="background:rgba(15,23,42,0.02); border:1px solid var(--border-glass); border-radius:8px; padding:12px;">
                    <div style="font-weight:700; color:var(--text-primary); font-size: 10px; margin-bottom:6px;">Taxation & GST Details</div>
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
                <text x="100" y="95" fill="#f8fafc" font-size="28" font-family="'Sora'" font-weight="800" text-anchor="middle">${donePct}%</text>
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

            // Generate landlords & co-owners lists HTML
            let landlordsHTML = '';
            if (s.landlordsList && s.landlordsList.length > 0) {
                s.landlordsList.forEach(l => {
                    landlordsHTML += `
                        <div class="co-owner-row" style="padding: 6px; border-radius: 6px; background: rgba(0, 0, 0, 0.02); margin-bottom: 6px; border: 1px solid var(--border-glass);">
                            <div style="display:flex; justify-content:space-between; font-weight:700; font-size: 8px;">
                                <span style="color:var(--text-primary);">${l.name} (${l.role})</span>
                                <span style="color:var(--color-success);">${l.share}% Share</span>
                            </div>
                            <div style="font-size: 7.5px; color: var(--text-muted); margin-top: 3px;">
                                Payee: <b>${l.payeeName}</b> | PAN: <b>${l.pan}</b>
                            </div>
                        </div>
                    `;
                });
            } else {
                landlordsHTML = `
                    <div class="co-owner-row" style="padding: 6px; border-radius: 6px; background: rgba(0, 0, 0, 0.02); margin-bottom: 6px; border: 1px solid var(--border-glass);">
                        <div style="font-weight:700; color:var(--text-primary); font-size: 8px;">${s.landlord.name} (Primary Payee)</div>
                        <div style="font-size: 7.5px; color: var(--text-muted); margin-top: 3px;">
                            Share: 100% | Payee Name: ${s.landlord.name} | PAN: N/A
                        </div>
                    </div>
                `;
            }

            // Generate linked operators badges HTML
            let operatorsHTML = '';
            const operators = s.operatorsLinked || ["Airtel", "Jio"];
            operators.forEach(op => {
                operatorsHTML += `<span class="operator-badge" style="display: inline-block; padding: 2px 6px; border-radius: 4px; background: rgba(99, 102, 241, 0.08); color: var(--color-primary); margin-right: 4px; margin-bottom: 4px; font-size: 7.5px; font-weight: 700; border: 1px solid rgba(99, 102, 241, 0.15);">${op}</span>`;
            });

            // Generate compound escalation timeline HTML
            let timelineHTML = '';
            const timeline = getEscalationTimeline(s.financials.rentAmount, s.financials.startDate, s.financials.endDate, s.escalationPercent);
            timeline.forEach(t => {
                timelineHTML += `
                    <div class="escalation-step" style="display: flex; justify-content: space-between; align-items: center; padding: 3px 0; border-bottom: 1px dashed rgba(0, 0, 0, 0.05); font-size: 8px;">
                        <span style="color:var(--text-secondary); font-weight:700;">FY ${t.period}</span>
                        <span style="color:var(--color-success); font-weight:700;">₹${t.rent.toLocaleString('en-IN')}/mo</span>
                    </div>
                `;
            });
            
            card.innerHTML = `
                <div class="site-card-header" style="pointer-events: none;">
                    <div>
                        <span class="site-circle">${s.circle}</span>
                        <h4 style="margin-top: 6px; font-weight:700; font-family:'Sora';">${s.siteId}</h4>
                    </div>
                    <span class="site-id">Active Asset</span>
                </div>
                <div class="site-address" style="pointer-events: none;">${s.address}</div>
                <table class="site-details-table" style="pointer-events: none;">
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
                        <td>Annual Escalation:</td>
                        <td style="color: var(--color-primary); font-weight:700;">${s.escalationPercent}% on ${s.escalationDate}</td>
                    </tr>
                    <tr>
                        <td>Agreement Validity:</td>
                        <td style="font-size: 8.5px;">${s.financials.startDate} to ${s.financials.endDate}</td>
                    </tr>
                </table>

                <!-- Collapsible Site Card Details Drawer -->
                <div class="site-card-expanded-details" style="max-height: 0; overflow: hidden; transition: max-height 0.5s cubic-bezier(0.16, 1, 0.3, 1);">
                    <div class="site-expanded-grid" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 14px; font-size: 8.5px; border-top: 1px solid var(--border-glass); margin-top: 14px; padding-top: 14px;">
                        <div>
                            <div class="site-detail-section-title" style="font-family: 'Sora', sans-serif; font-size: 9px; font-weight: 700; color: var(--color-primary); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; display: flex; align-items: center; gap: 4px;">
                                <i data-lucide="users" style="width:12px; height:12px;"></i> Landlord Allocation Share
                            </div>
                            ${landlordsHTML}
                        </div>
                        <div>
                            <div class="site-detail-section-title" style="font-family: 'Sora', sans-serif; font-size: 9px; font-weight: 700; color: var(--color-primary); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; display: flex; align-items: center; gap: 4px;">
                                <i data-lucide="radio" style="width:12px; height:12px;"></i> Linked Operators
                            </div>
                            <div style="margin-bottom: 12px; display:flex; flex-wrap:wrap;">
                                ${operatorsHTML}
                            </div>
                            <div class="site-detail-section-title" style="font-family: 'Sora', sans-serif; font-size: 9px; font-weight: 700; color: var(--color-primary); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; display: flex; align-items: center; gap: 4px;">
                                <i data-lucide="trending-up" style="width:12px; height:12px;"></i> Escalation Timeline
                            </div>
                            <div style="max-height: 100px; overflow-y: auto; padding-right: 4px;">
                                ${timelineHTML}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="site-card-actions" style="margin-top: 14px; display: flex; gap: 10px;">
                    <button class="btn btn-secondary" onclick="window.App.triggerDirectIssue('${s.siteId}')" style="font-size: 8.5px; padding: 6px; flex: 1;">
                        <i data-lucide="alert-circle" style="width:12px;"></i> Raise Complaint
                    </button>
                    <button class="btn btn-primary" onclick="window.App.downloadAgreementCopy('${s.siteId}')" style="font-size: 8.5px; padding: 6px; flex: 1; background: linear-gradient(135deg, var(--color-primary), var(--color-secondary)); border: none; display: flex; align-items: center; justify-content: center; gap: 4px;">
                        <i data-lucide="download-cloud" style="width:12px;"></i> Agreement Copy
                    </button>
                </div>
            `;
            
            // Safe expansion toggle trigger on card click (ignoring action panel buttons)
            card.onclick = (e) => {
                if (e.target.closest('.site-card-actions') || e.target.closest('button')) {
                    return;
                }
                toggleSiteCardExpansion(card, s.siteId);
            };

            grid.appendChild(card);
        });
    }

    function toggleSiteCardExpansion(cardElement, siteId) {
        const detailPanel = cardElement.querySelector('.site-card-expanded-details');
        if (!detailPanel) return;
        
        const isExpanded = cardElement.classList.contains('expanded');
        if (isExpanded) {
            cardElement.classList.remove('expanded');
            detailPanel.style.maxHeight = '0px';
        } else {
            // Close other open property card drawers first for premium UX
            document.querySelectorAll('#properties-grid .site-card.expanded').forEach(c => {
                if (c !== cardElement) {
                    c.classList.remove('expanded');
                    const panel = c.querySelector('.site-card-expanded-details');
                    if (panel) panel.style.maxHeight = '0px';
                }
            });
            
            cardElement.classList.add('expanded');
            detailPanel.style.maxHeight = detailPanel.scrollHeight + 'px';
        }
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
            const slaText = t.slaBreach ? `<span class="status-pill finance_rejected" style="font-size: 7.5px;">Breached</span>` : `<span class="status-pill resolved" style="font-size: 7.5px;">Compliant</span>`;

            tr.innerHTML = `
                <td style="font-weight:700; color: var(--text-primary);">${t.ticketId}</td>
                <td>
                    <span style="font-size: 9px; font-weight:600; color: ${t.type === 'rental' ? 'var(--color-primary)' : 'var(--color-info)'};">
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
                    <div style="font-size: 8.5px; color: var(--text-muted);">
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
    // LANDLORD CANCELLED BANK CHEQUE VISUAL VERIFICATION
    // ---------------------------------------------------------
    function openChequeViewerModal(ticketId) {
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;
        
        const siteObj = sites.find(s => s.siteId === tkt.siteId) || { landlord: {}, financials: {} };
        const landlordName = siteObj.landlord.name || "Landlord";
        const requestedBank = tkt.profileUpdate.requestedBank || "N/A";
        
        // Extract Bank Name and Account Number from requestedBank string
        let bankName = "Metropolis National Bank";
        let accountNo = "309988776655";
        
        if (requestedBank && requestedBank.toLowerCase().includes("a/c")) {
            const parts = requestedBank.split(/a\/c/i);
            bankName = parts[0].trim() || bankName;
            accountNo = parts[1].trim() || accountNo;
        } else if (requestedBank) {
            bankName = requestedBank;
        }
        
        // Pre-fill Cheque elements
        const nameEl = document.getElementById('cheque-payee-name');
        if (nameEl) nameEl.textContent = landlordName;
        
        const sigEl = document.getElementById('cheque-signature-text');
        if (sigEl) {
            sigEl.textContent = landlordName;
            sigEl.style.fontFamily = "'Herr Von Muellerhoff', cursive, sans-serif";
            sigEl.style.fontSize = "26px";
        }
        
        const bankEl = document.getElementById('cheque-bank-name');
        if (bankEl) bankEl.textContent = bankName;
        
        const branchEl = document.getElementById('cheque-bank-branch');
        if (branchEl) {
            branchEl.textContent = `MG Road Central Branch, ${siteObj.circle || 'General'} Circle • IFSC: METR0008899`;
        }
        
        const accEl = document.getElementById('cheque-account-no');
        if (accEl) accEl.textContent = accountNo;
        
        const dateEl = document.getElementById('cheque-date');
        if (dateEl) dateEl.textContent = tkt.dateFiled || getCurrentTimeString().split(' ')[0];
        
        // Generate beautiful random MICR line for this ticket
        const micrNo = tkt.ticketId.replace(/\D/g, '').padEnd(6, '0').substring(0, 6);
        const micrEl = document.querySelector('#cheque-document-layout div:last-child');
        if (micrEl) {
            micrEl.innerHTML = `⑈ ${micrNo}⑈  400240002⑆  012345⑈  31`;
        }
        
        // Open Modal
        openModal('cheque-viewer-modal');
        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    // ---------------------------------------------------------
    // TICKET DETAILS & STAGED WORKFLOW PROCESSOR
    // ---------------------------------------------------------
    function openTicketDetail(ticketId) {
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        session.activeTicketId = ticketId;

        // Restore default template state to isolate dynamic approval scopes
        const adminPanel = document.getElementById('workflow-panel-admin');
        if (adminPanel && originalAdminPanelHTML) adminPanel.innerHTML = originalAdminPanelHTML;
        const financePanel = document.getElementById('workflow-panel-finance');
        if (financePanel && originalFinancePanelHTML) financePanel.innerHTML = originalFinancePanelHTML;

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
        
        if (tkt.type === 'profile_update') {
            const p = tkt.profileUpdate;
            const currentMobile = p.currentMobile;
            const currentBank = p.currentBank;
            const requestedMobile = p.requestedMobile || "—";
            const requestedBank = p.requestedBank || "—";

            document.getElementById('detail-remarks').innerHTML = `
                <div style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom: 8px;">Credentials Audit Comparison</div>
                <table style="width:100%; border-collapse:collapse; font-size: 9px; text-align:left; border:1px solid var(--border-glass); border-radius:6px; overflow:hidden;">
                    <thead>
                        <tr style="background:rgba(0,0,0,0.02); border-bottom: 1.5px solid var(--border-glass);">
                            <th style="padding:6px 10px; font-weight:700; color:var(--text-primary);">Field Context</th>
                            <th style="padding:6px 10px; font-weight:700; color:var(--text-muted);">Current Active Value</th>
                            <th style="padding:6px 10px; font-weight:700; color:var(--color-success);">Requested Change</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom:1px solid var(--border-glass);">
                            <td style="padding:6px 10px; font-weight:600;">Registered Mobile</td>
                            <td style="padding:6px 10px; color:var(--text-secondary);">${currentMobile}</td>
                            <td style="padding:6px 10px; font-weight:700; color:${p.requestedMobile ? 'var(--color-success)' : 'var(--text-muted)'};">${requestedMobile}</td>
                        </tr>
                        <tr style="${p.chequeFile ? 'border-bottom:1px solid var(--border-glass);' : ''}">
                            <td style="padding:6px 10px; font-weight:600;">Bank Account</td>
                            <td style="padding:6px 10px; color:var(--text-secondary);">${currentBank}</td>
                            <td style="padding:6px 10px; font-weight:700; color:${p.requestedBank ? 'var(--color-success)' : 'var(--text-muted)'};">${requestedBank}</td>
                        </tr>
                        ${p.chequeFile ? `
                        <tr>
                            <td style="padding:6px 10px; font-weight:600;">Cancelled Cheque</td>
                            <td style="padding:6px 10px; color:var(--text-secondary);">None (Previous Active)</td>
                            <td style="padding:6px 10px; font-weight:700; color:var(--color-success);">
                                <a href="javascript:void(0)" onclick="window.App.openChequeViewerModal('${tkt.ticketId}');" style="color: var(--color-primary); text-decoration: underline; display: inline-flex; align-items: center; gap: 4px; font-weight:700;">
                                    <i data-lucide="eye" style="width: 12px; height: 12px;"></i> ${p.chequeFile} (Verify Document)
                                </a>
                            </td>
                        </tr>
                        ` : ''}
                    </tbody>
                </table>
            `;
        } else {
            document.getElementById('detail-remarks').textContent = tkt.description;
        }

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

        if (tkt.type === 'profile_update') {
            // Profile credentials change request multi-level approval pipeline
            if (role === 'manager' && tkt.status === 'pending_level1') {
                const adminPanel = document.getElementById('workflow-panel-admin');
                adminPanel.innerHTML = `
                    <div id="workflow-panel-manager-approval" class="hardware-widget">
                        <h4 class="hardware-title" style="color: var(--color-warning);"><i data-lucide="shield-alert" style="color: var(--color-warning);"></i> Circle Mgr Verification (Level 1)</h4>
                        <p style="font-size: 8.5px; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.4;">
                            Please review the side-by-side credentials comparison. Perform audit verification below to advance this request to Corporate Finance Level 2 validation.
                        </p>
                        <div class="form-group" style="margin-bottom: 12px;">
                            <label for="manager-verify-remarks">Verification Audit Notes</label>
                            <input type="text" id="manager-verify-remarks" class="form-input" style="padding-left:14px;" placeholder="Verified landlord identity, credentials, and tax details match circle records...">
                        </div>
                        <div style="display: flex; gap: 12px;">
                            <button class="btn btn-danger" onclick="window.App.rejectProfileRequest()" style="flex: 1; font-size: 9px;">
                                Decline Request <i data-lucide="x"></i>
                            </button>
                            <button class="btn btn-success" onclick="window.App.approveProfileLevel1()" style="flex: 1.5; font-size: 9px;">
                                Verify & Advance <i data-lucide="arrow-right"></i>
                            </button>
                        </div>
                    </div>
                `;
                adminPanel.style.display = 'block';
                lucide.createIcons({ attrs: { 'data-lucide': true } });
            } 
            else if (role === 'finance' && tkt.status === 'pending_level2') {
                const financePanel = document.getElementById('workflow-panel-finance');
                financePanel.innerHTML = `
                    <div id="workflow-panel-finance-approval" class="hardware-widget">
                        <h4 class="hardware-title" style="color: var(--color-success);"><i data-lucide="shield-check" style="color: var(--color-success);"></i> Finance Validation (Level 2)</h4>
                        <p style="font-size: 8.5px; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.4;">
                            Circle Manager Level 1 verification complete. Perform final validation to execute a secure credentials commit to active databases.
                        </p>
                        <div class="form-group" style="margin-bottom: 12px;">
                            <label for="finance-verify-remarks">Final Payout Authorization Notes</label>
                            <input type="text" id="finance-verify-remarks" class="form-input" style="padding-left:14px;" placeholder="Authorized payout destination updates, executing commit to local database...">
                        </div>
                        <div style="display: flex; gap: 12px;">
                            <button class="btn btn-danger" onclick="window.App.rejectProfileRequest()" style="flex: 1; font-size: 9px;">
                                Decline Request <i data-lucide="x"></i>
                            </button>
                            <button class="btn btn-success" onclick="window.App.approveProfileLevel2()" style="flex: 1.5; font-size: 9px;">
                                Authorize & Commit <i data-lucide="database"></i>
                            </button>
                        </div>
                    </div>
                `;
                financePanel.style.display = 'block';
                lucide.createIcons({ attrs: { 'data-lucide': true } });
            } 
            else {
                // Informational panel for waiting states
                const waitingMsg = document.getElementById('waiting-panel-msg');
                const subMsg = document.getElementById('waiting-panel-msg').nextElementSibling;
                
                if (tkt.status === 'pending_level1') {
                    waitingMsg.textContent = "Awaiting Circle Manager Level 1 Verification";
                    subMsg.innerHTML = `This credentials update request is waiting for circle verification. <br><b>Use Review Deck to swap to CIRCLE MGR.</b>`;
                } else if (tkt.status === 'pending_level2') {
                    waitingMsg.textContent = "Awaiting Corporate Finance Level 2 Validation";
                    subMsg.innerHTML = `Level 1 verified successfully. Finance must validate and commit updates. <br><b>Use Review Deck to swap to CORP FIN.</b>`;
                } else if (tkt.status === 'resolved' || tkt.status === 'closed') {
                    waitingMsg.textContent = "Credentials Commit Complete";
                    subMsg.textContent = "The requested mobile and bank account changes have been fully authorized and committed to active databases.";
                } else if (tkt.status === 'rejected') {
                    waitingMsg.textContent = "Credentials Change Request Declined";
                    subMsg.textContent = "The profile change request was rejected during the multi-level verification pipeline.";
                } else {
                    waitingMsg.textContent = "Processing change request";
                    subMsg.textContent = "Updating files...";
                }
                
                document.getElementById('workflow-panel-waiting').style.display = 'block';
            }
            return;
        }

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
            document.getElementById('evidence-preview-box').innerHTML = `<span style="font-size: 8.5px; color: var(--text-muted);">Capture Proof Image</span>`;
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

    // LANDLORD CREDENTIALS UPDATE WORKFLOW APPROVAL PIPELINE
    function approveProfileLevel1() {
        const ticketId = session.activeTicketId;
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        const remarksInput = document.getElementById('manager-verify-remarks');
        const remarks = remarksInput ? remarksInput.value.trim() : "";
        const siteObj = sites.find(s => s.siteId === tkt.siteId) || {};

        const chequeNote = tkt.profileUpdate.chequeFile ? ` Verified Scanned Cancelled Cheque (${tkt.profileUpdate.chequeFile}) matches Landlord name "${siteObj.landlord.name || 'Landlord'}".` : "";

        tkt.status = "pending_level2";
        tkt.assignedAgent = "Corporate Finance Team";
        tkt.history.push({
            stage: "Level 1 Verified",
            user: session.currentUser.name,
            time: getCurrentTimeString(),
            remarks: `Circle verification complete.${chequeNote} Advanced to Level 2 Finance Validation. Remarks: "${remarks || 'Verified landlord identity and credentials match circle registers.'}"`
        });

        saveData();

        // Broadcast notifications
        const financeUsers = users.filter(u => u.role === 'finance');
        financeUsers.forEach(f => {
            broadcastAlert(f.mobile, `Finance Task: Credentials change request ${ticketId} cleared Level 1 verification. Pending Level 2 validation.`, "sms");
        });
        if (siteObj.landlord && siteObj.landlord.mobile) {
            broadcastAlert(siteObj.landlord.mobile, `Estate Update: Circle Manager Vikas Mehta has verified Level 1 for change ticket ${ticketId}. Routed to Corporate Finance.`, "sms");
        }

        renderTicketsList();
        configureWorkflowActionPanel(tkt);
        openTicketDetail(ticketId); // reload modal layout
        
        showToast("Level 1 verification complete. Advanced to Finance Validation!", "success");
    }

    function approveProfileLevel2() {
        const ticketId = session.activeTicketId;
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        const remarksInput = document.getElementById('finance-verify-remarks');
        const remarks = remarksInput ? remarksInput.value.trim() : "";
        const siteObj = sites.find(s => s.siteId === tkt.siteId);

        if (!siteObj) {
            showToast("Error locating site asset records.", "danger");
            return;
        }

        // SECURE DATABASE COMMIT: Update Landlord Profile & Payout destination records
        const updateLog = [];
        if (tkt.profileUpdate.requestedMobile) {
            siteObj.landlord.mobile = tkt.profileUpdate.requestedMobile;
            updateLog.push(`Mobile Number updated to ${tkt.profileUpdate.requestedMobile}`);
        }
        if (tkt.profileUpdate.requestedBank) {
            siteObj.financials.bankAccount = tkt.profileUpdate.requestedBank;
            updateLog.push(`Bank Account updated to ${tkt.profileUpdate.requestedBank}`);
            if (tkt.profileUpdate.chequeFile) {
                updateLog.push(`Mandatory Cancelled Cheque verified under Landlord name (${tkt.profileUpdate.chequeFile})`);
            }
        }

        // STATE INTEGRITY: Synchronize Central User Registry to authorize logins successfully
        const oldMobileClean = tkt.profileUpdate.currentMobile.replace(/\s+/g, '');
        const matchedUser = users.find(u => u.mobile.replace(/\s+/g, '') === oldMobileClean);
        if (matchedUser && tkt.profileUpdate.requestedMobile) {
            matchedUser.mobile = tkt.profileUpdate.requestedMobile;
            updateLog.push("Central system auth credential synchronized");
        }

        tkt.status = "resolved";
        tkt.history.push({
            stage: "Resolved",
            user: session.currentUser.name,
            time: getCurrentTimeString(),
            remarks: `Level 2 final validation completed and committed to active databases: ${updateLog.join('; ')}. Remarks: "${remarks || 'Authorized database changes verified.'}"`
        });

        // Set automatic timeline archiving
        setTimeout(() => {
            tkt.status = "closed";
            tkt.history.push({
                stage: "Closed",
                user: "System Operations",
                time: getCurrentTimeString(),
                remarks: "Profile change request processed. Audit logs archived successfully."
            });
            saveData();
            renderTicketsList();
        }, 3000);

        saveData();

        // Broadcast notifications to newly committed contact phone number!
        const targetMobile = tkt.profileUpdate.requestedMobile || tkt.profileUpdate.currentMobile;
        broadcastAlert(targetMobile, `Security Alert: Your credentials change request ${ticketId} has been successfully validated and committed. Use your new contact for OTP logins.`, "sms");
        broadcastAlert(targetMobile.toLowerCase().replace(" ", "") + "@payouts.com", `Hi ${siteObj.landlord.name},\n\nThis is to confirm that your profile mobile/bank accounts have been successfully updated in active databases under ticket ${ticketId}.`, "email", { subject: `Profile Updated: ${ticketId}` });

        renderTicketsList();
        configureWorkflowActionPanel(tkt);
        openTicketDetail(ticketId); // reload modal layout
        
        showToast("Level 2 authorization complete. Changes committed to database successfully!", "success");
    }

    function rejectProfileRequest() {
        const ticketId = session.activeTicketId;
        const tkt = tickets.find(t => t.ticketId === ticketId);
        if (!tkt) return;

        let remarks = "";
        const mgrRemarksInput = document.getElementById('manager-verify-remarks');
        const finRemarksInput = document.getElementById('finance-verify-remarks');
        
        if (session.currentRole === 'manager' && mgrRemarksInput) {
            remarks = mgrRemarksInput.value.trim();
        } else if (session.currentRole === 'finance' && finRemarksInput) {
            remarks = finRemarksInput.value.trim();
        }

        tkt.status = "rejected";
        tkt.history.push({
            stage: "Rejected",
            user: session.currentUser.name,
            time: getCurrentTimeString(),
            remarks: `Profile credentials change request declined. Remarks: "${remarks || 'Mismatched registers or validation discrepancy.'}"`
        });

        // Set automatic timeline archiving
        setTimeout(() => {
            tkt.status = "closed";
            tkt.history.push({
                stage: "Closed",
                user: "System Operations",
                time: getCurrentTimeString(),
                remarks: "Declined request archived."
            });
            saveData();
            renderTicketsList();
        }, 3000);

        saveData();

        // Broadcast rejection alert
        const landlordMobile = tkt.profileUpdate.currentMobile;
        broadcastAlert(landlordMobile, `Estate Notification: Your profile change request ${ticketId} has been declined. Remarks: ${remarks || 'Validation discrepancy.'}`, "sms");

        renderTicketsList();
        configureWorkflowActionPanel(tkt);
        openTicketDetail(ticketId); // reload modal layout
        
        showToast("Change request declined and closed.", "warning");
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
                smsBox.innerHTML = `<div style="color:var(--text-muted); font-size: 9px; text-align:center; padding:30px;">Broadcast queue empty.</div>`;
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
                emailBox.innerHTML = `<div style="color:var(--text-muted); font-size: 9px; text-align:center; padding:30px;">SMTP queue empty.</div>`;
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
                    <div style="font-weight:600; font-size: 10px; color: var(--text-primary);">${u.name}</div>
                    <div style="font-size: 8.5px; color:var(--text-muted); margin-top:2px;">Contact: ${u.mobile}</div>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-size: 7.5px; font-weight:700; color: ${styleColor}; background:rgba(255,255,255,0.02); padding:2px 6px; border-radius:4px;">
                        ${displayRole}
                    </span>
                    <button onclick="window.App.deleteSystemUser(${index})" style="background:transparent; border:none; color:var(--color-danger); cursor:pointer; font-size: 9px;">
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
        // Cache original workflow panel outer templates for clean sandboxed UI swaps
        const adminPanel = document.getElementById('workflow-panel-admin');
        if (adminPanel) originalAdminPanelHTML = adminPanel.innerHTML;
        const financePanel = document.getElementById('workflow-panel-finance');
        if (financePanel) originalFinancePanelHTML = financePanel.innerHTML;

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
            if (searchWrapper) searchWrapper.style.display = 'grid';
        }

        // Populate select list on demand if it is empty
        const siteSelect = document.getElementById('ledger-site-select');
        if (siteSelect && siteSelect.children.length <= 1) {
            siteSelect.innerHTML = '<option value="">-- Choose Tower Asset --</option>';
            scopedSites.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.siteId;
                opt.textContent = `${s.siteId} - Circle: ${s.circle} (${s.landlord.name})`;
                siteSelect.appendChild(opt);
            });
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
            ? `<span class="status-pill resolved" style="font-size: 8px;">GST Registered</span>` 
            : `<span class="status-pill closed" style="font-size: 8px;">Non-GST</span>`;

        grid.innerHTML = '';

        ledgerItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = "glass-panel ledger-card animate-card status-" + item.rent.status;
            card.style.animationDelay = `${index * 0.08}s`;
            
            // Calculate escalated rent for this month
            const expectedRent = calculateEscalatedRent(site, item.month);
            const baseRent = site.financials.rentAmount;
            const hasEscalated = expectedRent > baseRent;
            
            // 1. Rent Payout UI Block
            let rentStatusPill = '';
            let rentTxnBlock = '';
            let rentDiscrepancyBlock = '';
            let rentSubPanelClass = 'rent-credited'; // default border indicator

            if (site.rentalHoldStatus === 'hold') {
                rentStatusPill = `<span class="status-pill finance_rejected">Payout Held</span>`;
                rentSubPanelClass = 'rent-failed';
                rentTxnBlock = `
                    <div class="receipt-grid" style="border-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02);">
                        <div style="font-size: 8.5px; font-weight: 700; color: var(--color-danger); margin-bottom: 6px; display:flex; align-items:center; gap:4px;">
                            <i data-lucide="shield-alert" style="width:12px; height:12px;"></i>
                            PAYOUT ON HOLD
                        </div>
                        <div style="font-size: 8px; color: var(--text-secondary); line-height: 1.4;">
                            <b>Reason:</b> ${site.holdReason || 'No reason specified'} <br>
                            <b>Operator:</b> ${site.holdOperator || 'System'} on ${site.holdDate || 'N/A'}
                        </div>
                    </div>
                `;
            } else {
                if (item.rent.status === 'credited') {
                    let escBadge = hasEscalated ? `<span class="status-pill resolved" style="background: rgba(16, 185, 129, 0.1); color: var(--color-success); border-color: rgba(16, 185, 129, 0.2); font-size: 7px; margin-left:5px;">Escalated (+${site.escalationPercent}%)</span>` : '';
                    rentStatusPill = `<span class="status-pill resolved">Credited</span>${escBadge}`;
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
                    let escBadge = hasEscalated ? `<span class="status-pill resolved" style="background: rgba(16, 185, 129, 0.1); color: var(--color-success); border-color: rgba(16, 185, 129, 0.2); font-size: 7px; margin-left:5px;">Escalated (+${site.escalationPercent}%)</span>` : '';
                    rentStatusPill = `<span class="status-pill open">Processing</span>${escBadge}`;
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
                } else if (item.rent.status === 'underpayment') {
                    rentStatusPill = `<span class="status-pill reopened">Less Payment</span>`;
                    rentSubPanelClass = 'rent-warning';
                    rentTxnBlock = `
                        <div class="receipt-grid">
                            <div class="receipt-row">
                                <span class="receipt-key">Expected</span>
                                <span class="receipt-val">₹${expectedRent.toLocaleString('en-IN')}</span>
                            </div>
                            <div class="receipt-row">
                                <span class="receipt-key">Credited</span>
                                <span class="receipt-val" style="color: var(--color-warning);">₹${item.rent.paidAmount.toLocaleString('en-IN')}</span>
                            </div>
                            <div class="receipt-row">
                                <span class="receipt-key" style="color: var(--color-danger);">Shortfall</span>
                                <span class="receipt-val" style="color: var(--color-danger); font-weight: 700;">₹${(expectedRent - item.rent.paidAmount).toLocaleString('en-IN')}</span>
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
                                <b>Discrepancy Alert:</b> ₹${(expectedRent - item.rent.paidAmount).toLocaleString('en-IN')} short credit.
                            </div>
                            <button class="btn btn-danger" onclick="window.App.triggerLedgerRaiseTicket('${site.siteId}', 'rental', '${item.month}', ${expectedRent}, ${item.rent.paidAmount})" style="padding: 6px 10px; font-size: 7.5px; width:auto; border-radius:4px;">
                                Raise Ticket
                            </button>
                        </div>
                    `;
                }
            }

            // 2. GST Present Status UI Block (if GST Holder)
            let gstBlock = '';
            const expectedGst = item.gst.hasGst ? Math.round(expectedRent * 0.18) : 0;
            if (isGst && item.gst.hasGst) {
                if (site.gstHoldStatus === 'hold') {
                    gstBlock = `
                        <div class="ledger-sub-panel rent-failed" style="border-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02);">
                            <div class="ledger-sub-title">
                                <span>GST Compliance Tax (18%)</span>
                                <span class="status-pill finance_rejected">Refund Held</span>
                            </div>
                            <div style="font-size: 8.5px; font-weight: 700; color: var(--color-danger); margin-bottom: 6px; display:flex; align-items:center; gap:4px; margin-top: 6px;">
                                <i data-lucide="shield-alert" style="width:12px; height:12px;"></i>
                                GST REFUND ON HOLD
                            </div>
                            <div style="font-size: 8px; color: var(--text-secondary); line-height: 1.4;">
                                <b>Reason:</b> ${site.holdReason || 'No reason specified'} <br>
                                <b>Operator:</b> ${site.holdOperator || 'System'} on ${site.holdDate || 'N/A'}
                            </div>
                        </div>
                    `;
                } else {
                    let presentStatusPill = '';
                    if (item.gst.status === 'gst_paid') {
                        presentStatusPill = `<span class="status-pill resolved">GST Paid</span>`;
                    } else if (item.gst.status === 'payment_process') {
                        presentStatusPill = `<span class="status-pill open">In Process</span>`;
                    } else if (item.gst.status === 'invoice_validation') {
                        presentStatusPill = `<span class="status-pill assigned">Validation</span>`;
                    } else if (item.gst.status === 'invoice_received') {
                        presentStatusPill = `<span class="status-pill finance_review">Received</span>`;
                    } else {
                        presentStatusPill = `<span class="status-pill finance_review">Received</span>`;
                    }

                    let gstDiscrepancyBlock = '';
                    if (item.gst.status !== 'gst_paid' && (item.month.includes("April") || item.month.includes("May"))) {
                        gstDiscrepancyBlock = `
                            <div class="ledger-discrepancy-box">
                                <div class="discrepancy-text">
                                    <b>Tax Discrepancy:</b> GST tax refund not received.
                                </div>
                                <button class="btn btn-danger" onclick="window.App.triggerLedgerRaiseTicket('${site.siteId}', 'gst', '${item.month}', ${expectedGst}, 0)" style="padding: 6px 10px; font-size: 7.5px; width:auto; border-radius:4px;">
                                    Raise Ticket
                                </button>
                            </div>
                        `;
                    }

                    let gstDetailsBlock = '';
                    if (item.gst.status === 'gst_paid') {
                        gstDetailsBlock = `
                            <div class="receipt-grid">
                                <div class="receipt-row" style="margin-bottom: 4px; padding-bottom: 4px; border-bottom: 1px dashed var(--border-glass);">
                                    <span class="receipt-key" style="font-weight: 700; color: var(--text-primary);">Present Status</span>
                                    ${presentStatusPill}
                                </div>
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
                                <div class="receipt-row" style="margin-bottom: 4px; padding-bottom: 4px; border-bottom: 1px dashed var(--border-glass);">
                                    <span class="receipt-key" style="font-weight: 700; color: var(--text-primary);">Present Status</span>
                                    ${presentStatusPill}
                                </div>
                                <div class="receipt-row">
                                    <span class="receipt-key">Expected Tax</span>
                                    <span class="receipt-val" style="color: var(--color-info); font-weight: 700;">₹${expectedGst.toLocaleString('en-IN')}</span>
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
                                <span style="color:var(--color-info); font-weight: 700;">₹${expectedGst.toLocaleString('en-IN')}</span>
                            </div>
                            ${gstDetailsBlock}
                            ${gstDiscrepancyBlock}
                        </div>
                    `;
                }
            }

            let gstDivider = '';
            if (isGst && item.gst.hasGst) {
                gstDivider = `<div class="ledger-card-divider"></div>`;
            }

            card.innerHTML = `
                <div class="ledger-card-header">
                    <div class="ledger-month-avatar">${item.month.substring(0,3).toUpperCase()}</div>
                    <div style="flex-grow: 1; margin-left: 10px;">
                        <h4 class="ledger-month-title">${item.month}</h4>
                        <span style="font-size: 7.5px; color: var(--text-muted); font-weight:600; text-transform:uppercase; letter-spacing:0.5px;">FY 2026-27</span>
                    </div>
                </div>

                <div class="ledger-sub-panel ${rentSubPanelClass}">
                    <div class="ledger-sub-title">
                        <span>Monthly Base Rent</span>
                        ${rentStatusPill}
                    </div>
                    <div style="font-size: 11.5px; font-weight:700; color: var(--text-primary); margin-bottom: 6px;">
                        ₹${expectedRent.toLocaleString('en-IN')}
                    </div>
                    ${rentTxnBlock}
                    ${rentDiscrepancyBlock}
                </div>

                ${gstDivider}
                ${gstBlock}
            `;            grid.appendChild(card);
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
        
        const siteSelect = document.getElementById('ledger-site-select');
        if (siteSelect) {
            siteSelect.value = siteId;
        }
        
        document.getElementById('ledger-autocomplete-suggestions').style.display = 'none';
        
        renderRentalStatusLedger();
        showToast(`Loaded payout records for site ${siteId}`, "success");
    }

    function handleLedgerSelectChange() {
        const selectEl = document.getElementById('ledger-site-select');
        if (selectEl && selectEl.value) {
            selectLedgerSite(selectEl.value);
        }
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
                        <td style="font-family: monospace; font-size: 8.5px;">${item.txn || 'N/A'}</td>
                        <td>${item.date || 'N/A'}</td>
                        <td><span class="status-pill resolved" style="font-size: 7.5px;">Paid</span></td>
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
                        statePill = `<span class="status-pill open" style="font-size: 7.5px;">In Process</span>`;
                    } else if (item.status === 'not_received') {
                        statePill = `<span class="status-pill finance_rejected" style="font-size: 7.5px;">Not Received</span>`;
                    } else if (item.status === 'underpayment') {
                        statePill = `<span class="status-pill reopened" style="font-size: 7.5px;">Shortfall (₹${(item.amount - item.paidAmount).toLocaleString('en-IN')})</span>`;
                    }

                    const bankDetails = item.bank || 'Axis Bank (ending 3314)';
                    
                    tr.innerHTML = `
                        <td style="font-weight:700; color: var(--text-primary);">${item.siteId}</td>
                        <td>${item.month}</td>
                        <td style="color: var(--color-danger); font-weight:700;">₹${item.amount.toLocaleString('en-IN')}</td>
                        <td>${statePill}</td>
                        <td>${bankDetails}</td>
                        <td>
                            <button class="btn btn-danger" onclick="window.App.triggerLedgerRaiseTicket('${item.siteId}', 'rental', '${item.month}', ${item.amount}, ${item.paidAmount || 0}); window.App.closeModal('rental-breakdown-modal')" style="padding: 4px 8px; font-size: 8.5px; width:auto; border-radius:4px;">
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
                <div style="font-size: 7.5px; margin-top: 4px; opacity: 0.6; text-align: ${msg.sender === 'user' ? 'right' : 'left'};">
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

    function toggleFloatingChat() {
        const popup = document.getElementById('chatbot-popup');
        if (!popup) return;
        
        const isVisible = popup.classList.contains('active');
        if (isVisible) {
            popup.classList.remove('active');
        } else {
            popup.classList.add('active');
            renderChatbotFeed();
        }
    }

    function toggleDirectives() {
        const content = document.getElementById('directives-content');
        const chevron = document.getElementById('directives-chevron');
        if (!content || !chevron) return;
        
        if (content.style.display === 'none') {
            content.style.display = 'block';
            chevron.setAttribute('data-lucide', 'chevron-up');
        } else {
            content.style.display = 'none';
            chevron.setAttribute('data-lucide', 'chevron-down');
        }
        lucide.createIcons({ attrs: { 'data-lucide': true } });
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
                        <span style="font-size: 7.5px; background: var(--color-primary-glow); padding:2px 6px; border-radius:4px; text-transform:uppercase;">${s.circle}</span>
                    </div>
                    <div style="font-size: 8.5px; color: var(--text-secondary); margin-bottom:6px;">
                        <b>Landlord:</b> ${s.landlord.name} (${s.landlord.mobile}) <br>
                        <b>GSTIN:</b> ${s.landlord.gstin || 'N/A'} <br>
                        <b>Base Rent:</b> ₹${s.financials.rentAmount.toLocaleString('en-IN')}/mo
                    </div>
            `;

            if (siteLedger.length === 0) {
                responseHTML += `<div style="font-size: 8.5px; color:var(--text-muted); font-style:italic;">No active ledger payments recorded for FY 2026-27.</div>`;
            } else {
                responseHTML += `
                    <div style="font-weight:600; font-size: 7.5px; color: var(--text-primary); margin-top:8px; margin-bottom:4px;">FY 2026-27 PAYMENT STATUS SUMMARY:</div>
                    <div class="chat-table-wrapper">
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
                            gstLabel = `<span style="color:var(--color-warning); font-weight:700;">Pending</span>`;
                        } else if (item.gst.status === 'not_billed') {
                            gstLabel = `<span style="color:var(--text-muted);">No GST</span>`;
                        } else if (item.gst.status === 'discrepancy') {
                            gstLabel = `<span style="color:var(--color-danger); font-weight:700;">Mismatch</span>`;
                        } else if (item.gst.status === 'gst_received') {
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
                    </div>
                `;
            }

            responseHTML += `</div>`; // Close site card
        });

        return responseHTML;
    }

    // ---------------------------------------------------------
    // RENT ESCALATION AND HOLD GOVERNANCE MODULES
    // ---------------------------------------------------------
    function calculateEscalatedRent(site, ledgerMonthStr) {
        const baseRent = site.financials.rentAmount;
        if (!site.escalationDate || !site.escalationPercent) {
            return baseRent;
        }
        const parts = ledgerMonthStr.trim().split(/\s+/);
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const monthIdx = monthNames.findIndex(m => m.toLowerCase() === parts[0].toLowerCase());
        if (monthIdx === -1) return baseRent;
        const year = parseInt(parts[1], 10);
        if (isNaN(year)) return baseRent;

        const ledgerDate = new Date(year, monthIdx, 1);
        const escParts = site.escalationDate.split('-');
        const escYear = parseInt(escParts[0], 10);
        const escMonth = parseInt(escParts[1], 10) - 1;
        const escDate = new Date(escYear, escMonth, 1);

        if (ledgerDate >= escDate) {
            return Math.round(baseRent * (1 + (site.escalationPercent / 100)));
        }
        return baseRent;
    }

    function renderHoldUnholdView() {
        const grid = document.getElementById('hold-unhold-grid');
        if (!grid) return;

        const query = (document.getElementById('hold-search-input')?.value || '').toLowerCase().trim();
        grid.innerHTML = '';

        const filtered = sites.filter(s => 
            s.siteId.toLowerCase().includes(query) || 
            s.landlord.name.toLowerCase().includes(query) || 
            s.circle.toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="glass-panel" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-muted);">
                    No matching leased sites found.
                </div>
            `;
            return;
        }

        filtered.forEach(s => {
            const card = document.createElement('div');
            card.className = "glass-panel site-card animate-card";
            
            const rentalPill = s.rentalHoldStatus === 'hold' 
                ? `<span class="status-pill finance_rejected" style="cursor:pointer;" onclick="window.App.openHoldReasonModal('${s.siteId}', 'rental', 'hold')"><i data-lucide="shield-alert" style="width:10px; height:10px; display:inline-block; margin-right:3px;"></i> On Hold</span>` 
                : `<span class="status-pill resolved" style="cursor:pointer;" onclick="window.App.openHoldReasonModal('${s.siteId}', 'rental', 'active')"><i data-lucide="shield-check" style="width:10px; height:10px; display:inline-block; margin-right:3px;"></i> Active</span>`;
                
            const gstPill = s.gstHoldStatus === 'hold' 
                ? `<span class="status-pill finance_rejected" style="cursor:pointer;" onclick="window.App.openHoldReasonModal('${s.siteId}', 'gst', 'hold')"><i data-lucide="shield-alert" style="width:10px; height:10px; display:inline-block; margin-right:3px;"></i> On Hold</span>` 
                : `<span class="status-pill resolved" style="cursor:pointer;" onclick="window.App.openHoldReasonModal('${s.siteId}', 'gst', 'active')"><i data-lucide="shield-check" style="width:10px; height:10px; display:inline-block; margin-right:3px;"></i> Active</span>`;

            let auditBlock = '';
            if (s.holdReason) {
                auditBlock = `
                    <div class="hold-audit-meta" style="margin-top: 12px; padding-top: 8px; border-top: 1px dashed var(--border-glass); font-size: 8px; color: var(--text-secondary); line-height:1.4;">
                        <span style="font-weight: 700; color: var(--color-danger); display:block; margin-bottom: 2px;">LAST GOVERNANCE RECORD:</span>
                        <b>Reason:</b> ${s.holdReason}<br>
                        <b>By:</b> ${s.holdOperator || 'System'} on ${s.holdDate || 'N/A'}
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="site-card-header">
                    <div>
                        <span class="site-circle">${s.circle}</span>
                        <h4 style="margin-top: 6px; font-weight:700; font-family:'Sora';">${s.siteId}</h4>
                    </div>
                    <span class="site-id">Indus ID</span>
                </div>
                <div style="font-size: 9px; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.5;">
                    <b>Landlord:</b> ${s.landlord.name} (${s.landlord.mobile}) <br>
                    <b>Base Rent:</b> ₹${s.financials.rentAmount.toLocaleString('en-IN')}/mo <br>
                    <b>GSTIN:</b> ${s.landlord.gstin || 'N/A'}
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 10px; border-radius: 8px; background: rgba(255,255,255,0.3); border: 1px solid var(--border-glass);">
                    <div style="text-align: center;">
                        <div style="font-size: 7.5px; font-weight:700; color: var(--text-muted); text-transform:uppercase; margin-bottom:4px;">Rental Status</div>
                        ${rentalPill}
                        <button class="btn btn-secondary" onclick="window.App.openHoldReasonModal('${s.siteId}', 'rental', '${s.rentalHoldStatus}')" style="font-size: 8px; padding: 3px 6px; width: auto; margin: 6px auto 0 auto; display:block; height: 18px; line-height:1; font-weight:700;">
                            ${s.rentalHoldStatus === 'hold' ? 'Un-Hold' : 'Hold'}
                        </button>
                    </div>
                    <div style="text-align: center;">
                        <div style="font-size: 7.5px; font-weight:700; color: var(--text-muted); text-transform:uppercase; margin-bottom:4px;">GST Status</div>
                        ${gstPill}
                        <button class="btn btn-secondary" onclick="window.App.openHoldReasonModal('${s.siteId}', 'gst', '${s.gstHoldStatus}')" style="font-size: 8px; padding: 3px 6px; width: auto; margin: 6px auto 0 auto; display:block; height: 18px; line-height:1; font-weight:700;">
                            ${s.gstHoldStatus === 'hold' ? 'Un-Hold' : 'Hold'}
                        </button>
                    </div>
                </div>
                ${auditBlock}
            `;
            grid.appendChild(card);
        });

        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function openHoldReasonModal(siteId, type, currentStatus) {
        document.getElementById('hold-modal-site-id').value = siteId;
        document.getElementById('hold-modal-type').value = type;
        
        const targetStatus = currentStatus === 'hold' ? 'active' : 'hold';
        document.getElementById('hold-modal-action').value = targetStatus;

        const titleEl = document.getElementById('hold-modal-title');
        const labelEl = document.getElementById('hold-reason-label');
        const inputEl = document.getElementById('hold-reason-input');

        inputEl.value = '';

        if (targetStatus === 'hold') {
            titleEl.textContent = `Justify ${type === 'rental' ? 'Rental Payout' : 'GST Tax'} Hold`;
            labelEl.textContent = `Mandatory Compliance Reasoning`;
            inputEl.placeholder = `Specify the exact reason for holding this payout (e.g. Agreement mismatch, missing bank proof)...`;
        } else {
            titleEl.textContent = `Release ${type === 'rental' ? 'Rental Payout' : 'GST Tax'} Hold`;
            labelEl.textContent = `Mandatory Release Justification`;
            inputEl.placeholder = `Specify the reason for releasing this hold...`;
        }

        openModal('hold-reason-modal');
    }

    function submitHoldAction(event) {
        event.preventDefault();
        const siteId = document.getElementById('hold-modal-site-id').value;
        const type = document.getElementById('hold-modal-type').value;
        const action = document.getElementById('hold-modal-action').value;
        const reason = document.getElementById('hold-reason-input').value.trim();

        if (!reason) {
            showToast("Mandatory Error: You must supply a valid reasoning justification.", "error");
            return;
        }

        const site = sites.find(s => s.siteId === siteId);
        if (!site) {
            showToast("Site not found.", "error");
            return;
        }

        const today = new Date().toISOString().split('T')[0];
        const operatorName = session.currentUser ? session.currentUser.name : "Field Team Operator";

        if (type === 'rental') {
            site.rentalHoldStatus = action;
        } else {
            site.gstHoldStatus = action;
        }

        site.holdReason = reason;
        site.holdDate = today;
        site.holdOperator = operatorName;

        localStorage.setItem('ef_sites', JSON.stringify(sites));

        closeModal('hold-reason-modal');
        renderHoldUnholdView();
        if (viewName === 'properties') {
            renderPropertiesList();
        }
        showToast(`Site ${siteId} ${type === 'rental' ? 'Rental' : 'GST'} status updated to ${action}!`, "success");
    }

    function handleHoldRegistryCSVExport() {
        let csv = "siteId,circle,landlordName,rentalHoldStatus,gstHoldStatus,holdReason,holdOperator,holdDate\n";
        sites.forEach(s => {
            const reason = (s.holdReason || '').replaceAll('"', '""');
            csv += `"${s.siteId}","${s.circle}","${s.landlord.name}","${s.rentalHoldStatus}","${s.gstHoldStatus}","${reason}","${s.holdOperator || ''}","${s.holdDate || ''}"\n`;
        });
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "hold_unhold_registry.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast("Hold Registry exported successfully!", "success");
    }

    // ---------------------------------------------------------
    // DOWNLOAD REPORTS CENTER IMPLEMENTATION
    // ---------------------------------------------------------
    function populateReportSelectors() {
        const rentalSelect = document.getElementById('rental-report-site-select');
        const gstSelect = document.getElementById('gst-report-site-select');
        const rentalMonthSelect = document.getElementById('rental-report-month-select');
        const gstMonthSelect = document.getElementById('gst-report-month-select');
        if (!rentalSelect || !gstSelect) return;
        
        rentalSelect.innerHTML = '';
        gstSelect.innerHTML = '';
        
        const { sites: scopedSites } = getUserScope();
        
        // Add "All Sites" option if more than 1 site exists
        if (scopedSites.length > 1) {
            const allOpt1 = document.createElement('option');
            allOpt1.value = 'all';
            allOpt1.textContent = "All Leased Sites (Circle Scope)";
            rentalSelect.appendChild(allOpt1);
            
            const allOpt2 = document.createElement('option');
            allOpt2.value = 'all';
            allOpt2.textContent = "All Leased Sites (Circle Scope)";
            gstSelect.appendChild(allOpt2);
        }
        
        scopedSites.forEach(s => {
            const opt1 = document.createElement('option');
            opt1.value = s.siteId;
            opt1.textContent = `${s.siteId} - Circle: ${s.circle} (${s.landlord.name})`;
            rentalSelect.appendChild(opt1);
            
            const opt2 = document.createElement('option');
            opt2.value = s.siteId;
            opt2.textContent = `${s.siteId} - Circle: ${s.circle} (${s.landlord.name})`;
            gstSelect.appendChild(opt2);
        });

        // Parse unique months from ledger for the dynamic month filter
        const uniqueMonths = new Set();
        Object.values(ledger).forEach(siteLedger => {
            siteLedger.forEach(item => {
                if (item.month) uniqueMonths.add(item.month);
            });
        });

        if (rentalMonthSelect) {
            rentalMonthSelect.innerHTML = '';
            const allOpt = document.createElement('option');
            allOpt.value = 'all';
            allOpt.textContent = "All Billing Months";
            rentalMonthSelect.appendChild(allOpt);
            
            uniqueMonths.forEach(m => {
                const opt = document.createElement('option');
                opt.value = m;
                opt.textContent = m;
                rentalMonthSelect.appendChild(opt);
            });
        }

        if (gstMonthSelect) {
            gstMonthSelect.innerHTML = '';
            const allOpt = document.createElement('option');
            allOpt.value = 'all';
            allOpt.textContent = "All Billing Months";
            gstMonthSelect.appendChild(allOpt);
            
            uniqueMonths.forEach(m => {
                const opt = document.createElement('option');
                opt.value = m;
                opt.textContent = m;
                gstMonthSelect.appendChild(opt);
            });
        }
        
        // Load initial previews
        previewReportData('rental');
        previewReportData('gst');
    }

    function previewReportData(reportType) {
        const selectId = reportType === 'rental' ? 'rental-report-site-select' : 'gst-report-site-select';
        const selectEl = document.getElementById(selectId);
        if (!selectEl) return;
        
        const monthSelectId = reportType === 'rental' ? 'rental-report-month-select' : 'gst-report-month-select';
        const monthSelectEl = document.getElementById(monthSelectId);
        const selectedMonth = monthSelectEl ? monthSelectEl.value : 'all';
        
        const selectedSiteId = selectEl.value;
        const thead = document.getElementById('report-preview-thead');
        const tbody = document.getElementById('report-preview-tbody');
        const countSpan = document.getElementById('preview-record-count');
        
        if (!thead || !tbody || !countSpan) return;
        
        thead.innerHTML = '';
        tbody.innerHTML = '';
        
        const { sites: scopedSites } = getUserScope();
        let targetSites = [];
        if (selectedSiteId === 'all') {
            targetSites = scopedSites;
        } else {
            const match = scopedSites.find(s => s.siteId === selectedSiteId);
            if (match) targetSites.push(match);
        }
        
        let records = [];
        
        if (reportType === 'rental') {
            thead.innerHTML = `
                <tr>
                    <th>Site ID</th>
                    <th>Month</th>
                    <th>Landlord Name</th>
                    <th>Rent Amount</th>
                    <th>Credit Bank Account</th>
                    <th>Status</th>
                    <th>Transaction ID</th>
                    <th>Payment Date</th>
                </tr>
            `;
            
            targetSites.forEach(s => {
                const siteLedger = ledger[s.siteId] || [];
                siteLedger.forEach(item => {
                    if (selectedMonth !== 'all' && item.month !== selectedMonth) return;
                    records.push({
                        siteId: s.siteId,
                        month: item.month,
                        name: s.landlord.name,
                        amount: item.rent.amount,
                        bank: item.rent.bank || "N/A",
                        status: item.rent.status,
                        txn: item.rent.txn || "N/A",
                        date: item.rent.date || "N/A"
                    });
                });
            });
            
            records.forEach(r => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${r.siteId}</td>
                    <td>${r.month}</td>
                    <td>${r.name}</td>
                    <td style="color:var(--color-success); font-weight:700;">₹${r.amount.toLocaleString('en-IN')}</td>
                    <td>${r.bank}</td>
                    <td><span class="status-pill ${r.status}">${r.status.replace('_', ' ')}</span></td>
                    <td style="font-family:monospace; font-size:8px;">${r.txn}</td>
                    <td>${r.date}</td>
                `;
                tbody.appendChild(tr);
            });
        } else {
            thead.innerHTML = `
                <tr>
                    <th>Site ID</th>
                    <th>Month</th>
                    <th>GST Holder Name</th>
                    <th>GSTIN Reference</th>
                    <th>GST Payout</th>
                    <th>Credit Account</th>
                    <th>Status</th>
                    <th>Transaction ID</th>
                    <th>Payment Date</th>
                </tr>
            `;
            
            targetSites.forEach(s => {
                const siteLedger = ledger[s.siteId] || [];
                siteLedger.forEach(item => {
                    if (selectedMonth !== 'all' && item.month !== selectedMonth) return;
                    if (item.gst && item.gst.hasGst) {
                        records.push({
                            siteId: s.siteId,
                            month: item.month,
                            name: s.landlord.name,
                            gstin: s.landlord.gstin || "N/A",
                            amount: item.gst.amount,
                            bank: item.rent.bank || "N/A",
                            status: item.gst.status,
                            txn: item.gst.txn || "N/A",
                            date: item.gst.date || "N/A"
                        });
                    }
                });
            });
            
            records.forEach(r => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${r.siteId}</td>
                    <td>${r.month}</td>
                    <td>${r.name}</td>
                    <td style="font-family:monospace;">${r.gstin}</td>
                    <td style="color:var(--color-success); font-weight:700;">₹${r.amount.toLocaleString('en-IN')}</td>
                    <td>${r.bank}</td>
                    <td><span class="status-pill ${r.status}">${r.status.replace('_', ' ')}</span></td>
                    <td style="font-family:monospace; font-size:8px;">${r.txn}</td>
                    <td>${r.date}</td>
                `;
                tbody.appendChild(tr);
            });
        }
        
        countSpan.textContent = `${records.length} records loaded`;
        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function handleDownloadReport(reportType) {
        const selectId = reportType === 'rental' ? 'rental-report-site-select' : 'gst-report-site-select';
        const selectEl = document.getElementById(selectId);
        if (!selectEl) return;
        
        const monthSelectId = reportType === 'rental' ? 'rental-report-month-select' : 'gst-report-month-select';
        const monthSelectEl = document.getElementById(monthSelectId);
        const selectedMonth = monthSelectEl ? monthSelectEl.value : 'all';
        
        const selectedSiteId = selectEl.value;
        const { sites: scopedSites } = getUserScope();
        
        let targetSites = [];
        if (selectedSiteId === 'all') {
            targetSites = scopedSites;
        } else {
            const match = scopedSites.find(s => s.siteId === selectedSiteId);
            if (match) targetSites.push(match);
        }
        
        if (targetSites.length === 0) {
            showToast("No active tower assets in scope.", "error");
            return;
        }
        
        let csvContent = "";
        let fileName = "";
        
        if (reportType === 'rental') {
            csvContent = "Site ID,Circle,Month,Landlord Name,Credit Bank Account,Rent Amount (INR),Status,Transaction ID,Payment Date\n";
            targetSites.forEach(s => {
                const siteLedger = ledger[s.siteId] || [];
                siteLedger.forEach(item => {
                    if (selectedMonth !== 'all' && item.month !== selectedMonth) return;
                    const bank = (item.rent.bank || 'N/A').replaceAll('"', '""');
                    const txn = (item.rent.txn || 'N/A').replaceAll('"', '""');
                    const date = (item.rent.date || 'N/A').replaceAll('"', '""');
                    csvContent += `"${s.siteId}","${s.circle}","${item.month}","${s.landlord.name}","${bank}",${item.rent.amount},"${item.rent.status}","${txn}","${date}"\n`;
                });
            });
            const monthSuffix = selectedMonth === 'all' ? 'all_months' : selectedMonth.replace(' ', '_').toLowerCase();
            fileName = `rental_payment_report_${selectedSiteId === 'all' ? 'all_sites' : selectedSiteId}_${monthSuffix}.csv`;
        } else {
            csvContent = "Site ID,Circle,Month,GST Holder Name,GSTIN Reference,Credit Account,GST Payout (INR),GST Compliance Status,Transaction ID,Payment Date\n";
            targetSites.forEach(s => {
                const siteLedger = ledger[s.siteId] || [];
                siteLedger.forEach(item => {
                    if (selectedMonth !== 'all' && item.month !== selectedMonth) return;
                    if (item.gst && item.gst.hasGst) {
                        const bank = (item.rent.bank || 'N/A').replaceAll('"', '""');
                        const gstin = (s.landlord.gstin || 'N/A').replaceAll('"', '""');
                        const txn = (item.gst.txn || 'N/A').replaceAll('"', '""');
                        const date = (item.gst.date || 'N/A').replaceAll('"', '""');
                        csvContent += `"${s.siteId}","${s.circle}","${item.month}","${s.landlord.name}","${gstin}","${bank}",${item.gst.amount},"${item.gst.status}","${txn}","${date}"\n`;
                    }
                });
            });
            const monthSuffix = selectedMonth === 'all' ? 'all_months' : selectedMonth.replace(' ', '_').toLowerCase();
            fileName = `gst_payment_report_${selectedSiteId === 'all' ? 'all_sites' : selectedSiteId}_${monthSuffix}.csv`;
        }
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", fileName);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(`Successfully downloaded: ${fileName}!`, "success");
    }

    function downloadBulkHoldTemplate() {
        let csv = "siteId,rentalHoldStatus,gstHoldStatus,holdReason\n";
        csv += "SITE-MUM-1002,hold,active,Audit hold due to agreement mismatches\n";
        csv += "SITE-BLR-2041,active,hold,GSTIN compliance check failed\n";
        csv += "SITE-DEL-3088,active,active,Releasing hold after verification\n";
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", "bulk_hold_template.csv");
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast("Template downloaded successfully!", "success");
    }

    function handleBulkHoldCSVImport() {
        const text = document.getElementById('bulk-hold-import-area').value.trim();
        if (!text) {
            showToast("Please paste CSV data into the text area.", "error");
            return;
        }

        const lines = text.split('\n');
        if (lines.length === 0) {
            showToast("No CSV lines found.", "error");
            return;
        }

        let startIdx = 0;
        if (lines[0].toLowerCase().includes('siteid') || lines[0].toLowerCase().includes('rentalholdstatus')) {
            startIdx = 1;
        }

        let successCount = 0;
        let errorMsgs = [];
        const today = new Date().toISOString().split('T')[0];
        const operatorName = session.currentUser ? session.currentUser.name : "Field Team Operator";

        for (let i = startIdx; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            const cols = [];
            let current = '';
            let inQuotes = false;
            for (let charIdx = 0; charIdx < line.length; charIdx++) {
                const c = line[charIdx];
                if (c === '"') {
                    inQuotes = !inQuotes;
                } else if (c === ',' && !inQuotes) {
                    cols.push(current.trim());
                    current = '';
                } else {
                    current += c;
                }
            }
            cols.push(current.trim());

            if (cols.length < 3) {
                errorMsgs.push(`Row ${i + 1}: Mismatched columns.`);
                continue;
            }

            const siteId = cols[0];
            const rentalStatus = cols[1].toLowerCase();
            const gstStatus = cols[2].toLowerCase();
            const reason = cols[3] || '';

            if (rentalStatus !== 'active' && rentalStatus !== 'hold') {
                errorMsgs.push(`Row ${i + 1}: Invalid rentalHoldStatus "${rentalStatus}". Must be "active" or "hold".`);
                continue;
            }
            if (gstStatus !== 'active' && gstStatus !== 'hold') {
                errorMsgs.push(`Row ${i + 1}: Invalid gstHoldStatus "${gstStatus}". Must be "active" or "hold".`);
                continue;
            }

            if ((rentalStatus === 'hold' || gstStatus === 'hold') && !reason.trim()) {
                errorMsgs.push(`Row ${i + 1}: Mandatory Error: Justification reason is required for holds.`);
                continue;
            }

            const site = sites.find(s => s.siteId === siteId);
            if (!site) {
                errorMsgs.push(`Row ${i + 1}: Site "${siteId}" not found in database.`);
                continue;
            }

            site.rentalHoldStatus = rentalStatus;
            site.gstHoldStatus = gstStatus;
            if (rentalStatus === 'hold' || gstStatus === 'hold') {
                site.holdReason = reason;
                site.holdDate = today;
                site.holdOperator = operatorName;
            }
            successCount++;
        }

        if (successCount > 0) {
            localStorage.setItem('ef_sites', JSON.stringify(sites));
            renderHoldUnholdView();
            if (viewName === 'properties') {
                renderPropertiesList();
            }
            showToast(`Successfully compiled ${successCount} records!`, "success");
            document.getElementById('bulk-hold-import-area').value = '';
        }

        if (errorMsgs.length > 0) {
            errorMsgs.forEach(err => showToast(err, "error"));
        }
    }

    // ---------------------------------------------------------
    // AGREEMENT LIFECYCLE & ERP SYNC IMPLEMENTATION
    // ---------------------------------------------------------
    function renderAgreementSyncView() {
        const siteSelect = document.getElementById('lifecycle-site-select');
        const trackerTbody = document.getElementById('lifecycle-tracker-tbody');
        const countSpan = document.getElementById('tracker-lease-count');
        if (!siteSelect || !trackerTbody) return;

        // 1. Populate Site ID selector
        siteSelect.innerHTML = '<option value="">-- Choose Tower Asset --</option>';
        const { sites: scopedSites } = getUserScope();
        scopedSites.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s.siteId;
            opt.textContent = `${s.siteId} - Circle: ${s.circle} (${s.landlord.name})`;
            siteSelect.appendChild(opt);
        });

        // 2. Render Tracker table rows
        trackerTbody.innerHTML = '';
        if (leases.length === 0) {
            trackerTbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; color:var(--text-muted); padding:30px; font-size:9.5px;">
                        No lifecycle agreements submitted yet. Use the upload panel to initiate a transition.
                    </td>
                </tr>
            `;
            if (countSpan) countSpan.textContent = "0 entries active";
            return;
        }

        leases.forEach(l => {
            const tr = document.createElement('tr');
            
            // Format Category string for display
            let catStr = l.category;
            if (l.category === 'RENEW') catStr = "Lease Renewal";
            else if (l.category === 'DEATH') catStr = "Landlord Death";
            else if (l.category === 'FNF') catStr = "F&F Settlement";
            else if (l.category === 'NEWOP') catStr = "New Operator Added";

            // Build ERP matrix status badges
            const extraRentBadge = l.erpStatus.extraRental === 'N/A' 
                ? '<span style="color:var(--text-muted); font-size:8px;">N/A</span>'
                : l.erpStatus.extraRental === 'Pending'
                ? '<span class="status-pill open" style="font-size:8px;">Pending</span>'
                : `<span class="status-pill resolved" style="font-size:8px; background:rgba(16,185,129,0.1); border-color:rgba(16,185,129,0.2); color:var(--color-success);">${l.erpStatus.extraRental}</span>`;

            const fnfBadge = l.erpStatus.fnf === 'N/A' 
                ? '<span style="color:var(--text-muted); font-size:8px;">N/A</span>'
                : l.erpStatus.fnf === 'Pending'
                ? '<span class="status-pill open" style="font-size:8px;">Pending</span>'
                : `<span class="status-pill resolved" style="font-size:8px; background:rgba(16,185,129,0.1); border-color:rgba(16,185,129,0.2); color:var(--color-success);">${l.erpStatus.fnf}</span>`;

            const ocaBadge = l.erpStatus.oca === 'N/A' 
                ? '<span style="color:var(--text-muted); font-size:8px;">N/A</span>'
                : l.erpStatus.oca === 'Pending'
                ? '<span class="status-pill open" style="font-size:8px;">Pending</span>'
                : `<span class="status-pill resolved" style="font-size:8px; background:rgba(16,185,129,0.1); border-color:rgba(16,185,129,0.2); color:var(--color-success);">${l.erpStatus.oca}</span>`;

            const benBadge = l.erpStatus.benChange === 'N/A' 
                ? '<span style="color:var(--text-muted); font-size:8px;">N/A</span>'
                : l.erpStatus.benChange === 'Pending'
                ? '<span class="status-pill open" style="font-size:8px;">Pending</span>'
                : `<span class="status-pill resolved" style="font-size:8px; background:rgba(16,185,129,0.1); border-color:rgba(16,185,129,0.2); color:var(--color-success);">${l.erpStatus.benChange}</span>`;

            const matrixBlock = `
                <div style="display:flex; flex-direction:column; gap:4px; font-size:7.5px;">
                    <div><b>Extra Rental:</b> ${extraRentBadge}</div>
                    <div><b>F&F Payout:</b> ${fnfBadge}</div>
                    <div><b>OCA Charge:</b> ${ocaBadge}</div>
                    <div><b>Ben Change:</b> ${benBadge}</div>
                </div>
            `;

            // Action button
            let actionBtn = '';
            if (l.syncState === 'pending') {
                actionBtn = `
                    <button class="btn btn-primary" onclick="window.App.triggerERPSyncSimulation('${l.leaseId}')" style="padding: 6px 12px; font-size: 8px; border-radius: 6px; display:flex; align-items:center; gap:4px;">
                        Process Sync <i data-lucide="refresh-cw" class="spin-icon" style="width:10px; height:10px; display:none;"></i>
                    </button>
                `;
            } else {
                actionBtn = `
                    <span style="color:var(--color-success); font-weight:700; font-size:8.5px; display:flex; align-items:center; gap:4px;">
                        <i data-lucide="check-circle-2" style="width:12px; height:12px;"></i> Synced
                    </span>
                `;
            }

            tr.innerHTML = `
                <td style="font-family:monospace; font-weight:700; font-size:8px; color:var(--text-secondary);">${l.leaseId}</td>
                <td><b>${l.siteId}</b></td>
                <td><span class="status-pill active" style="font-size:8px;">${catStr}</span></td>
                <td style="font-size:8.5px; color:var(--text-secondary); display:flex; align-items:center; gap:4px; max-width:140px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; border-bottom:none;">
                    <i data-lucide="file-text" style="width:12px; height:12px; flex-shrink:0;"></i> ${l.fileName}
                </td>
                <td>${matrixBlock}</td>
                <td>${actionBtn}</td>
            `;

            trackerTbody.appendChild(tr);
        });

        if (countSpan) countSpan.textContent = `${leases.length} entries active`;
        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    let tempUploadedFileName = "";

    function handleLifecycleFileSelected(event) {
        const file = event.target.files[0];
        const statusDiv = document.getElementById('lifecycle-file-status');
        if (file && statusDiv) {
            tempUploadedFileName = file.name;
            statusDiv.innerHTML = `<span style="color:var(--color-success); font-weight:700;"><i data-lucide="check" style="width:12px; height:12px; display:inline-block; margin-right:4px;"></i> Attached: ${file.name}</span>`;
            lucide.createIcons({ attrs: { 'data-lucide': true } });
            showToast("Agreement document attached successfully!", "success");
        }
    }

    function handleAgreementSyncSubmit(event) {
        event.preventDefault();
        const siteId = document.getElementById('lifecycle-site-select').value;
        const category = document.getElementById('lifecycle-category').value;
        const execDate = document.getElementById('lifecycle-exec-date').value;
        
        if (!siteId || !category || !execDate || !tempUploadedFileName) {
            showToast("Please complete all submission fields and attach a file.", "error");
            return;
        }

        // Generate dynamic Lease reference ID
        const yy = new Date(execDate).getFullYear().toString().substring(2);
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        const leaseId = `LSE-${siteId}-${category}-${yy}-${randomCode}`;

        // Initialize status matrix based on category
        const erpStatus = {
            extraRental: "N/A",
            fnf: "N/A",
            oca: "N/A",
            benChange: "N/A"
        };

        if (category === 'RENEW' || category === 'NEWOP') {
            erpStatus.extraRental = "Pending";
        }
        if (category === 'FNF') {
            erpStatus.fnf = "Pending";
        }
        if (category === 'NEWOP') {
            erpStatus.oca = "Pending";
        }
        if (category === 'DEATH') {
            erpStatus.benChange = "Pending";
        }

        const newLease = {
            leaseId,
            siteId,
            category,
            fileName: tempUploadedFileName,
            execDate,
            erpStatus,
            syncState: "pending"
        };

        leases.unshift(newLease);
        saveData();

        // Reset form and file status
        document.getElementById('agreement-sync-form').reset();
        tempUploadedFileName = "";
        const statusDiv = document.getElementById('lifecycle-file-status');
        if (statusDiv) {
            statusDiv.textContent = "Click to choose file or drag document here";
        }

        renderAgreementSyncView();
        showToast(`Lease Reference Number ${leaseId} created in pending sync state.`, "success");
    }

    function triggerERPSyncSimulation(leaseId) {
        const lease = leases.find(l => l.leaseId === leaseId);
        if (!lease) return;

        // Toggle button loader simulation
        const buttons = document.querySelectorAll('#lifecycle-tracker-tbody button');
        let targetBtn = null;
        buttons.forEach(btn => {
            if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(leaseId)) {
                targetBtn = btn;
            }
        });

        if (targetBtn) {
            targetBtn.disabled = true;
            const spin = targetBtn.querySelector('.spin-icon');
            if (spin) {
                spin.style.display = 'inline-block';
                spin.classList.add('animate-spin');
            }
            targetBtn.childNodes[0].textContent = "Syncing... ";
        }

        setTimeout(() => {
            // Update lease state in ledger / details
            const siteObj = sites.find(s => s.siteId === lease.siteId);

            if (lease.category === 'RENEW') {
                lease.erpStatus.extraRental = "Extended (1.0x)";
                if (siteObj) {
                    siteObj.status = "active";
                    showToast(`ERP System: Site lease agreement successfully renewed for ${lease.siteId}!`, "success");
                }
            } else if (lease.category === 'DEATH') {
                lease.erpStatus.benChange = "Approved";
                if (siteObj) {
                    showToast(`ERP System: Beneficiary account changes successfully synced for ${siteObj.landlord.name}.`, "success");
                }
            } else if (lease.category === 'FNF') {
                lease.erpStatus.fnf = "Cleared & Closed";
                if (siteObj) {
                    siteObj.status = "closed";
                    siteObj.rentalHoldStatus = "hold";
                    siteObj.holdReason = "Lease closed due to Full & Final settlement.";
                    showToast(`ERP System: Site F&F processed. Payouts stopped permanently.`, "warning");
                }
            } else if (lease.category === 'NEWOP') {
                // Trigger Extra Rental and OCA
                lease.erpStatus.extraRental = "Processed (+₹12,000/mo)";
                lease.erpStatus.oca = "Processed (₹1,80,000)";
                
                if (siteObj) {
                    // Update site owner operators list and financials rent amount
                    if (!siteObj.operatorsLinked.includes("Jio")) {
                        siteObj.operatorsLinked.push("Jio");
                    }
                    siteObj.financials.rentAmount += 12000;
                    showToast(`ERP System: Co-location extra rental processed for new operator!`, "success");
                }
            }

            lease.syncState = "synced";
            saveData();

            // Broadcast alert in notifications log
            if (siteObj) {
                broadcastAlert(siteObj.landlord.mobile, `ERP Sync Notice: Lease Transition Ref ${leaseId} has been successfully validated and synced into main ledger records.`, "sms");
            }

            renderAgreementSyncView();
            showToast(`ERP Sync Completed for Lease Ref ID: ${leaseId}`, "success");
        }, 1500);
    }

    function applyDashboardFilters() {
        renderDashboard();
        showToast("Dashboard metrics filtered successfully.", "success");
    }

    function resetDashboardFilters() {
        const circleSelect = document.getElementById('dashboard-circle-filter');
        const statusSelect = document.getElementById('dashboard-status-filter');
        const holdSelect = document.getElementById('dashboard-hold-filter');

        if (circleSelect && session.currentRole !== 'manager') circleSelect.value = 'all';
        if (statusSelect) statusSelect.value = 'all';
        if (holdSelect) holdSelect.value = 'all';

        renderDashboard();
        showToast("Dashboard filters reset to default.", "info");
    }

    let agreementActiveOption = 'ownership';

    const stepsConfig = {
        ownership: [
            { title: "Legal Deed OCR Validation", desc: "Simulating neural visual checks on uploaded Deed registry documents." },
            { title: "Landlord Profile Integrity Check", desc: "Cross-matching new payee details against national PAN & secure records." },
            { title: "ERP Payee Accounts Sync", desc: "Updating the central financial ledger with the validated bank credentials." }
        ],
        renewal: [
            { title: "Signed Addendum Verification", desc: "Verifying signatures and term dates on the uploaded extension addendum." },
            { title: "Rent Matrix Calibration Audit", desc: "Validating that the requested monthly increment matches circle limits." },
            { title: "ERP Rent pipeline Active", desc: "Updating the monthly billing schedules in the central ERP payout ledger." }
        ],
        settlement: [
            { title: "Deactivation Deed Verification", desc: "Checking signed release documents and asset hand-back clearance certs." },
            { title: "Reconciliation Ledger Audit", desc: "Calculating notice exit charges, security deposit deductions, and outstanding bills." },
            { title: "ERP Asset Deactivation Sync", desc: "De-authorizing tower site codes and stopping future automated rental payouts." }
        ],
        newop: [
            { title: "Master Sharing Contract Verification", desc: "Checking active lease terms and colocation allowances in the agreement." },
            { title: "RF Engineering Structural Signoff", desc: "Registering circle engineering compliance on shared infrastructure weight." },
            { title: "ERP Billing Matrix Active", desc: "Activating sharing operator colocation rental credits in central invoices." }
        ]
    };

    function getAgreementFormHTML(option) {
        if (option === 'ownership') {
            return `
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Select Tower Site ID</label>
                    <select id="agreement-site-select" class="form-input" required></select>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Current Registered Owner</label>
                    <input type="text" id="agreement-current-owner" class="form-input" style="background:rgba(0,0,0,0.02);" readonly>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">New Beneficiary Name</label>
                    <input type="text" id="agreement-new-owner" class="form-input" placeholder="Enter new owner's full legal name..." required>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">New Owner Contact Mobile</label>
                    <input type="tel" id="agreement-new-mobile" class="form-input" placeholder="+91 98765 43210" required>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">New Owner PAN ID</label>
                    <input type="text" id="agreement-new-pan" class="form-input" placeholder="ABCDE1234F" style="text-transform:uppercase;" maxlength="10" required>
                </div>
                <div class="form-group" style="margin-bottom: 15px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Upload Scanned Legal Transfer Deed</label>
                    <div style="border: 2px dashed rgba(99, 102, 241, 0.25); border-radius: 8px; padding: 12px; text-align: center; background: rgba(99, 102, 241, 0.01); cursor: pointer; position: relative;" onclick="document.getElementById('agreement-file-input').click()">
                        <i data-lucide="cloud-lightning" style="width: 20px; height: 20px; color: var(--color-primary); margin-bottom: 4px;"></i>
                        <div id="agreement-file-status" style="font-size: 8.5px; font-weight:700; color: var(--text-secondary);">Click to upload Registry Deed (PDF/JPG)</div>
                        <input type="file" id="agreement-file-input" style="display: none;" onchange="window.App.handleAgreementFileSelected(event)" required>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; height: 38px; font-size: 9.5px; display:flex; align-items:center; justify-content:center; gap:6px;">
                    Trigger Ownership Transfer <i data-lucide="shield-alert" style="width: 14px; height: 14px;"></i>
                </button>
            `;
        } else if (option === 'renewal') {
            return `
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Select Tower Site ID</label>
                    <select id="agreement-site-select" class="form-input" required></select>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Current Monthly Rental</label>
                    <input type="text" id="agreement-current-rent" class="form-input" style="background:rgba(0,0,0,0.02);" readonly>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Agreement Expiration Date</label>
                    <input type="text" id="agreement-expiry-date" class="form-input" style="background:rgba(0,0,0,0.02);" readonly>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Lease Increment Percentage</label>
                    <select id="agreement-increment-select" class="form-input" onchange="window.App.recalculateRenewalRent()" required>
                        <option value="5">5% Term Increment</option>
                        <option value="8">8% Term Increment</option>
                        <option value="10" selected>10% Term Increment</option>
                        <option value="12">12% Term Increment</option>
                        <option value="15">15% Term Increment</option>
                    </select>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Calculated New Rent (Monthly)</label>
                    <input type="text" id="agreement-new-rent" class="form-input" style="background:rgba(0,0,0,0.02); font-weight:800; color:var(--color-success);" readonly>
                </div>
                <div class="form-group" style="margin-bottom: 15px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Upload Signed Lease Extension Addendum</label>
                    <div style="border: 2px dashed rgba(99, 102, 241, 0.25); border-radius: 8px; padding: 12px; text-align: center; background: rgba(99, 102, 241, 0.01); cursor: pointer; position: relative;" onclick="document.getElementById('agreement-file-input').click()">
                        <i data-lucide="cloud-lightning" style="width: 20px; height: 20px; color: var(--color-primary); margin-bottom: 4px;"></i>
                        <div id="agreement-file-status" style="font-size: 8.5px; font-weight:700; color: var(--text-secondary);">Click to upload Signed Addendum (PDF/JPG)</div>
                        <input type="file" id="agreement-file-input" style="display: none;" onchange="window.App.handleAgreementFileSelected(event)" required>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; height: 38px; font-size: 9.5px; display:flex; align-items:center; justify-content:center; gap:6px;">
                    Execute Lease Renewal <i data-lucide="arrow-right-left" style="width: 14px; height: 14px;"></i>
                </button>
            `;
        } else if (option === 'settlement') {
            return `
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Select Tower Site ID</label>
                    <select id="agreement-site-select" class="form-input" required></select>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Current Rent (Monthly)</label>
                    <input type="text" id="agreement-current-rent" class="form-input" style="background:rgba(0,0,0,0.02);" readonly>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Notice Exit Payout Fee (3 Months Notice)</label>
                    <input type="text" id="agreement-outstanding-fees" class="form-input" style="background:rgba(0,0,0,0.02);" readonly>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">F&F Settlement Payout Total</label>
                    <input type="text" id="agreement-settlement-total" class="form-input" style="background:rgba(0,0,0,0.02); font-weight:800; color:var(--color-danger);" readonly>
                </div>
                <div class="form-group" style="margin-bottom: 15px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Upload Signed Handover & Exit Deed</label>
                    <div style="border: 2px dashed rgba(99, 102, 241, 0.25); border-radius: 8px; padding: 12px; text-align: center; background: rgba(99, 102, 241, 0.01); cursor: pointer; position: relative;" onclick="document.getElementById('agreement-file-input').click()">
                        <i data-lucide="cloud-lightning" style="width: 20px; height: 20px; color: var(--color-primary); margin-bottom: 4px;"></i>
                        <div id="agreement-file-status" style="font-size: 8.5px; font-weight:700; color: var(--text-secondary);">Click to upload Exit Deed (PDF/JPG)</div>
                        <input type="file" id="agreement-file-input" style="display: none;" onchange="window.App.handleAgreementFileSelected(event)" required>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; height: 38px; font-size: 9.5px; display:flex; align-items:center; justify-content:center; gap:6px; background:linear-gradient(135deg, var(--color-danger), #b91c1c); border:none;">
                    Close Site & Process F&F <i data-lucide="shield-off" style="width: 14px; height: 14px;"></i>
                </button>
            `;
        } else if (option === 'newop') {
            return `
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Select Tower Site ID</label>
                    <select id="agreement-site-select" class="form-input" required></select>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Select Sharing Provider</label>
                    <select id="agreement-sharing-operator" class="form-input" required>
                        <option value="BSNL">BSNL Network Sharing</option>
                        <option value="Jio">Jio sharing</option>
                        <option value="Airtel">Airtel sharing</option>
                        <option value="VI">Vodafone Idea sharing</option>
                    </select>
                </div>
                <div class="form-group" style="margin-bottom: 12px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Infrastructure Sharing Rent Increment (Monthly)</label>
                    <input type="number" id="agreement-colocation-increment" class="form-input" placeholder="₹ Value e.g. 15000" style="padding-left:14px;" required>
                </div>
                <div class="form-group" style="margin-bottom: 15px;">
                    <label style="font-size: 8.5px; font-weight:700; color:var(--text-muted); text-transform:uppercase;">Upload Master Infrastructure Sharing Agreement</label>
                    <div style="border: 2px dashed rgba(99, 102, 241, 0.25); border-radius: 8px; padding: 12px; text-align: center; background: rgba(99, 102, 241, 0.01); cursor: pointer; position: relative;" onclick="document.getElementById('agreement-file-input').click()">
                        <i data-lucide="cloud-lightning" style="width: 20px; height: 20px; color: var(--color-primary); margin-bottom: 4px;"></i>
                        <div id="agreement-file-status" style="font-size: 8.5px; font-weight:700; color: var(--text-secondary);">Click to upload Sharing Agreement (PDF/JPG)</div>
                        <input type="file" id="agreement-file-input" style="display: none;" onchange="window.App.handleAgreementFileSelected(event)" required>
                    </div>
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%; height: 38px; font-size: 9.5px; display:flex; align-items:center; justify-content:center; gap:6px;">
                    Deploy Sharing Operator <i data-lucide="radio" style="width: 14px; height: 14px;"></i>
                </button>
            `;
        }
    }

    function setAgreementActiveOption(option) {
        agreementActiveOption = option;
        
        const buttons = document.querySelectorAll('.btn-agreement-opt');
        buttons.forEach(btn => {
            if (btn.getAttribute('data-opt') === option) {
                btn.classList.add('active');
                btn.classList.remove('btn-secondary');
                btn.classList.add('btn-primary');
            } else {
                btn.classList.remove('active');
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-secondary');
            }
        });
        
        renderAgreementView();
    }

    function renderAgreementView() {
        const formFieldsContainer = document.getElementById('agreement-dynamic-form-fields');
        if (!formFieldsContainer) return;
        
        formFieldsContainer.innerHTML = getAgreementFormHTML(agreementActiveOption);
        
        const formTitle = document.getElementById('agreement-form-title');
        const formDesc = document.getElementById('agreement-form-desc');
        
        if (agreementActiveOption === 'ownership') {
            if (formTitle) formTitle.innerHTML = `<i data-lucide="user-cog" style="color: var(--color-primary); vertical-align: middle; margin-right: 6px; width: 16px; height: 16px;"></i> Ownership Transfer Desk`;
            if (formDesc) formDesc.innerText = "Reassign the registered legal owner, mobile contacts, and payee details for the selected tower site.";
        } else if (agreementActiveOption === 'renewal') {
            if (formTitle) formTitle.innerHTML = `<i data-lucide="calendar-plus" style="color: var(--color-primary); vertical-align: middle; margin-right: 6px; width: 16px; height: 16px;"></i> Lease Agreement Renewal Desk`;
            if (formDesc) formDesc.innerText = "Calibrate lease terms, configure monthly percentage increments, and calculate new rental payouts.";
        } else if (agreementActiveOption === 'settlement') {
            if (formTitle) formTitle.innerHTML = `<i data-lucide="file-signature" style="color: var(--color-danger); vertical-align: middle; margin-right: 6px; width: 16px; height: 16px;"></i> Full & Final Exit Closeout Desk`;
            if (formDesc) formDesc.innerText = "Reconcile outstanding balances, notice exit fees, and initiate asset deactivation and closure.";
        } else if (agreementActiveOption === 'newop') {
            if (formTitle) formTitle.innerHTML = `<i data-lucide="radio" style="color: var(--color-primary); vertical-align: middle; margin-right: 6px; width: 16px; height: 16px;"></i> Infrastructure Sharing Operator Desk`;
            if (formDesc) formDesc.innerText = "Deploy an additional sharing provider (Jio, Airtel, BSNL) onto the tower infrastructure and activate shared billing.";
        }
        
        populateAgreementDropdowns(agreementActiveOption);
        renderWorkflowStepper(agreementActiveOption);
        
        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function populateAgreementDropdowns(option) {
        const selectEl = document.getElementById('agreement-site-select');
        if (!selectEl) return;
        
        selectEl.innerHTML = '<option value="" disabled selected>-- Select Indus Site ID --</option>';
        
        const { sites: scopedSites } = getUserScope();
        scopedSites.forEach(s => {
            selectEl.innerHTML += `<option value="${s.siteId}">${s.siteId} (${s.circle})</option>`;
        });
        
        selectEl.onchange = () => {
            const siteId = selectEl.value;
            const siteObj = sites.find(s => s.siteId === siteId);
            if (!siteObj) return;
            
            if (option === 'ownership') {
                const ownerInput = document.getElementById('agreement-current-owner');
                if (ownerInput) ownerInput.value = siteObj.landlord.name;
            } else if (option === 'renewal') {
                const rentInput = document.getElementById('agreement-current-rent');
                const expInput = document.getElementById('agreement-expiry-date');
                if (rentInput) rentInput.value = `₹${siteObj.financials.rentAmount.toLocaleString('en-IN')}/mo`;
                if (expInput) expInput.value = siteObj.financials.endDate;
                
                recalculateRenewalRent();
            } else if (option === 'settlement') {
                const rentInput = document.getElementById('agreement-current-rent');
                const outstandingInput = document.getElementById('agreement-outstanding-fees');
                const totalInput = document.getElementById('agreement-settlement-total');
                
                const currentRent = siteObj.financials.rentAmount;
                const noticeFees = currentRent * 3; // 3 months notice exit fee
                const totalSettlement = noticeFees;
                
                if (rentInput) rentInput.value = `₹${currentRent.toLocaleString('en-IN')}/mo`;
                if (outstandingInput) outstandingInput.value = `₹${noticeFees.toLocaleString('en-IN')}`;
                if (totalInput) totalInput.value = `₹${totalSettlement.toLocaleString('en-IN')}`;
            }
        };
    }

    function recalculateRenewalRent() {
        const selectEl = document.getElementById('agreement-site-select');
        if (!selectEl || !selectEl.value) return;
        
        const siteObj = sites.find(s => s.siteId === selectEl.value);
        if (!siteObj) return;
        
        const incSelect = document.getElementById('agreement-increment-select');
        const newRentInput = document.getElementById('agreement-new-rent');
        
        if (incSelect && newRentInput) {
            const percent = parseFloat(incSelect.value) || 10;
            const currentRent = siteObj.financials.rentAmount;
            const newRent = Math.round(currentRent * (1 + percent / 100));
            newRentInput.value = `₹${newRent.toLocaleString('en-IN')}/mo`;
        }
    }

    function renderWorkflowStepper(option, activeIndex = -1, isDone = false) {
        const panel = document.getElementById('workflow-stepper-panel');
        if (!panel) return;
        
        panel.innerHTML = '';
        
        const steps = stepsConfig[option] || [];
        steps.forEach((step, idx) => {
            let stateClass = 'pending';
            let iconHtml = `<i data-lucide="circle-dashed" style="width:14px; height:14px;"></i>`;
            
            if (isDone) {
                stateClass = 'completed';
                iconHtml = `<i data-lucide="check" style="width:14px; height:14px;"></i>`;
            } else if (idx < activeIndex) {
                stateClass = 'completed';
                iconHtml = `<i data-lucide="check" style="width:14px; height:14px;"></i>`;
            } else if (idx === activeIndex) {
                stateClass = 'active';
                iconHtml = `<i data-lucide="loader" class="animate-spin" style="width:14px; height:14px;"></i>`;
            }
            
            panel.innerHTML += `
                <div class="workflow-step-item ${stateClass}">
                    <div class="step-icon-container">
                        ${iconHtml}
                    </div>
                    <div class="step-details">
                        <span class="step-title">${step.title}</span>
                        <span class="step-desc">${step.desc}</span>
                    </div>
                </div>
            `;
        });
        
        lucide.createIcons({ attrs: { 'data-lucide': true } });
    }

    function handleAgreementFileSelected(event) {
        const file = event.target.files[0];
        const statusEl = document.getElementById('agreement-file-status');
        if (file && statusEl) {
            statusEl.innerHTML = `<i data-lucide="file-check" style="width:12px; height:12px; color:var(--color-success); display:inline-block; margin-right:4px;"></i> <b>${file.name}</b> (${Math.round(file.size / 1024)} KB)`;
            lucide.createIcons({ attrs: { 'data-lucide': true } });
        }
    }

    function handleAgreementWorkflowSubmit(event) {
        event.preventDefault();
        
        const selectEl = document.getElementById('agreement-site-select');
        if (!selectEl || !selectEl.value) {
            showToast("Please select a tower site.", "warning");
            return;
        }
        
        const siteId = selectEl.value;
        const siteObj = sites.find(s => s.siteId === siteId);
        if (!siteObj) return;
        
        const badge = document.getElementById('stepper-status-badge');
        if (badge) {
            badge.innerText = "Syncing...";
            badge.className = "status-pill open";
        }
        
        let currentStep = 0;
        renderWorkflowStepper(agreementActiveOption, currentStep);
        
        const interval = setInterval(() => {
            currentStep++;
            if (currentStep < 3) {
                renderWorkflowStepper(agreementActiveOption, currentStep);
            } else {
                clearInterval(interval);
                
                executeDatabaseModification(siteId);
                renderWorkflowStepper(agreementActiveOption, -1, true);
                
                if (badge) {
                    badge.innerText = "Synced";
                    badge.className = "status-pill resolved";
                }
            }
        }, 1200);
    }

    function executeDatabaseModification(siteId) {
        const siteObj = sites.find(s => s.siteId === siteId);
        if (!siteObj) return;
        
        const option = agreementActiveOption;
        let toastMessage = "";
        
        if (option === 'ownership') {
            const newName = document.getElementById('agreement-new-owner').value;
            const newMobile = document.getElementById('agreement-new-mobile').value;
            const newPan = document.getElementById('agreement-new-pan').value.toUpperCase();
            
            const oldName = siteObj.landlord.name;
            siteObj.landlord.name = newName;
            siteObj.landlord.mobile = newMobile;
            siteObj.landlord.pan = newPan;
            siteObj.landlord.payeeName = newName;
            
            if (siteObj.landlordsList && siteObj.landlordsList.length > 0) {
                siteObj.landlordsList[0].name = newName;
                siteObj.landlordsList[0].payeeName = newName;
                siteObj.landlordsList[0].pan = newPan;
            }
            
            toastMessage = `Ownership successfully transferred from ${oldName} to ${newName}!`;
            
            broadcastAlert(newMobile, `Beneficiary notice: Ownership Transfer for Site ID ${siteId} has been successfully validated. Payee details updated in ERP.`, "sms");
            broadcastAlert(siteObj.landlord.mobile, `Lease Release notice: Your landlord agreement reference on Site ${siteId} has been released and transferred to ${newName}.`, "sms");
            
        } else if (option === 'renewal') {
            const incSelect = document.getElementById('agreement-increment-select');
            const percent = parseFloat(incSelect.value) || 10;
            const currentRent = siteObj.financials.rentAmount;
            const newRent = Math.round(currentRent * (1 + percent / 100));
            
            siteObj.financials.rentAmount = newRent;
            siteObj.escalationPercent = percent;
            
            const currentEndDate = new Date(siteObj.financials.endDate);
            currentEndDate.setFullYear(currentEndDate.getFullYear() + 3);
            siteObj.financials.endDate = currentEndDate.toISOString().split('T')[0];
            
            toastMessage = `Lease renewed for 3 years! Rental adjusted to ₹${newRent.toLocaleString('en-IN')}/mo.`;
            
            broadcastAlert(siteObj.landlord.mobile, `Agreement Renewal notice: Lease for site ${siteId} renewed. Adjusted rent: ₹${newRent.toLocaleString('en-IN')}/mo.`, "sms");
            
        } else if (option === 'settlement') {
            siteObj.status = "Closed";
            siteObj.financials.rentAmount = 0;
            siteObj.payoutHold = true;
            
            toastMessage = `Full & Final exit executed. Site ID ${siteId} is now permanently closed.`;
            
            broadcastAlert(siteObj.landlord.mobile, `F&F Closeout notice: Final exit settlement processed for site ${siteId}. All payout holds applied.`, "sms");
            
        } else if (option === 'newop') {
            const opSelect = document.getElementById('agreement-sharing-operator');
            const sharingOp = opSelect.value;
            const incVal = parseFloat(document.getElementById('agreement-colocation-increment').value) || 15000;
            
            if (!siteObj.operatorsLinked) {
                siteObj.operatorsLinked = ["Airtel", "Jio"];
            }
            if (!siteObj.operatorsLinked.includes(sharingOp)) {
                siteObj.operatorsLinked.push(sharingOp);
            }
            
            siteObj.financials.rentAmount += incVal;
            
            toastMessage = `Operator ${sharingOp} successfully deployed! Shared allowance of ₹${incVal.toLocaleString('en-IN')}/mo added.`;
            
            broadcastAlert(siteObj.landlord.mobile, `Infrastructure Share notice: New Operator ${sharingOp} added to tower ${siteId}. Rental increased by ₹${incVal.toLocaleString('en-IN')}/mo.`, "sms");
        }
        
        saveData();
        showToast(toastMessage, "success");
        renderPropertiesList();
        
        setTimeout(() => {
            renderAgreementView();
        }, 2200);
    }

    function downloadAgreementCopy(siteId) {
        const siteObj = sites.find(s => s.siteId === siteId);
        if (!siteObj) {
            showToast("Error locating site details.", "danger");
            return;
        }
        
        const rentVal = siteObj.financials.rentAmount.toLocaleString('en-IN');
        const operators = siteObj.operatorsLinked ? siteObj.operatorsLinked.join(', ') : 'Airtel, Jio';
        const agreementNo = `AGR-INDUS-${siteObj.circle.toUpperCase()}-${siteObj.siteId}-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        
        const text = `========================================================================
                      TELECOM INFRASTRUCTURE SHARING LEASE AGREEMENT
========================================================================

CONTRACT REFERENCE NO : ${agreementNo}
SITE IDENTIFICATION   : ${siteObj.siteId}
JURISDICTION CIRCLE   : ${siteObj.circle} Region
AGREEMENT DATE        : ${siteObj.financials.startDate}
CONTRACT EXPIRATION   : ${siteObj.financials.endDate}

------------------------------------------------------------------------
1. PARTIES INVOLVED
------------------------------------------------------------------------
This Lease Agreement is executed by and between:
A. ESTATE FIELD INFRASTRUCTURE LTD, carrying operations at corporate HQ, 
   Mumbai, Maharashtra (hereinafter referred to as the "LESSEE").
AND
B. ${siteObj.landlord.name.toUpperCase()}, resident contact registered at 
   ${siteObj.landlord.mobile} (hereinafter referred to as the "LESSOR").

------------------------------------------------------------------------
2. LEASED PREMISES & SITE PHYSICAL PARAMETERS
------------------------------------------------------------------------
The LESSOR hereby grants exclusive lease rights of the real estate asset
located at:
Address: ${siteObj.address}
For the deployment of a telecom structural tower and related machinery.
Active Shared Infrastructure Operators: ${operators}

------------------------------------------------------------------------
3. FINANCIAL CONSIDERATIONS & COMMERCIALS
------------------------------------------------------------------------
A. MONTHLY PAYOUT  : INR ${rentVal}/- (Rupees ${rentVal} Only)
B. ANNUAL ESCALATION: ${siteObj.escalationPercent}% adjustment scheduled annually on ${siteObj.escalationDate}.
C. TAX COMPLIANCE  : Payouts are made subject to TDS (Section 194-I) and 
                     valid GSTIN filing: ${siteObj.landlord.gstin}.
D. BANK REMITTANCE : Payments are credited to registered bank payee account
                     under name: ${siteObj.landlord.name}.

------------------------------------------------------------------------
4. CORE COVENANTS & CLAUSES
------------------------------------------------------------------------
A. USE OF PROPERTY: Lessee shall use the site for installing, operating, 
   maintaining, and replacing communications infrastructure.
B. SUB-SHARING ALLOWANCES: Lessee holds complete rights to share tower 
   infrastructure with other authorized telecom operators without requiring 
   prior written consent from the Lessor.
C. EXIT TERMINATION: Both parties may close this lease with a standard 
   90-day (3-month) written exit notification. Outstanding balances and 
   exit fees shall be reconciled under Full and Final settlement deeds.

------------------------------------------------------------------------
5. AUTHORIZED SIGNATURES & STAMPS
------------------------------------------------------------------------
Digitally approved and verified via secure OTP gateway:

For Lessee:
[EF Circle Operations Manager]
Signed at ${siteObj.circle} regional desk.

For Lessor:
[${siteObj.landlord.name.toUpperCase()}]
Lessor / Legal Landlord Owner

========================================================================
Generated on estate-field-app desktop portal. System validation complete.
========================================================================`;

        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `LEASE_AGREEMENT_${siteObj.siteId}.txt`;
        a.click();
        
        showToast(`Lease contract downloaded for site: ${siteObj.siteId}`, "success");
    }

    // Initialize standard Light Mode theme and clear legacy storage state
    setTimeout(() => {
        localStorage.removeItem('ef_theme');
        document.body.classList.remove('theme-dark', 'theme-cyber');
        document.body.classList.add('theme-light');
    }, 100);
    setTimeout(() => {
        localStorage.removeItem('ef_theme');
        document.body.classList.remove('theme-dark', 'theme-cyber');
        document.body.classList.add('theme-light');
    }, 100);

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
        verifyLoginMobile,
        prefillLoginPhone,
        
        // Navigation actions
        switchView,
        toggleMobileMenu,
        closeMobileMenu,
        
        // Filters & UI lists
        filterProperties,
        filterTickets,
        triggerDirectIssue,
        applyDashboardFilters,
        resetDashboardFilters,
        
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
        submitProfileUpdateRequest,
        openChequeViewerModal,
        toggleChequeUploader,
        
        // Workflow Dispatches
        handleAdminAssignTicket,
        simulateGeoCheckIn,
        simulateCameraShutter,
        handleFieldSubmitVisit,
        handleFinanceAction,
        approveProfileLevel1,
        approveProfileLevel2,
        rejectProfileRequest,
        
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
        handleLedgerSelectChange,

        // Chatbot Modules
        renderChatbotFeed,
        handleChatSubmit,
        prefillChatQuery,
        clearChat,
        toggleFloatingChat,
        toggleDirectives,

        // Hold & Escalation Modules
        calculateEscalatedRent,
        renderHoldUnholdView,
        openHoldReasonModal,
        submitHoldAction,
        handleHoldRegistryCSVExport,
        downloadBulkHoldTemplate,
        handleBulkHoldCSVImport,
        
        // Expansion Utilities
        toggleSiteCardExpansion,
        getEscalationTimeline,
        
        // Report Center Utilities
        populateReportSelectors,
        previewReportData,
        handleDownloadReport,

        // Agreement Lifecycle & ERP Sync Center
        renderAgreementSyncView,
        handleLifecycleFileSelected,
        handleAgreementSyncSubmit,
        triggerERPSyncSimulation,

        // Brand-New Dynamic Agreement Desk
        setAgreementActiveOption,
        renderAgreementView,
        handleAgreementFileSelected,
        handleAgreementWorkflowSubmit,
        recalculateRenewalRent,
        downloadAgreementCopy
    };

})();
