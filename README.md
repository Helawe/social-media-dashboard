# Social Media Dashboard

A modern, responsive web application for managing and monitoring multiple social media accounts. Built with React, Redux Toolkit, and Material UI, this dashboard provides an intuitive interface for tracking followers, engagement rates, and post counts across different platforms.

## Features

- **Account Management**: Add, edit, and delete social media accounts with ease
- **Real-time Updates**: Immediate UI updates without page refreshes
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Form Validation**: Client-side validation ensures data quality
- **Modern UI**: Clean interface using Material UI components
- **Dark/Light Theme**: Toggle between dark and light themes with a button in the top-right corner (dark mode is default)
- **State Management**: Centralized state with Redux Toolkit for predictable data flow

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository or download the project files

2. Navigate to the project directory:

```bash
cd social-media-dashboard
```

3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173` (or another port if 5173 is in use).

## Available Scripts

- `npm run dev` - Starts the development server with hot module replacement
- `npm run build` - Creates an optimized production build in the `dist` folder
- `npm run preview` - Previews the production build locally
- `npm run lint` - Runs ESLint to check code quality
- `npm test` - Runs the test suite in watch mode
- `npm run test:ui` - Opens the Vitest UI for interactive testing
- `npm run test:coverage` - Generates a test coverage report

## Project Structure

```
social-media-dashboard/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AccountCard.jsx          # Displays individual account information
│   │   ├── AccountForm.jsx          # Form for adding/editing accounts
│   │   ├── AccountGrid.jsx          # Grid layout for account cards
│   │   ├── AccountModal.jsx         # Modal dialog for account operations
│   │   ├── DeleteConfirmationModal.jsx  # Confirmation dialog for deletions
│   │   └── ThemeToggle.jsx          # Theme switcher button component
│   ├── features/            # Redux slices and state logic
│   │   ├── accounts/
│   │   │   └── accountsSlice.js     # Redux slice for account management
│   │   └── theme/
│   │       └── themeSlice.js        # Redux slice for theme management
│   ├── models/              # Data models and business logic
│   │   └── Account.js               # Account entity definition
│   ├── pages/               # Main application views
│   │   └── Dashboard.jsx            # Main dashboard page
│   ├── services/            # API and data services
│   │   └── accountsAPI.js           # Mock API for account data
│   ├── store/               # Redux store configuration
│   │   └── store.js                 # Store setup and middleware
│   ├── test/                # Test configuration and utilities
│   │   └── setup.js                 # Test environment setup
│   ├── utils/               # Helper functions and utilities
│   │   └── validation.js            # Form validation logic
│   ├── App.jsx              # Root application component
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── .gitignore
├── package.json
├── vite.config.js           # Vite configuration
├── vitest.config.js         # Vitest test configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── README.md
```

### Directory Explanations

- **components/**: Contains all reusable React components. Each component handles a specific piece of UI functionality and can be composed together to build complex interfaces.

- **features/**: Houses Redux slices that manage specific features of the application. Each slice contains reducers, actions, and selectors related to a particular domain (e.g., accounts).

- **models/**: Defines data structures and business logic. The Account model specifies the shape of account data and provides validation rules.

- **pages/**: Contains top-level view components that represent entire pages or major sections of the application. The Dashboard page orchestrates multiple components to create the main interface.

- **services/**: Handles external data operations. Currently uses a mock API that simulates asynchronous data fetching. This layer can be easily replaced with real API calls.

- **store/**: Configures the Redux store, combining slices and applying middleware. This is the single source of truth for application state.

- **test/**: Contains test configuration files and shared test utilities used across the test suite.

- **utils/**: Provides helper functions and utilities used throughout the application, such as form validation and data formatting.

## Technical Choices

### Redux Toolkit

Redux Toolkit was chosen for state management because it:

- Reduces boilerplate code with built-in utilities
- Includes Immer for immutable state updates
- Provides excellent TypeScript support
- Simplifies async logic with createAsyncThunk
- Offers Redux DevTools integration out of the box

The centralized state management ensures consistent data across all components and makes the application easier to debug and maintain.

### Material UI (MUI)

Material UI provides:

- Pre-built, accessible components following Material Design principles
- Consistent styling and theming capabilities
- Responsive components that work across devices
- Extensive customization options
- Active community and comprehensive documentation

MUI components handle complex interactions (modals, forms, buttons) while maintaining a professional appearance.

### Bootstrap 5 + Tailwind CSS

This hybrid styling approach combines the strengths of both frameworks:

**Bootstrap 5** provides:

- Robust grid system for responsive layouts
- Consistent spacing utilities
- Battle-tested layout patterns

**Tailwind CSS** offers:

- Utility-first approach for rapid styling
- Fine-grained control over design details
- Responsive utilities for mobile-first design
- Minimal CSS bundle size with purging

Together, they enable fast development while maintaining design flexibility and keeping the final bundle size reasonable.

## Mock API

The application currently uses a mock API (`src/services/accountsAPI.js`) that simulates network requests with artificial delays. This approach allows for:

- Development without backend dependencies
- Predictable testing scenarios
- Easy demonstration of loading states

### Replacing with a Real API

To connect to a real backend:

1. Open `src/services/accountsAPI.js`

2. Replace the mock implementation with actual HTTP requests:

```javascript
// Example using fetch API
export const accountsAPI = {
  async fetchAccounts() {
    const response = await fetch("https://your-api.com/accounts");
    if (!response.ok) throw new Error("Failed to fetch accounts");
    return response.json();
  },

  async createAccount(account) {
    const response = await fetch("https://your-api.com/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(account),
    });
    if (!response.ok) throw new Error("Failed to create account");
    return response.json();
  },

  // Add updateAccount and deleteAccount methods as needed
};
```

3. Update the Redux slice (`src/features/accounts/accountsSlice.js`) to handle server-side operations:
   - Modify `addAccount` to call the API and handle the response
   - Modify `editAccount` to send updates to the server
   - Modify `deleteAccount` to remove records from the server

4. Add error handling for network failures and server errors

5. Consider adding authentication headers if your API requires them

## Testing

The project uses Vitest and React Testing Library for testing. Tests are co-located with their source files using the `.test.js` or `.test.jsx` extension.

Note: Because it's a bonus and a plus task, i only did basic tests for: 'AccountCard.test.jsx', 'AccountForm.test.jsx', and 'Dashboard.test.jsx'.

Run tests with:

```bash
npm test
```

The test suite includes:

- Unit tests for only two components: 'AccountCard.jsx' and 'AccountForm.jsx'
- Unit tests for the page: 'Dashboard.jsx'
- Tests using React Testing Library

## Browser Support

The application supports all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

When contributing to this project:

1. Follow the existing code structure and naming conventions
2. Write tests for new features
3. Ensure all tests pass before submitting changes
4. Run the linter to maintain code quality

## License

This project is private and not licensed for public use.
