# Estate Field Application - High-Fidelity MVP Prototype

Welcome to the **Estate Field Application MVP**, a fully interactive single-page web prototype engineered to model, simulate, and demonstrate the complex operational workflows of telecom field site audits, GST invoice reconciliations, and landlord rental disbursements.

This application is built with a premium **dark-glassmorphism theme** using Vanilla CSS, custom SVG interactive visualizations, and modern Javascript state management.

---

## 🚀 Key Visual & Functional Architecture

### 1. Onboarding & OTP Access Simulator
- Sleek interactive Mobile Login screen.
- Select a user persona, enter a mock number, click "Generate Secure OTP".
- An overlay secure SMS Gateway slides into the viewport, flashing a temporary OTP verification code (e.g., `1234`).
- Validate the OTP code to instantiate the system session.

### 2. Multi-Role Sandbox Deck (Floating Panel)
A floating reviewer cockpit remains persistent at the bottom center of the application shell. You can **instantly swap system roles on the fly** to step into different department workspaces and progress claim tickets through the workflow lifecycle:
- **Landlord**: View site details, lease dates, and submit issue files with text context and mock tax invoices.
- **Admin (Operations)**: Oversee general metrics, dispatch assigned Field Officers to site inspect claims, and configure workflow rules.
- **Field Team**: View active job queues, perform a simulated Geolocation GPS radar lock, trigger live site camera shutters, draw signatures on an interactive touchpad canvas, and return audit logs.
- **Finance**: Validate tax codes and rental sheets, review site coordinates and photos/signatures, and process disbursal releases or trigger operational escalations.

### 3. Workflow Pipeline Engine
The system models a complete, multi-stage state transition pipeline:
- **Step 1 (Open)**: Landlord logs discrepancy $\rightarrow$ Ticket created and logged in LocalStorage database.
- **Step 2 (Assigned)**: Admin assigns Field Engineer $\rightarrow$ SMS/Email dispatch generated.
- **Step 3 (Field Visit Done)**: Officer checks in on-site $\rightarrow$ GPS geotag, camera proof, and digital signature gathered.
- **Step 4 (Finance Review)**: File compiled $\rightarrow$ Sent to Finance for tax sheet reconciliation.
- **Step 5 (Resolved)**: Finance settles $\rightarrow$ Payout processed, landlord transaction SMS sent.
- **Step 6 (Closed)**: Automated system seal $\rightarrow$ Ticket archived.
- *Also features the **Rejection & Escalation flow** where Finance rejects can instantly trigger SLA breaches and escalation alarms!*

### 4. Interactive SVG Graph Systems
- Features animated custom SVGs generated programmatically in real-time from active ticket logs.
- Renders horizontal bar meters of SLA performance by circles and vertical month-by-month financial payout charts.

---

## 🛠️ Verification Steps (Demo Scenario)

Follow this step-by-step scenario to experience the complete integrated pipeline:

1. **OTP Login**:
   - On the login screen, select **Landlord**, leave the default mock mobile number, and click **Generate Secure OTP**.
   - Copy code `1234` from the sliding overlay, paste it into the code input, and click **Authenticate Session**.
2. **File an Issue**:
   - Navigate to **Issues & Tickets** tab, click **File Issue Ticket**.
   - Select `SITE-MUM-1002`, choose **Rental Issue Ticket** $\rightarrow$ **Not Received**, enter context (e.g., *"May 2026 rent delayed"*), and click **File Claim Ticket**. A toast notification will confirm creation.
3. **Dispatch Officer (Admin)**:
   - Use the bottom **Review Deck** to click **Admin**.
   - Navigate to **Issues & Tickets** tab, click the newly created ticket `TKT-xxxx` to open the detail workspace.
   - Under *Admin Action Desk*, select *Ravi Kumar*, and click **Assign Agent & Dispatch Alert**.
4. **Conduct Inspection (Field Team)**:
   - Use the bottom **Review Deck** to click **Field Team**.
   - Open the assigned ticket from the table.
   - Under *Field Team Visit Module*, click **Trigger GPS Radar Pin** to geo-tag check-in.
   - Click the **Live Camera Shutter** button to snap site proof.
   - Use your mouse or pointer to **draw a digital signature** on the canvas pad.
   - Write remarks: *"Site verified, landlord bank details match, bank server was offline."*
   - Click **Discharge Audit & Return File**.
5. **Approve Payout (Finance)**:
   - Use the bottom **Review Deck** to click **Finance**.
   - Open the ticket from the list (status is now *finance_review*).
   - Review the gathered photo proof, coordinate pin logs, and signature.
   - Click **Settle Claim Payout**.
   - Verify the state transforms to *Resolved*. (After 3 seconds, it will automatically seal to *Closed*).
6. **Check Communication Hub**:
   - Click the **Alert Hub Logs** navigation menu in the left drawer.
   - Observe the live dispatch records in the **SMS Queue** and **SMTP Email Logs** mapping out all transactional and assignment dispatches!

---

## 📁 Technical File Structure

- [index.html](file:///C:/Users/user/.gemini/antigravity/scratch/estate-field-app/index.html) - Structural framework, modal components, geolocation simulators, and signature canvas hooks.
- [styles.css](file:///C:/Users/user/.gemini/antigravity/scratch/estate-field-app/styles.css) - Sophisticated typography, responsive grid grids, custom glows, and glassmorphic card stylings.
- [app.js](file:///C:/Users/user/.gemini/antigravity/scratch/estate-field-app/app.js) - Script logic governing workflow logic, canvas stroke path calculations, dynamically drawn SVG dashboards, and LocalStorage sync.
