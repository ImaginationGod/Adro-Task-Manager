import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Provider } from "react-redux";

import { store } from "./redux/store";

import AppRoutes from "./routes/AppRoutes";
import AuthInitializer from "./components/AuthInitializer";

import "./index.css";

import { Toaster } from "react-hot-toast";

createRoot(
  document.getElementById("root")
).render(
  <StrictMode>
    <Provider store={store}>
      <AuthInitializer>
        <AppRoutes />
      </AuthInitializer>
    </Provider>
    <Toaster />
  </StrictMode>
);