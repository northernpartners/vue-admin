# Vue Admin Panel

A Vue 3 admin panel using [FlyonUI](https://flyonui.com/) - a Tailwind CSS component library. Features JSON-based data with localStorage persistence.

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
vue-admin/
├── public/
│   └── data/                # JSON data files (initial seed data)
│       ├── users.json
│       └── projects.json
├── src/
│   ├── components/
│   │   ├── Navbar.vue       # Top navigation with dropdowns
│   │   └── Sidebar.vue      # Collapsible drawer sidebar
│   ├── router/
│   │   └── index.js
│   ├── services/
│   │   └── dataService.js   # Data loading & localStorage persistence
│   ├── views/
│   │   ├── Dashboard.vue    # Stats overview
│   │   ├── Users.vue        # User management with modals
│   │   └── Projects.vue     # Project management with user assignment
│   ├── App.vue
│   ├── main.js
│   └── style.css            # Tailwind + FlyonUI configuration
├── index.html
├── package.json
└── vite.config.js           # Vite configuration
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
- FlyonUI drawer component with mini-mode
- Tabler icons via Iconify
- Collapse button in footer

### User Management
- View users with avatars (via pravatar.cc)
- Add new users
- Edit user name, email, role, and status
- Row-level action buttons with FlyonUI icon buttons

### Project Management
- View projects with status badges
- Add new projects
- Edit project name, description, and status
- Assign users to projects (with avatar display)
- Row-level action buttons with FlyonUI icon buttons

### Data Persistence
- Data loads from JSON files on first visit
- All changes persist to localStorage
- Survives page refreshes
- Reset data by running `clearStorage()` in browser console

---

## 7. FlyonUI Components

This project uses [FlyonUI](https://flyonui.com/) - a Tailwind CSS v4 component library.

### Configuration

Tailwind CSS v4 and FlyonUI are configured in `src/style.css`:

```css
@import "tailwindcss";
@plugin "flyonui" {
  themes: corporate --default;
}
@plugin "@iconify/tailwind4";
@import "flyonui/variants.css";
@source "flyonui/dist/index.js";
```

### Available Components

- **Buttons**: `btn btn-primary`, `btn btn-soft`, `btn btn-ghost`, `btn-circle`, `btn-text`
- **Tables**: `table` with `row-hover` for hover effects
- **Badges**: `badge badge-soft badge-success`, `badge badge-info`, `badge badge-secondary`
- **Modals**: Custom implementation using `modal-dialog`, `modal-content`, `modal-header`, `modal-body`, `modal-footer`
- **Avatars**: `avatar` with `w-8 rounded-full` for sizing
- **Sidebar**: FlyonUI `drawer` with `overlay-minified:w-17` for collapsible mini-mode
- **Forms**: `input`, `select`, `label label-text`, `checkbox checkbox-primary`

### Icons

Icons use Tabler via Iconify:
```html
<span class="icon-[tabler--pencil] size-5"></span>
<span class="icon-[tabler--user-plus] size-5"></span>
```

See [Tabler Icons](https://tabler-icons.io/) for available icons.

---

## 8. Adding New Views

1. Create a new `.vue` file in `src/views/`
2. Add the route in `src/router/index.js`
3. Add a menu item in `src/components/Sidebar.vue` with a Tabler icon

---

## 9. Adding New Data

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

*Vue 3 + Vite + TailwindCSS v4 + FlyonUI + Tabler Icons*
