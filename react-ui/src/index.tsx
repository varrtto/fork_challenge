import CssBaseline from "@mui/material/CssBaseline";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { App } from "./App";
import "./index.css";
import { store } from "./store";

const root = createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <CssBaseline>
    <Provider store={store}>
      <App />
    </Provider>
  </CssBaseline>,
);
