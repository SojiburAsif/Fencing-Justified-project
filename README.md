# Fencing Justified

[Live Demo → fencing-justified-project.vercel.app](https://fencing-justified-project.vercel.app/)

A modern, responsive Next.js frontend scaffolded with `create-next-app`. Built with Tailwind CSS, Swiper carousels and optimized fonts via `next/font`. Clean UI focused on product showcasing and easy customization.

---

## 🔥 Highlights

* ✅ **Next.js (App Router)** with optimized font loading
* ✅ **Tailwind CSS** for utility-first responsive styling
* ✅ **Swiper** based carousels and `react-icons` for consistent iconography
* ✅ Production-ready — deployed on **Vercel** (live link above)

---

## 🧭 Quick Start

Clone the repository and run locally:

```bash
# clone
git clone https://github.com/<your-username>/fencing-justified-project.git
cd fencing-justified-project

# install dependencies
npm install
# or
# yarn
# or
# pnpm install

# development server
npm run dev
# open http://localhost:3000
```

---

## 📦 Available Scripts

* `dev` — Run Next.js in development mode (`next dev`)
* `build` — Create an optimized production build (`next build`)
* `start` — Run the production build (`next start`)
* `lint` — Run the linter (if configured)

```bash
npm run build
npm start
```

---

## 🛠️ Tech Stack

* Next.js (App Router)
* React
* Tailwind CSS
* Swiper (carousel)
* react-icons
* Vercel (hosting)

---

## 📁 Project Structure (recommended)

```
├─ app/
│  ├─ layout.js        # Root layout & metadata
│  ├─ page.js          # Home page
│  └─ (other routes/components)
├─ public/             # static assets (images, favicon)
├─ src/components/     # Navbar, Footer, Hero, Products, etc.
├─ styles/             # global css (Tailwind build)
├─ next.config.js
├─ tailwind.config.js
└─ package.json
```

---

## ⚙️ Environment Variables

This project currently does **not** require environment variables to run locally. If you add third-party services later (API keys, Stripe, Firebase, etc.), create a `.env.local` file and add those variables. When deploying on Vercel, add the same keys under **Project → Settings → Environment Variables**.

Example:

```
NEXT_PUBLIC_API_URL=https://api.example.com
```

---

## 📦 Deployment (Vercel)

This project is already deployed on Vercel. To deploy your own copy:

1. Push repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and import the repo.
3. Vercel auto-detects Next.js; set build command to `npm run build` (default) and output directory to `.next`.
4. Deploy — Vercel will provide a production URL and auto-deploy on every push.

---

## ✅ Tips & Best Practices

* Keep large images inside `public/` and reference them as `/images/...` for easier caching.
* Use `next/image` for performance when using remote images (and configure allowed domains in `next.config.js`).
* For client components using React hooks, place `"use client"` at the top of the component file.
* Test production build locally: `npm run build && npm start`.

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit changes: \`git commit -m "Add feature"
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

Add your preferred license (e.g., MIT) by creating a `LICENSE` file in the repository.

---

If you want, I can also:

* generate a nice `favicon` and wire it into `app/layout.js`
* add README badges (Vercel, license, repo size)
* create a minimal `CONTRIBUTING.md` or `CODE_OF_CONDUCT.md`

Tell me which one you want next and I'll add it.
