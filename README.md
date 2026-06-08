# Vue Admin Panel Boilerplate: Installation Guide

A minimal Vue 3 + Vite boilerplate for quickly creating admin panel mockups with JSON-based data and localStorage persistence.

## Prerequisites

- macOS
- Terminal access

---

## Quick Start

If Node.js is already installed:

```bash
./setup.sh
npm run dev
```

That's it. The script installs dependencies and you're ready to go.

---

## First-Time Setup (Node.js Required)

Follow the steps below if Node.js is not installed.

---

## 1. Install Node.js via nvm

### Install nvm (Node Version Manager)

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

Restart your terminal or run:

```bash
source ~/.zshrc
```

### Install and set Node.js

```bash
nvm install 22
nvm use 22
nvm alias default 22
```

### Verify installation

```bash
node -v    # Expected: v22.x.x
npm -v     # Expected: 10.x.x
```

---

## 2. Install Dependencies

After cloning the repo, run the setup script:

```bash
./setup.sh
```

Or manually:

```bash
npm install
```

---

## 3. Project Structure

```txt
vue-admin-boilerplate/
├── public/
│   └── data/                # JSON data files (initial seed data)
│       ├── users.json
│       └── projects.json
├── src/
│   ├── components/
│   │   └── Sidebar.vue      # Collapsible sidebar with Font Awesome icons
│   ├── router/
│   │   └── index.js
│   ├── services/
│   │   └── dataService.js   # Data loading & localStorage persistence
│   ├── stores/
│   │   └── app.js
│   ├── views/
│   │   ├── Dashboard.vue
│   │   ├── Users.vue        # User management with avatars
│   │   └── Projects.vue     # Project management with user assignment
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 4. Run Development Server

```bash
npm run dev
```

Default URL:

```txt
http://localhost:5173/
```

---

## 5. PM2 Background Process (Optional)

### Install PM2 globally

```bash
npm install -g pm2
```

### Start the dev server with PM2

```bash
pm2 start npm --name vue-admin -- run dev
```

### PM2 Commands

```bash
pm2 status                # View running processes
pm2 logs vue-admin        # View logs
pm2 stop vue-admin        # Stop the process
pm2 restart vue-admin     # Restart the process
pm2 delete vue-admin      # Remove from PM2
```

### Auto-start on system boot

```bash
pm2 startup
pm2 save
```

---

## 6. Features

### Collapsible Sidebar
- Toggle button to collapse/expand the sidebar
- Font Awesome icons for menu items
- Tooltips when collapsed

### User Management
- View users with avatars (via pravatar.cc)
- Add new users
- Edit user name, email, role, and status
- Row-level action icons (visible on hover)

### Project Management
- View projects with status badges
- Add new projects
- Edit project name, description, and status
- Assign users to projects (with avatar display)
- Row-level action icons (visible on hover)

### Data Persistence
- Data loads from JSON files on first visit
- All changes persist to localStorage
- Survives page refreshes
- Reset data by running `clearStorage()` in browser console

---

## 7. Adding New Views

1. Create a new `.vue` file in `src/views/`
2. Add the route in `src/router/index.js`
3. Add a menu item in `src/components/Sidebar.vue` with a Font Awesome icon

---

## 8. Adding New Data

1. Create a JSON file in `public/data/` (e.g., `products.json`)
2. Add the storage key in `src/services/dataService.js`:

```js
const STORAGE_KEYS = {
  'users.json': 'vue-admin-users',
  'projects.json': 'vue-admin-projects',
  'products.json': 'vue-admin-products'  // Add new key
}
```

3. Load and save in your component:

```js
import { loadData, saveData } from '../services/dataService'

// Load data
const products = await loadData('products.json')

// Save changes
saveData('products.json', products.value)
```

---

## Quick Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `pm2 start npm --name vue-admin -- run dev` | Run with PM2 |

---

*Vue 3 + Vite + TailwindCSS + Font Awesome Admin Panel Boilerplate*
