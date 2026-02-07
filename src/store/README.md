# Redux Store Configuration

## Overview

This directory contains the Redux store configuration for the Social Media Dashboard application.

## Files

- `store.js` - Main store configuration using Redux Toolkit's `configureStore`

## Store Configuration

The store is configured with the following features:

### Redux DevTools Integration

Redux DevTools are automatically enabled in development mode and disabled in production. This is handled by Redux Toolkit's `configureStore` function, which:

- Enables DevTools when `process.env.NODE_ENV !== 'production'`
- Provides time-travel debugging capabilities
- Allows inspection of state and actions in the browser

### Usage

To use the store in your application, wrap your root component with the Redux Provider:

```javascript
import { Provider } from "react-redux";
import { store } from "./store/store";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);
```

### Adding Slices

As slices are created, they should be added to the `reducer` object in `store.js`:

```javascript
import accountsReducer from "../features/accounts/accountsSlice";

export const store = configureStore({
  reducer: {
    accounts: accountsReducer,
    // Add more slices here
  },
  devTools: process.env.NODE_ENV !== "production",
});
```

## Requirements Satisfied

- **Requirement 7.1**: Uses Redux Toolkit for state management
- **Requirement 7.2**: Maintains centralized application state
- Redux DevTools integration for development debugging
