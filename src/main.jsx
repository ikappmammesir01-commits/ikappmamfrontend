import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
// import AppContextProvider from "./context/appcontext.jsx";
import PostContextProvider from "./context/postcontext.jsx";
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
        <PostContextProvider>
          <App />
          <Toaster />
        </PostContextProvider>
    </BrowserRouter>
  </StrictMode>
);