# Micro-Frontend Setup with Vite Module Federation

A modular micro-frontend architecture using Vite and Module Federation, featuring a root shell application that dynamically loads remote modules for Dashboard, Products, About, and Contact pages.

## Project Structure

```
micro-frontend-setup/
├── root/                    # Shell/Host application (Main entry point on port 5000)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Layout.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── Header/
│   │   │   └── index.jsx
│   │   └── Footer/
│   │       └── index.jsx
│   ├── vite.config.js      # Root config with federation remotes
│   ├── package.json
│   └── index.html
│
├── dashboard/              # Remote module (Port 4173 for preview)
│   ├── src/
│   │   ├── DashboardApp.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js      # Exposes ./DashboardApp
│   └── package.json
│
├── products/               # Remote module (Port 4176 for preview)
│   ├── src/
│   │   ├── ProductsApp.jsx
│   │   ├── components/
│   │   │   └── Products.jsx
│   │   └── main.jsx
│   ├── vite.config.js      # Exposes ./ProductsApp
│   └── package.json
│
├── about/                  # Remote module (Port 4174 for preview)
│   ├── src/
│   │   ├── AboutApp.jsx
│   │   └── main.jsx
│   ├── vite.config.js      # Exposes ./AboutApp
│   └── package.json
│
└── contact/                # Remote module (Port 4175 for preview)
    ├── src/
    │   ├── ContactApp.jsx
    │   └── main.jsx
    ├── vite.config.js      # Exposes ./ContactApp
    └── package.json
```

---

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Step 1: Install Root Module Dependencies

Navigate to the root directory and install packages:

```bash
cd root
npm install
```

**Root Module Packages:**
```json
{
  "dependencies": {
    "@originjs/vite-plugin-federation": "^1.4.1",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-router-dom": "^7.12.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "vite": "^7.2.4"
  }
}
```

**Key Dependencies:**
- `@originjs/vite-plugin-federation` - Module Federation plugin for Vite
- `react-router-dom` - Routing in the host application
- `@vitejs/plugin-react` - React support for Vite

### Step 2: Install Remote Module Dependencies

Install dependencies for each remote module:

```bash
cd ../dashboard && npm install
cd ../products && npm install
cd ../about && npm install
cd ../contact && npm install
```

**Remote Module Packages:**
```json
{
  "dependencies": {
    "@originjs/vite-plugin-federation": "^1.4.1",
    "react": "^19.2.0",
    "react-dom": "^19.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^5.1.1",
    "eslint": "^9.39.1",
    "vite": "^7.2.4"
  }
}
```

---

## Vite Configuration

### Root Module - Host Application

**File: `root/vite.config.js`**

```javascript
import { defineConfig } from "vite";
import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    federation({
      name: "root",                           // Unique name for host app
      remotes: {
        // Map remote module names to their entry files
        dashboard: "http://localhost:4173/assets/remoteEntry.js",
        about: "http://localhost:4174/assets/remoteEntry.js",
        products: "http://localhost:4176/assets/remoteEntry.js",
        contact: "http://localhost:4175/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],        // Shared libraries between modules
    }),
    react(),
  ],
  server: {
    port: 5000,                              // Main host runs on port 5000
  },
  build: {
    target: "esnext",
  },
});
```

**Configuration Explanation:**
- **`name: "root"`** - Unique identifier for the host application
- **`remotes`** - Maps remote module names to their preview URLs (used after build & preview)
- **`shared`** - Libraries shared between all modules (prevents duplication)
- **`port: 5000`** - Host application port

### Remote Module Structure

**File: `dashboard/vite.config.js`** (Same pattern for products, about, contact)

```javascript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    federation({
      name: "dashboard",                     // Remote module name
      filename: "remoteEntry.js",            // Entry point file
      exposes: {
        "./DashboardApp": "./src/DashboardApp.jsx",  // Exposed components
      },
      shared: ["react", "react-dom"],
    }),
    react(),
  ],
  server: {
    port: 5001,                              // Dev server port (optional)
    cors: true,                              // Enable CORS
  },
});
```

**Configuration Explanation:**
- **`name: "dashboard"`** - Must match the key in root's remotes
- **`filename: "remoteEntry.js"`** - Generated federation entry point
- **`exposes`** - Specifies which components are exported for the host
- **`port: 5001`** - Development server port

---

## Module Structure & Implementation

### Remote Module Entry Point

**Example: `products/src/ProductsApp.jsx`**

```jsx
export default function ProductsApp() {
    return (
        <div>
            <h1>Products Module</h1>
            <Products />
        </div>
    );
}
```

### Exposing Modules

Each remote module must export a component in its `vite.config.js`:

| Module | Port (Preview) | Exposed Component | Export Path |
|--------|---|---|---|
| **dashboard** | 4173 | `./DashboardApp` | `./src/DashboardApp.jsx` |
| **products** | 4176 | `./ProductsApp` | `./src/ProductsApp.jsx` |
| **about** | 4174 | `./AboutApp` | `./src/AboutApp.jsx` |
| **contact** | 4175 | `./ContactApp` | `./src/ContactApp.jsx` |

### Host Application Integration

**File: `root/src/App.jsx`**

