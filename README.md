# Yimeng Liu Personal Website

This is a static personal profile website for Yimeng Liu. It introduces her professional background in overseas marketing, content marketing, and SEO operations, while also providing a separate page for personal interests.

## Pages

- `index.html`: Main profile page, including hero section, profile introduction, work overview, experience, and contact information.
- `more.html`: Additional landing page for personal interests and lifestyle content.

## Project Structure

```text
.
├── assets/
│   └── profile-photo.jpg
├── index.html
├── more.html
├── script.js
├── styles.css
└── README.md
```

## Features

- Responsive layout for desktop and mobile screens
- Chinese and English language switching
- Personal profile and work showcase sections
- Contact links for email and LinkedIn
- Separate `More` page for personal interests
- Static files only, no server-side runtime required

## Local Preview

You can preview the site by opening `index.html` directly in a browser, or by running a local server:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173/
```

## Deployment

This project is designed to be deployed with GitHub Pages. The current target repository is:

```text
Damoniseverything/Damoniseverything.github.io
```

Once pushed to the `main` branch and GitHub Pages is enabled, the site should be available at:

```text
https://Damoniseverything.github.io
```

## Custom Domain

A custom domain such as `yimengliu.com` can be added later through GitHub Pages settings. After purchasing a domain, configure the domain in the repository Pages settings and update DNS records with the domain provider.
