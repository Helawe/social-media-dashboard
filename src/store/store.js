import { configureStore } from "@reduxjs/toolkit";
import accountsReducer from "../features/accounts/accountsSlice";
import themeReducer from "../features/theme/themeSlice";

/**
 * Redux store configuration
 *
 * Configures the Redux store with Redux DevTools integration.
 * The store will be populated with slices as they are created.
 */
export const store = configureStore({
  reducer: {
    accounts: accountsReducer,
    theme: themeReducer,
  },
  // Redux DevTools are automatically enabled in development mode
  // and disabled in production by Redux Toolkit
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