```jsx
import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const DashboardModule = lazy(() => import("dashboard/DashboardApp"));
const ProductsModule = lazy(() => import("products/ProductsApp"));
const AboutModule = lazy(() => import("about/AboutApp"));
const ContactModule = lazy(() => import("contact/ContactApp"));

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route 
                    path="/" 
                    element={
                        <Suspense fallback={<div>Loading...</div>}>
                            <DashboardModule />
                        </Suspense>
                    } 
                />
                <Route 
                    path="/products" 
                    element={
                        <Suspense fallback={<div>Loading...</div>}>
                            <ProductsModule />
                        </Suspense>
                    } 
                />
                <Route 
                    path="/about" 
                    element={
                        <Suspense fallback={<div>Loading...</div>}>
                            <AboutModule />
                        </Suspense>
                    } 
                />
                <Route 
                    path="/contact" 
                    element={
                        <Suspense fallback={<div>Loading...</div>}>
                            <ContactModule />
                        </Suspense>
                    } 
                />
            </Routes>
        </BrowserRouter>
    );
}
```

---

## Build & Deployment

### Step 1: Build All Modules

Build each remote module first, then the root:

```bash
# Build dashboard
cd dashboard
npm run build
cd ..

# Build products
cd products
npm run build
cd ..

# Build about
cd about
npm run build
cd ..

# Build contact
cd contact
npm run build
cd ..

# Build root (host)
cd root
npm run build
cd ..
```

**Build Output:**
- Creates `dist/` folder in each module
- Generates `remoteEntry.js` in each remote module's build folder
- Generates bundle for the host application

### Step 2: Preview Mode

Start all modules in preview mode. Open separate terminals for each:

**Terminal 1 - Dashboard (Port 4173):**
```bash
cd dashboard
npm run preview
# Output: http://localhost:4173
```

**Terminal 2 - About (Port 4174):**
```bash
cd about
npm run preview
# Output: http://localhost:4174
```

**Terminal 3 - Contact (Port 4175):**
```bash
cd contact
npm run preview
# Output: http://localhost:4175
```

**Terminal 4 - Products (Port 4176):**
```bash
cd products
npm run preview
# Output: http://localhost:4176
```

**Terminal 5 - Root / Host (Port 5000):**
```bash
cd root
npm run preview
# Output: http://localhost:5000
```

### Step 3: Access the Application

Open your browser and navigate to:

```
http://localhost:5000
```

The root module will load and dynamically fetch the remote modules from:
- Dashboard: `http://localhost:4173/assets/remoteEntry.js`
- About: `http://localhost:4174/assets/remoteEntry.js`
- Contact: `http://localhost:4175/assets/remoteEntry.js`
- Products: `http://localhost:4176/assets/remoteEntry.js`

---

## Development Workflow

### Run Multiple Modules in Development

For development, run each module with `npm run dev` in separate terminals:

**Terminal 1 - Root (Port 5000):**
```bash
cd root
npm run dev
```

**Terminal 2 - Dashboard (Port 5001 or custom):**
```bash
cd dashboard
npm run dev
```

**Terminal 3 - Products (Port 5002 or custom):**
```bash
cd products
npm run dev
```

**Terminal 4 - About (Port 5003 or custom):**
```bash
cd about
npm run dev
```

**Terminal 5 - Contact (Port 5004 or custom):**
```bash
cd contact
npm run dev
```

Then access the app at: `http://localhost:5000`

---

## Port Configuration Reference

### Development Ports (npm run dev)
- **Root (Host)**: 5000
- **Dashboard**: 5001
- **Products**: 5001 (needs update)
- **About**: 5001 (needs update)
- **Contact**: 5001 (needs update)

### Preview/Production Ports (npm run preview)
- **Root (Host)**: 5000
- **Dashboard**: 4173
- **About**: 4174
- **Contact**: 4175
- **Products**: 4176

---

## Scripts Reference

Each module includes the following npm scripts:

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

---

## Troubleshooting

### Issue: Remote modules not loading

**Solution:**
1. Ensure all remote modules are built: `npm run build` in each module
2. Verify preview servers are running on correct ports
3. Check browser console for CORS errors
4. Verify `remotes` URLs in `root/vite.config.js` match running ports

### Issue: Port already in use

**Solution:**
```bash
# Kill process on port 5000 (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue: Module imports not resolving

**Solution:**
1. Ensure component is properly exported in remote module's `vite.config.js`
2. Use dynamic `import()` with `Suspense` in host application
3. Clear browser cache or hard refresh

---

## Best Practices

1. **Shared Dependencies** - Always include React and React-DOM in `shared` array
2. **Module Isolation** - Keep each module independent with minimal cross-module dependencies
3. **Error Boundaries** - Wrap remote modules with error boundaries in the host
4. **Versioning** - Maintain consistent package versions across modules
5. **CORS** - Enable CORS in remote modules for proper loading
6. **Port Management** - Use distinct ports to avoid conflicts

---

## Next Steps

- Add error boundaries for better error handling
- Implement shared state management (Context API or Redux)
- Add TypeScript support
- Implement lazy loading optimization
- Add unit testing with Vitest
- Set up CI/CD pipeline

---

## Resources

- [Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [Vite Official Documentation](https://vitejs.dev/)
- [OriginJS Vite Plugin Federation](https://github.com/originjs/vite-plugin-federation)
- [React Documentation](https://react.dev/)
- [React Router v7 Documentation](https://reactrouter.com/)

---

## License

MIT
