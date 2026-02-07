import AccountCard from "./AccountCard.jsx";

/**
 * AccountGrid Component
 *
 * Renders a responsive Bootstrap grid container that displays social media accounts.
 * Maps an array of accounts to AccountCard components with responsive column breakpoints.
 *
 * @param {Object} props - Component props
 * @param {Array} props.accounts - Array of account objects to display
 * @param {Function} props.onEdit - Callback function when an account's edit button is clicked
 * @param {Function} props.onDelete - Callback function when an account's delete button is clicked
 *
 * Requirements: 1.1, 1.3
 */
function AccountGrid({ accounts, onEdit, onDelete }) {
  return (
    <div className="row g-3 g-md-4 animate-fadeIn">
      {accounts.map((account) => (
        <AccountCard
          key={account.id}
          account={account}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default AccountGrid;
