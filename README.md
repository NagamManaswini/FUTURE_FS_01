# Premium Full Stack Developer Portfolio Website (with Bootstrap 5 & Express)

A stunning, responsive, and full-stack personal professional portfolio website designed for developers. It features a premium glassmorphism user interface with fluid dark/light mode swaps, interactive particle canvases, tab-based timelines, filterable projects, Express-served blog insights, and an AJAX contact form backed by a JSON file storage database.

Built using **HTML5**, **Bootstrap 5.3**, **Vanilla CSS**, **Modern JavaScript (ES6)**, and **Node.js/Express**.

---

## ✨ Features & Highlights

- 📱 **Fully Responsive Bootstrap Grid:** Adapts dynamically to mobiles, tablets, laptops, and ultra-wide screens.
- 🎨 **Glassmorphism Design:** Beautiful translucent overlays, subtle border accents, and blur-based backdrop panels.
- 🌓 **Dynamic Theme Toggling:** Toggles dark/light modes on the fly, persists selections via `localStorage`, and adapts canvas configurations.
- 🌌 **Interactive Canvas Background:** Custom HTML5 canvas particle node network that moves dynamically and links relative nodes on pointer moves.
- 📁 **Centralized Customization (`public/js/data.js`):** Change all site content (name, biography, email, links, work timeline, skills levels, project names, architecture summaries) in one single file!
- 🔍 **Filterable Portfolio Cards:** Classify projects dynamically by categories (e.g., Frontend, Full-Stack) with transition effects.
- ⚙️ **Bootstrap Modal Popups:** Clicking project cards triggers detail modals containing tech stacks, architecture logs, integration lists, repository links, and demos.
- ✍️ **Server-Driven Blog Section:** Fetches dynamic articles from the Express backend via REST API (`/api/blog`) with custom loaders and local fallbacks.
- 📬 **Full-Stack Contact Processing:** Form validating checks, animated loaders, error states, and a Node.js POST API endpoint `/api/contact` saving messages in a database (`data/messages.json`) and logging email templates to the console.

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, Bootstrap 5.3 (CDN), Vanilla CSS, JavaScript (ES6+), FontAwesome Icons.
- **Backend:** Node.js, Express.js, CORS.
- **Storage:** Local JSON file database (`data/messages.json`).

---

## 📂 Project Directory Structure

```text
portfolio/
├── public/
│   ├── index.html          # Main HTML markup & SEO metadata
│   ├── css/
│   │   └── style.css       # Layout variables, animations, glass override layers
│   ├── js/
│   │   ├── app.js          # Observers, theme togglers, forms, and canvas animations
│   │   └── data.js         # Configuration data structure (edit to personalize!)
│   └── assets/
│       ├── profile.png     # Professional portrait photo
│       ├── project1.png    # AuraAnalytics Dashboard thumbnail
│       ├── project2.png    # ZenFlow Task Board thumbnail
│       └── project3.png    # SynapseChat AI assistant thumbnail
├── data/
│   └── messages.json       # Database log file for contact submits
├── server.js               # Express application server and contact/blog routing
├── package.json            # Node configuration scripts and dependencies
└── README.md               # Setup and deployment documentation
```

---

## 🚀 Setup & Launch Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v16.0.0 or higher) installed on your system.

### 1. Install Dependencies
Open your command terminal, navigate to the project workspace directory `portfolio/`, and execute:
```bash
npm install
```

### 2. Start the Backend Server
Start the Express backend server using the run command script:
```bash
npm start
```
You should see the output in the console:
```text
🚀 Portfolio server is live and running on http://localhost:3000
```

### 3. View the Site
Open your favorite browser and navigate to:
```text
http://localhost:3000
```

---

## ✍️ How to Personalize the Website

To update this portfolio to be your own professional website, edit the properties inside [data.js](file:///c:/portfolio/public/js/data.js):

- **Personal Details:** Change the `personal` object keys (`name`, `title`, `bio`, `location`, `email`, `github`, `linkedin`, `twitter`, `resumeUrl`).
- **Technical Stack:** Update the arrays in `skills` (add categories, skill names, and progress percentages).
- **Project Catalog:** Customize elements inside `projects` with your titles, images, tech stacks, links, core features, and architectural descriptions.
- **Experience Timeline:** Edit `experience` and `education` structures to display your career history.

---

## 📩 Contact API Endpoint Validation

The backend service validates POST requests sent to `/api/contact`:
- Validates the presence of required variables (`name`, `email`, `message`).
- Performs regex tests on email formats.
- Logs new message items with Unix timestamps inside `data/messages.json`.
- Displays a mock visual email output template inside your active running terminal console log.
