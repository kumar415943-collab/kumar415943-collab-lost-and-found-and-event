# 🎓 CampusRadar - College Lost & Found + Event Hub (Pure Website)

> **First Year College Assignment Website**  
> Built with **Pure HTML5**, **CSS3**, and **Vanilla JavaScript (ES6)** + **Bootstrap 5**.  
> **No backend servers, no Python, no Node.js required!**

---

## 🌟 Why This is a Real Website (Not an App)

1. **Zero Setup Needed:** Just double-click `index.html` in your file manager to open it in Chrome, Edge, Safari, or Firefox.
2. **Interactive with Browser LocalStorage:** You can report items, filter in real-time, view matches, and register for events. All data stays saved in your browser!
3. **100% GitHub Pages Ready:** Upload to a GitHub repository, turn on GitHub Pages in repository settings, and you get an instant live public URL (e.g. `https://yourusername.github.io/campusradar`) to submit for your college assignment!

---

## 📁 Website Pages & Structure

```text
campus_website/
│
├── index.html        # Homepage with statistics, quick search, recent lost & found, upcoming events
├── lost-found.html   # Filterable Lost & Found catalog with live keyword search and match modal
├── report.html       # Interactive form to submit lost or found items (with photo preview)
├── events.html       # Campus events directory with category filter and 1-click RSVP registration
├── about.html        # College assignment details, project motivation, and technology stack
├── contact.html      # Campus helpdesk locations and interactive contact form
│
├── css/
│   └── style.css     # Custom responsive styles, badges, and card animations
│
├── js/
│   ├── data.js       # Pre-seeded sample items (chargers, IDs, keys) and localStorage helper
│   └── main.js       # Search, filter, smart matching algorithm, and RSVP modal controller
│
└── README.md         # Project documentation & GitHub Pages hosting guide
```

---

## 🚀 How to View the Website

### Method 1: On Your Computer
Simply navigate to `s:\hack\campus_website` in Windows File Explorer and **double-click `index.html`**. It opens right in your default browser!

### Method 2: Free Live Hosting on GitHub Pages
1. Create a new repository on [github.com](https://github.com) named `campus-radar-website`.
2. Drag and drop all files from `campus_website/` into the repository and commit.
3. Go to **Repository Settings > Pages**.
4. Under "Branch", select `main` and `/ (root)`, then click **Save**.
5. Within 60 seconds, GitHub gives you a free live URL:  
   👉 `https://<your-username>.github.io/campus-radar-website/`

---

## 🧠 Key Features for College Viva

* **Smart Matching Algorithm:** Tokenizes item titles, categories, and locations to compute similarity scores between lost and found items.
* **Anti-Theft Verification:** Found items can have a secret question to protect against fraudulent claims.
* **Client-Side Image Preview:** Uses the HTML5 `FileReader` API to preview uploaded photos immediately without uploading to a remote server.
* **Responsive Design:** Mobile-first layout using Bootstrap 5 grid and CSS flexbox.
