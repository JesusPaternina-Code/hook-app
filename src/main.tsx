import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TasksApp } from "./05-useReducer/TaskApp.tsx";
import FocusScreen from "./04-useRef/FocusScreen.tsx";
import { PokemonPage } from "./03-examples/PokemonPage.tsx";
import { TrafficLightWithHook } from "./02-useEffect/TrafficLightWithHook.tsx";
import { TrafficLight } from "./01-useState/Traffic-Light.tsx";
import { HooksApp } from "./HooksApp.tsx";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/*<HooksApp />*/}
    {/*<TrafficLight />*/}
    {/*<TrafficLightWithHook />*/}
    {/*<PokemonPage />*/}
    {/*<FocusScreen />*/}
    <TasksApp />
  </StrictMode>,
);
