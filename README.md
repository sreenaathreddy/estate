# Estate Field Application - High-Fidelity MVP Prototype

Welcome to the **Estate Field Application MVP**, a fully interactive single-page web prototype engineered to model, simulate, and demonstrate the complex operational workflows of telecom field site audits, GST invoice reconciliations, and landlord rental disbursements.

This application is built with a premium **Solid Light-Pastel Theme** using Vanilla CSS, custom SVG interactive visualizations, and modern Javascript state management.

---

## 🚀 Key Visual & Functional Architecture

### 1. Onboarding & OTP Access Simulator
- Sleek interactive Mobile Login screen with smooth elastic animation entries.
- Select a user persona (Landlord, Field Officer, Circle Manager, Corporate Finance, Corporate Admin), enter a mock number, click "Generate Secure OTP".
- An overlay secure SMS Gateway slides into the viewport, flashing a temporary OTP verification code (e.g., `1234`).
- Validate the OTP code to instantiate the system session.

### 2. Flexible Role-Based Personalization
Instead of cluttered, overlapping screen elements, the application enforces clear boundaries using clean role-based views. You can log out of any session to authenticate with another persona via the onboarding interface to step into different department workspaces and progress claim tickets through the workflow lifecycle:
- **Landlord**: View site details, lease dates, monthly ledgers, and submit issue files with text context and mock tax invoices.
- **Circle Manager**: Manage regional sites and audit issues in your designated state circle (e.g., Maharashtra Circle). Contains access to the Data Center for Excel import/export actions.
- **Field Team**: View active job queues, perform a simulated Geolocation GPS radar lock, trigger live site camera shutters, draw signatures on an interactive touchpad canvas, and return audit logs.
- **Corporate Finance**: Validate tax codes and rental sheets, review site coordinates and photos/signatures, and process disbursal releases or trigger operational escalations.
- **Corporate Admin**: Oversee general metrics, dispatch assigned Field Officers to site inspect claims, configure workflows, and provision access nodes.

### 3. Floating Agent Bot Assistant (Bottom Right)
A beautiful floating chatbot bubble is anchored at the bottom right corner of the application screen.
- Triggered by clicking the bot bubble (which features glowing, pulsing radar rings).
- Slides up an elegant, compact overlay popup assistant card.
- Features a collapsible accordion panel for search instructions.
- Accepts search queries (Landlord Name, Landlord Mobile, or Site ID) and returns beautifully structured disbursal tables and status alerts instantly!

### 4. Workflow Pipeline Engine
The system models a complete, multi-stage state transition pipeline:
- **Step 1 (Open)**: Landlord logs discrepancy $\rightarrow$ Ticket created and logged in LocalStorage database.
- **Step 2 (Assigned)**: Admin assigns Field Engineer $\rightarrow$ SMS/Email dispatch generated.
- **Step 3 (Field Visit Done)**: Officer checks in on-site $\rightarrow$ GPS geotag, camera proof, and digital signature gathered.
- **Step 4 (Finance Review)**: File compiled $\rightarrow$ Sent to Finance for tax sheet reconciliation.
- **Step 5 (Resolved)**: Finance settles $\rightarrow$ Payout processed, landlord transaction SMS sent.
- **Step 6 (Closed)**: Automated system seal $\rightarrow$ Ticket archived.
- *Also features the **Rejection & Escalation flow** where Finance rejects can instantly trigger SLA breaches and escalation alarms!*

### 5. Interactive SVG Graph Systems
- Features animated custom SVGs generated programmatically in real-time from active ticket logs.
- Renders monthly rental trends and issue breakdown distribution charts.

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
   - Click the **End Session** button in the sidebar to log out.
   - On the login screen, select **Circle Mgr** (or log in as an administrator), enter mobile number, and authenticate with OTP `1234`.
   - Navigate to **Issues & Tickets** tab, click the newly created ticket `TKT-xxxx` to open the detail workspace.
   - Under *Admin Action Desk*, select *Ravi Kumar*, and click **Assign Agent & Dispatch Alert**.
4. **Conduct Inspection (Field Team)**:
   - Click **End Session** to log out.
   - On the login screen, select **Field Officer**, enter mobile, and authenticate with OTP `1234`.
   - Open the assigned ticket from the table.
   - Under *Field Team Visit Module*, click **Trigger GPS Radar Pin** to geo-tag check-in.
   - Click the **Live Camera Shutter** button to snap site proof.
   - Use your mouse or pointer to **draw a digital signature** on the canvas pad.
   - Write remarks: *"Site verified, landlord bank details match, bank server was offline."*
   - Click **Discharge Audit & Return File**.
5. **Approve Payout (Finance)**:
   - Click **End Session** to log out.
   - On the login screen, select **Corp Fin**, enter mobile, and authenticate with OTP `1234`.
   - Open the ticket from the list (status is now *finance_review*).
   - Review the gathered photo proof, coordinate pin logs, and signature.
   - Click **Settle Claim Payout**.
   - Verify the state transforms to *Resolved*. (After 3 seconds, it will automatically seal to *Closed*).
6. **Check Communication Hub**:
   - Click the **Alert Hub Logs** navigation menu in the left drawer.
   - Observe the live dispatch records in the **SMS Queue** and **SMTP Email Logs** mapping out all transactional and assignment dispatches!

---

## 📂 Technical File Structure

- [index.html](file:///C:/Users/user/.gemini/antigravity/scratch/estate-field-app/index.html) - Structural HTML framework, chatbot layouts, modal components, and geolocation simulators.
- [styles.css](file:///C:/Users/user/.gemini/antigravity/scratch/estate-field-app/styles.css) - Sophisticated typography, responsive grid grids, custom glows, and floating bot popup stylings.
- [app.js](file:///C:/Users/user/.gemini/antigravity/scratch/estate-field-app/app.js) - Script logic governing workflow logic, canvas stroke path calculations, chatbot search controllers, and LocalStorage sync.
