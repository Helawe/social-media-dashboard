import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  CircularProgress,
  Alert,
  Button,
  Typography,
  Fab,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AccountGrid from "../components/AccountGrid.jsx";
import AccountModal from "../components/AccountModal.jsx";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal.jsx";
import {
  fetchAccounts,
  addAccount,
  editAccount,
  deleteAccount,
} from "../features/accounts/accountsSlice.js";

/**
 * Dashboard Component
 *
 * Main view for the Social Media Dashboard application.
 * Displays all social media accounts in a responsive grid layout,
 * manages loading and error states, and coordinates CRUD operations
 * through modals.
 *
 * Requirements: 1.1, 1.5, 2.1, 2.2, 2.4
 */
function Dashboard() {
  const dispatch = useDispatch();

  // Select accounts state from Redux store
  const {
    items: accounts,
    loading,
    error,
  } = useSelector((state) => state.accounts);

  // Local state for modal management
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // 'add' | 'edit'
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [accountToDelete, setAccountToDelete] = useState(null);

  // Fetch accounts on component mount
  useEffect(() => {
    dispatch(fetchAccounts());
  }, [dispatch]);

  /**
   * Handle opening the add account modal
   */
  const handleAddClick = () => {
    setModalMode("add");
    setSelectedAccount(null);
    setModalOpen(true);
  };

  /**
   * Handle opening the edit account modal
   * @param {Object} account - Account to edit
   */
  const handleEditClick = (account) => {
    setModalMode("edit");
    setSelectedAccount(account);
    setModalOpen(true);
  };

  /**
   * Handle opening the delete confirmation modal
   * @param {Object} account - Account to delete
   */
  const handleDeleteClick = (account) => {
    setAccountToDelete(account);
    setDeleteModalOpen(true);
  };

  /**
   * Handle closing the account modal
   */
  const handleModalClose = () => {
    setModalOpen(false);
    setSelectedAccount(null);
  };

  /**
   * Handle account form submission
   * @param {Object} accountData - Account data from form
   */
  const handleAccountSubmit = (accountData) => {
    if (modalMode === "add") {
      dispatch(addAccount(accountData));
    } else {
      dispatch(editAccount(accountData));
    }
  };

  /**
   * Handle closing the delete confirmation modal
   */
  const handleDeleteModalClose = () => {
    setDeleteModalOpen(false);
    setAccountToDelete(null);
  };

  /**
   * Handle confirming account deletion
   */
  const handleDeleteConfirm = () => {
    if (accountToDelete) {
      dispatch(deleteAccount(accountToDelete.id));
      handleDeleteModalClose();
    }
  };

  /**
   * Handle retry button click when fetch fails
   */
  const handleRetry = () => {
    dispatch(fetchAccounts());
  };

  // Render loading spinner while fetching
  if (loading || !accounts) {
    return (
      <div className="container">
        <div className="row min-vh-100">
          <div className="col-12 d-flex justify-content-center align-items-center">
            <div className="animate-pulse">
              <CircularProgress size={60} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render error message if fetch fails
  if (error) {
    return (
      <div className="container mt-5 px-3">
        <div className="row">
          <div className="col-12 col-md-8 col-lg-6 mx-auto">
            <div className="transition-all duration-300 ease-in-out">
              <Alert severity="error" className="mb-3 shadow-sm">
                {error}
              </Alert>
            </div>
            <Button
              variant="contained"
              color="primary"
              onClick={handleRetry}
              className="transition-transform duration-200 hover:scale-105"
            >
              Retry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Render empty state message when no accounts exist
  if (accounts.length === 0) {
    return (
      <div className="container mt-5 px-3">
        <div className="row min-vh-50">
          <div className="col-12 col-md-8 col-lg-6 mx-auto text-center">
            <div className="d-flex flex-column align-items-center justify-content-center py-5 transition-opacity duration-500 ease-in">
              <Typography
                variant="h5"
                color="text.secondary"
                gutterBottom
                className="opacity-90"
              >
                No accounts yet
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                className="mb-4 opacity-75"
              >
                Get started by adding your first social media account
              </Typography>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={handleAddClick}
                size="large"
                className="transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                Add Account
              </Button>
            </div>
          </div>
        </div>

        {/* Account Modal */}
        <AccountModal
          open={modalOpen}
          mode={modalMode}
          account={selectedAccount}
          onClose={handleModalClose}
          onSubmit={handleAccountSubmit}
        />
      </div>
    );
  }

  // Render accounts grid
  return (
    <div className="container py-4 py-md-5 px-3 transition-all duration-300">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3">
            <Typography
              variant="h4"
              component="h1"
              className="fw-bold mb-0 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              Social Media Dashboard
            </Typography>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={handleAddClick}
              className="d-none d-sm-inline-flex transition-all duration-200 hover:scale-105 hover:shadow-lg"
            >
              Add Account
            </Button>
          </div>
        </div>
      </div>

      {/* Accounts Grid */}
      <AccountGrid
        accounts={accounts}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      {/* Floating Action Button for mobile */}
      <Fab
        color="primary"
        aria-label="add account"
        onClick={handleAddClick}
        sx={{
          position: "fixed",
          bottom: 16,
          right: 16,
          display: { xs: "flex", sm: "none" },
        }}
        className="transition-transform duration-200 hover:scale-110 shadow-lg"
      >
        <AddIcon />
      </Fab>

      {/* Account Modal */}
      <AccountModal
        open={modalOpen}
        mode={modalMode}
        account={selectedAccount}
        onClose={handleModalClose}
        onSubmit={handleAccountSubmit}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        open={deleteModalOpen}
        accountName={accountToDelete?.platformName || ""}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteModalClose}
      />
    </div>
  );
}

export default Dashboard;
