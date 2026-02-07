import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, it, expect } from "vitest";
import Dashboard from "./Dashboard.jsx";
import accountsReducer from "../features/accounts/accountsSlice.js";

function renderWithStore(ui) {
  const store = configureStore({
    reducer: {
      accounts: accountsReducer,
    },
    preloadedState: {
      accounts: {
        items: [],
        loading: false,
        error: null,
      },
    },
  });

  return render(<Provider store={store}>{ui}</Provider>);
}

describe("Dashboard", () => {
  it("renders dashboard title", () => {
    renderWithStore(<Dashboard />);

    expect(screen.getByText(/social media dashboard/i)).toBeInTheDocument();
  });
});
