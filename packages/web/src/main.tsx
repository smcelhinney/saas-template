import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import "@/index.css";
import { AppProviders } from "@/providers/AppProviders";
import { router } from "./router";

const container = document.getElementById("root")!;
const root = ReactDOM.createRoot(container);

root.render(
  <AppProviders>
    <RouterProvider router={router} />
  </AppProviders>
);
