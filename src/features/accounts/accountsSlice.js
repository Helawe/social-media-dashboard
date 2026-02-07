import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchAccounts as fetchAccountsAPI } from "../../services/accountsAPI";

/**
 * Async thunk for fetching accounts from the API
 * Handles loading state and error handling
 */
export const fetchAccounts = createAsyncThunk(
  "accounts/fetchAccounts",
  async () => {
    const accounts = await fetchAccountsAPI();
    return accounts;
  },
);

/**
 * Initial state for accounts slice
 */
const initialState = {
  items: [],
  loading: false,
  error: null,
};

/**
 * Accounts slice with reducers for CRUD operations
 */
const accountsSlice = createSlice({
  name: "accounts",
  initialState,
  reducers: {
    /**
     * Add a new account to the store
     * @param {Object} state - Current state
     * @param {Object} action - Action with account payload
     */
    addAccount: (state, action) => {
      state.items.push(action.payload);
    },

    /**
     * Edit an existing account in the store
     * @param {Object} state - Current state
     * @param {Object} action - Action with updated account payload
     */
    editAccount: (state, action) => {
      const index = state.items.findIndex(
        (account) => account.id === action.payload.id,
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
      // Silently ignore edits to non-existent accounts
    },

    /**
     * Delete an account from the store
     * @param {Object} state - Current state
     * @param {Object} action - Action with account id payload
     */
    deleteAccount: (state, action) => {
      const index = state.items.findIndex(
        (account) => account.id === action.payload,
      );
      if (index !== -1) {
        state.items.splice(index, 1);
      }
      // Silently ignore deletes of non-existent accounts
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle fetchAccounts pending state
      .addCase(fetchAccounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // Handle fetchAccounts fulfilled state
      .addCase(fetchAccounts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
      })
      // Handle fetchAccounts rejected state
      .addCase(fetchAccounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to load accounts";
      });
  },
});

// Export actions
export const { addAccount, editAccount, deleteAccount } = accountsSlice.actions;

// Export reducer
export default accountsSlice.reducer;
