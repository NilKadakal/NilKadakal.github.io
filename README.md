# Nil Kadakal — Personal Portfolio

**Software engineering, AI, and the work beyond the code.**

[**View the live website**](https://nilkadakal.github.io/) · [LinkedIn](https://www.linkedin.com/in/nilkadakal/) · [GitHub](https://github.com/NilKadakal)

## About this website

This repository contains the source code for **my personal portfolio website** — a place to share who I am, what I've built, where I've worked, and the communities I've contributed to.

I'm **Nil Kadakal**, a Computer Science and Engineering student at **Sabancı University**, pursuing a minor in **Decision and Behavior**. My interests lie at the intersection of backend development, artificial intelligence, data, automation, and product development. I enjoy working on software that solves actual problems, but I also care about the people, collaboration, and decisions behind the technology.

The website brings those sides together. It's designed for recruiters, engineers, collaborators, and anyone interested in exploring my experience and projects beyond a one-page résumé.

## Explore the portfolio

| Section | What you'll find |
| --- | --- |
| **Work Experience** | Engineering and technology internships at **Oyak Renault, Akbank, Microsoft, and Finnovation**, with the tools and problems I worked on. |
| **Selected Projects** | **SUClub**, a student-club discovery platform; a **Local RAG Assistant**; **Developer Salary Intelligence**; and research on **AI-driven business decisions**. |
| **Extracurricular Activities & Volunteering** | Leadership at the **Industrial Engineering Society (IES)**, university and academic mentorship, and institutional communications work. |
| **About Me** | My education, interests, technical toolkit, and approach to building software. |
| **Contact** | Links to connect on LinkedIn, explore my GitHub, or get in touch via email. |

## Design & development

I built the site as a **fast, responsive, single-page portfolio** that feels technical without sacrificing clarity or readability.

- **HTML5, CSS3, and vanilla JavaScript** — no frontend framework or build pipeline.
- **Motion with restraint** — an animated code-inspired canvas, smooth scrolling, scroll-triggered reveals, and subtle interface transitions.
- **Responsive layout** — adapted for desktop, tablet, and mobile, including a mobile navigation menu.
- **Accessible interactions** — semantic markup, keyboard focus styles, and reduced-motion support.
- **Search-friendly foundation** — page metadata, structured data, `sitemap.xml`, `robots.txt`, and Google Search Console verification.
- **GitHub Pages hosting** — static files served directly from this repository.

The animated background and interface illustrations are visual elements of the portfolio; the technical accomplishments and project descriptions refer to my actual work.

## Run locally

No installation or dependencies are required. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/NilKadakal/NilKadakal.github.io.git
cd NilKadakal.github.io
```

For a local development server (recommended), run:

```bash
python -m http.server 8000
```

Then visit **http://localhost:8000**.

## Project structure

```text
├── index.html           # Portfolio content, sections, and SEO metadata
├── style.css            # Visual design, transitions, and responsive layout
├── script.js            # Animated background, navigation, and interactions
├── assets/              # Profile photo and favicon
├── robots.txt           # Crawling directives
├── sitemap.xml          # Website sitemap
├── googlec2b6c477aaae999f.html  # Search Console verification
└── README.md
```

## Deployment

This portfolio is hosted with **GitHub Pages** at [nilkadakal.github.io](https://nilkadakal.github.io/). To publish changes, update the files in the repository root and push to the branch configured in **Settings → Pages** (typically `main`, `/ (root)`). Check **Actions** for the Pages deployment result.

The Google verification HTML file must remain in the repository root for Search Console ownership verification.

---

**Built and maintained by Nil Kadakal.**
