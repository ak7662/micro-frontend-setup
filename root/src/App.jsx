import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { Suspense } from "react";
import Layout from "./Layout";

const DashboardApp = React.lazy(() => import("dashboard/DashboardApp"));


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
      </Layout>
    </BrowserRouter>
  );
}
