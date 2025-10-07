import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [], 
  currentUsername: null,
};

const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {

    addProfile: (state, action) => {
      const u = action.payload;

      const i = state.users.findIndex((x) => x.username === u.username);
      if (i >= 0) state.users[i] = u;
      else state.users.push(u);
    },

    login: (state, action) => {
      const { username, password } = action.payload;
      const found = state.users.find(
        (u) => u.username === username && u.password === password
      );
      state.currentUsername = found ? found.username : null;
    },
    logout: (state) => {
      state.currentUsername = null;
    },
  },
});

export const { addProfile, login, logout } = profileSlice.actions;
export default profileSlice.reducer;

export const selectUsers = (s) => s.profile.users;
export const selectCurrent = (s) =>
  s.profile.users.find((u) => u.username === s.profile.currentUsername) || null;
