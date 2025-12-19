import { createSlice } from "@reduxjs/toolkit";

interface DashboardConfig {
  tabs: { name: string; icon: string }[];
}

export const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    names: [] as string[],
    dashbaordData: {} as Record<string, DashboardConfig>,
  },
  reducers: {
    addDashboard: (state, action) => {
      const exists = state.names.includes(action.payload);

      if (!exists) {
        state.names.push(action.payload);
      }
    },
    deleteDashboard: (state, action) => {
      state.names = state.names.filter((item) => item != action.payload);
    },
  },
});
export const { addDashboard, deleteDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
