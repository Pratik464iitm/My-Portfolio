# 🖥️ Personal Portfolio Website

A responsive, multi-section personal portfolio built with **HTML**, **CSS**, and **JavaScript** — deployed on GitHub Pages.

## 🔗 Live Demo
👉 [yourusername.github.io/portfolio](https://yourusername.github.io/portfolio)

---

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles + responsive design
├── js/
│   └── main.js         # Scroll effects, animations, form
├── assets/
│   └── resume.pdf      # Add your resume here
└── README.md
```

---

## ✨ Features

- **Multi-section layout** — About, Skills, Projects, Achievements, Contact
- **Smooth scrolling** navigation with active link highlighting
- **Scroll reveal animations** using IntersectionObserver API
- **Hamburger menu** for mobile devices
- **Fully responsive** — works on all screen sizes
- **Contact form** — ready to connect with Formspree (no backend needed)
- **Deployed on GitHub Pages**

---

## 🚀 How to Run Locally

1. **Clone the repo**
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Open in browser**
   - Simply open `index.html` in your browser, OR
   - Use VS Code's **Live Server** extension for auto-reload

---

## 🛠️ How to Customize

### Change your name
In `index.html`, find `Your Name` and replace it everywhere.

### Add your photo
Add an image to `assets/` and reference it in the About section of `index.html`.

### Add your resume
1. Place your PDF in `assets/resume.pdf`
2. In `js/main.js`, find the resume button section and uncomment:
   ```js
   window.open('assets/resume.pdf', '_blank');
   ```

### Make the contact form work (no backend needed)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your endpoint URL
3. In `index.html`, update the form:
   ```html
   <form class="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">
   ```
4. Remove the `id="contact-form"` JS listener from `main.js`

### Add more projects
Copy a `.project-card` div in `index.html` and fill in your details.

---

## 🌐 Deploy to GitHub Pages

1. Push your code to GitHub
2. Go to repo **Settings → Pages**
3. Set source to `main` branch, `/ (root)` folder
4. Your site will be live at `https://yourusername.github.io/portfolio`

---

## 🧰 Tech Stack

| Tech | Used For |
|------|----------|
| HTML5 | Structure |
| CSS3 | Styling, animations, responsive layout |
| JavaScript (Vanilla) | Scroll effects, nav highlighting, form |
| Google Fonts | Typography (Syne + DM Sans) |
| GitHub Pages | Deployment |

---

## 📄 License

Open source — feel free to use and customize for your own portfolio.
