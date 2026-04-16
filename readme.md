# React Router DOM – Notes

## 📌 What is React Router DOM?

This is my simple repo that i build to understand react router dom and its features and below this are the notes:

React Router DOM is a library used in React to handle navigation between different pages (components) without reloading the entire page.

👉 It helps us build **Single Page Applications (SPA)** where only parts of the UI update instead of full page reloads.

---

## ❓ What is `RouterProvider`?

`RouterProvider` is the component that **activates routing** in your app.

- It takes a `router` configuration
- It decides which component to render based on the URL

```js
<RouterProvider router={router} />
```

👉 Without this, routing will not work.

---

## ❓ What is `createBrowserRouter`?

It is used to define all routes in a structured way.

```js
const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
]);
```

👉 This is just configuration, not execution.

---

## ❓ What is the problem without Layout and Outlet?

### Without Layout:

```js
{
  path: "/",
  element: (
    <>
      <Navbar />
      <Home />
    </>
  )
}
```

### Issues:

- ❌ Repeating Navbar in every route
- ❌ Hard to maintain
- ❌ Not scalable for large apps
- ❌ No clear structure

---

## ❓ What is Layout?

Layout is a component that contains **common UI** (like Navbar, Footer).

```js
const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};
```

👉 It acts as a **wrapper for all pages**.

---

## ❓ What is `Outlet`?

`Outlet` is a placeholder where the matched route component will render.

```js
<Outlet />
```

👉 It dynamically changes based on the current URL.

---

## 🧠 Intuition

Layout = Fixed UI (Navbar)
Outlet = Changing UI (Pages)

---

## ❓ What is `children` in router config?

`children` defines **nested routes inside a parent route**.

```js
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
    ],
  },
]);
```

👉 These routes render inside `<Outlet />`

---

## ❓ What is Nested Routing?

Nested routing means **routes inside routes**.

Example:

```
/dashboard
   ├── /dashboard/profile
   ├── /dashboard/settings
```

👉 This helps organize complex UI structures.

---

## ⚙️ How everything works together

1. URL is matched with route config
2. Parent route renders (Layout)
3. Child route is found inside `children`
4. Child component is rendered inside `<Outlet />`

---

## 🧠 Visual Flow

```
RouterProvider
   ↓
Layout
 ├── Navbar (fixed)
 └── Outlet (dynamic)
        ↓
     Home / About / Contact
```

---

## ❗ Important Rules

- `Link` must be used inside Router
- `Outlet` must exist if using `children`
- `children` define what goes inside `Outlet`
- Layout should wrap common UI

---

## ⚡ Key Takeaways

- Layout avoids repeating UI
- Outlet controls dynamic rendering
- children enable nested routing
- Nested routing improves structure (not mainly performance)

---

## 🚀 Final Summary

React Router DOM helps manage navigation in React apps.

- Use `createBrowserRouter` to define routes
- Use `RouterProvider` to enable routing
- Use `Layout` for common UI
- Use `Outlet` for dynamic content
- Use `children` for nested routes

👉 Together, they help build scalable and well-structured applications.
