# Eureka E-Commerce: Pixel-Perfect Storefront Architecture
An advanced, production-ready React storefront implementation mapped from Figma Community Design tokens. 

---

## 1. Executive Summary & Design Philosophy
**Eureka** is a highly modular, decoupled e-commerce client-side web application built with **React**, **Redux Toolkit (RTK)**, and **CSS Modules**. The architectural focus of this project is to implement a pixel-perfect user interface matching Figma design tokens, whilst maintaining industry-standard engineering guidelines:
*   **Separation of Concerns**: UI presentation is entirely decoupled from business logic and state management.
*   **Atomic Component Hierarchy**: Elements are broken down into reusable micro-components (atoms/molecules) rather than monolithic structures.
*   **Scoped Styling Capsule**: Scopes styles locally to prevent side-effects or styling bleeding across routing contexts.

---

## 2. Core Architecture & Tech Stack
*   **Client Core**: React (Functional components, Custom hooks, dynamic routing).
*   **Global State Container**: Redux Toolkit (Slices for Shopping Cart actions, Catalog filters, and User login/order lookup sessions).
*   **Styling Engine**: CSS Modules + Global design tokens.
*   **Routing**: React Router DOM (v6) with path matching and dynamic navigation hooks.
*   **Build Pipeline**: Vite (fast module bundling and hot module replacement).

---

## 3. State Management Architecture

State is managed globally through a unified Redux store, segmented into three slices:

```mermaid
graph TD
    Store[Redux Store] --> Cart[cartSlice]
    Store --> Catalog[catalogSlice]
    Store --> Session[sessionSlice]

    Cart --> C_State[Items List, Count, Price Total]
    Catalog --> Cat_State[Products DB, Active Filters, Sorting]
    Session --> S_State[User Profiles, Active Account, Order History]
```

### A. Cart Slice (`cartSlice.js`)
*   **Unique Item Indication**: Identifies uniqueness in the bag by compounding the `product.id` and the `selectedSize` string (allowing multiple sizes of the same shoe model to live concurrently in the cart as distinct entities).
*   **Actions**:
    *   `addToCart`: Increments item quantity if the exact size exists, or appends a new item payload.
    *   `removeFromCart`: Removes items by matching compound ID and size key.
    *   `updateQuantity`: Modifies items quantity safely with bounds checking (`Math.max(1, qty)`).
    *   `clearCart`: Flushes the bag on checkout completion.

### B. Catalog Slice (`catalogSlice.js`)
*   **Interactive Search & Filter Engine**: Leverages complex combined selectors to filter the product catalog by categories, gender segments, kids segments, color parameters, and price boundaries.
*   **Selectors**:
    *   `selectFilteredProducts`: Computes search matching, category intersection, price range filtering, and handles sorting bounds (`Price: Low-High`, `Price: High-Low`, `Newest`) using a single memoized chain.

### C. Session Slice (`sessionSlice.js`)
*   **Simulated Authentication**: Controls login credentials and maps authentications.
*   **Simulated Order Tracking**: Maintains order tracking matrices that look up shipment stages (`Shipped`, `Processing`) when queried with an Order ID and corresponding Email.

---

## 4. Figma Design Token Mappings
Styles are defined in the global design system file [`src/index.css`](src/index.css) to match Figma Dev Mode specification:

*   **Colors**:
    *   Primary Text & Accents: `#111111` (Figma `fill_a9212bf5`)
    *   Pure Black borders & icons: `#000000` (Figma `fill_34dc0314`)
    *   Secondary elements / Gray Text: `#757575` (Figma `fill_97744796`)
    *   Soft container backgrounds: `#F5F5F5` (Figma `fill_44168f3d`)
    *   Canvas Background: `#FFFFFF` (Figma `fill_658ab2fa`)
*   **Typography**:
    *   Main font stack: `Helvetica Neue`, Helvetica, Arial, sans-serif (used for headers and CTA nodes).
    *   Body text: `Roboto`, `Inter`, sans-serif (used for item descriptions, forms, and secondary logs).

---

## 5. Directory & File Structure
```text
Eureka-master/
├── public/                # Static assets and icons
├── src/
│   ├── components/        # Scoped layouts and micro-components
│   │   ├── Header.jsx
│   │   ├── Header.module.css
│   │   ├── Footer.jsx
│   │   ├── Footer.module.css
│   │   ├── ProductCard.jsx
│   │   ├── ProductCard.module.css
│   │   ├── SidebarFilters.jsx
│   │   └── SidebarFilters.module.css
│   ├── store/             # Global Redux setup
│   │   ├── index.js
│   │   └── slices/
│   │       ├── cartSlice.js
│   │       ├── catalogSlice.js
│   │       └── sessionSlice.js
│   ├── pages/             # Route-level screens
│   │   ├── Homepage.jsx
│   │   ├── Men.jsx
│   │   ├── Women.jsx
│   │   ├── Exploring.jsx
│   │   ├── Selection.jsx
│   │   ├── Cart.jsx
│   │   ├── ViewOrder.jsx
│   │   ├── Login.jsx
│   │   ├── TroubleShooting.jsx
│   │   ├── Blog.jsx
│   │   └── PolicyPage.jsx
│   ├── App.jsx            # Routing configurations and global layouts
│   ├── main.jsx           # ReactDOM renderer and Redux Provider hook
│   └── index.css          # Design tokens and resets
├── index.html
├── package.json
└── vite.config.js
```

---

## 6. Execution & Installation Guide

### Prerequisites
*   Node.js (v18 or higher recommended)
*   npm (or yarn)

### Step 1: Install Dependencies
Run npm install to pull down React standard runtimes, Redux libraries, and React-Router packages:
```bash
npm install
```

### Step 2: Boot Development Server
Run the local Vite development server:
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** in your browser.

### Step 3: Production Build & Compile Checks
To test for bundler, compilation, or lint errors, build the production bundle:
```bash
npm run build
```
The compiled output is optimized and saved to the `dist/` directory.

---

## 7. Pedagogical Takeaways
This application highlights how e-commerce flows can be represented in a Single Page Application (SPA). By isolating concerns—where components focus strictly on dispatching events and subscribing to state updates rather than handling data mutations—the client-side application remains maintainable, scalable, and highly performant.
