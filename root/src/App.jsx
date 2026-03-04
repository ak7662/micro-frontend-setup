import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { Suspense } from "react";
import Layout from "./Layout";

const DashboardApp = React.lazy(() => import("dashboard/DashboardApp"));
const AboutApp = React.lazy(() => import("about/AboutApp"));
const ProductsApp = React.lazy(() => import("products/ProductsApp"));
const ContactApp = React.lazy(() => import("contact/ContactApp"));


export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <DashboardApp />
              </Suspense>
            }
          />
        </Routes>
        <Routes>
          <Route
            path="/about"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <AboutApp />
              </Suspense>
            }
          />
        </Routes>
        <Routes>
          <Route
            path="/products"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <ProductsApp />
              </Suspense>
            }
          />
        </Routes>
        <Routes>
          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <ContactApp />
              </Suspense>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
