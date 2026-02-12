# 🚀 Lead Capture & Automation (MERN Stack)

A professional, luxury-themed Lead Management Dashboard that captures lead data and triggers an automated webhook notification.

## ✨ Key Features
- **Modern UI:** Clean, responsive design using Tailwind CSS with glassmorphism effects.
- **Webhook Integration:** Real-time data sync with external automation triggers (e.g., Webhook.site).
- **Interactive Dashboard:** View lead summaries in a table and detailed insights via a modal.
- **Form Validation:** Client-side and Server-side validation for data integrity.

## 🛠️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Tools:** Webhook.site (for automation simulation)

## 🏁 Getting Started

### 1. Backend Setup
1. `cd backend`
2. `npm install`
3. Edit `server.js` and replace `WEBHOOK_URL` with your unique URL from `webhook.site`.
4. `node server.js`

### 2. Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 🔗 Webhook Integration Explanation
Once a user submits the lead form, the backend performs two actions:
1. **Database Simulation:** Saves the lead to a local array (in-memory).
2. **Automation Trigger:** Sends a `POST` request to the provided Webhook URL with a JSON payload. This simulates a real-world scenario where data would be sent to Zapier, Slack, or an Email service.