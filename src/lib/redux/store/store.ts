import { configureStore } from "@reduxjs/toolkit";
import dashboardSlice from "../features/DashboardProvider";

export const makeStore = () => {
  return configureStore({
    reducer: {
      dashboard: dashboardSlice,
    },
  });
};

// Tipos para TypeScript
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
