# Finance Tracker Component

A modular React component for tracking personal finances in an Electron menubar application.

## Structure

```
src/components/FinanceTracker/
├── FinanceTracker.tsx           # Main component
├── types.ts                     # TypeScript type definitions
├── utils.ts                     # Utility functions
├── index.ts                     # Main exports
├── components/                  # Reusable UI components
│   ├── BalanceCard.tsx
│   ├── BottomNavigation.tsx
│   ├── CategorySelect.tsx
│   ├── EmptyState.tsx
│   ├── TransactionCard.tsx
│   ├── TransactionTypeToggle.tsx
│   └── index.ts
├── tabs/                        # Tab components
│   ├── OverviewTab.tsx
│   ├── AddTransactionTab.tsx
│   ├── HistoryTab.tsx
│   └── index.ts
└── services/                    # Business logic services
    └── storage.ts
```

## Components

### Main Components

- **FinanceTracker**: Main container component that manages state and routing
- **OverviewTab**: Shows balance summary and recent transactions
- **AddTransactionTab**: Form for adding new transactions
- **HistoryTab**: List of all transactions with delete functionality

### UI Components

- **BalanceCard**: Displays balance, income, or expense amounts
- **TransactionCard**: Individual transaction display with optional delete
- **EmptyState**: Placeholder when no data is available
- **CategorySelect**: Dropdown for selecting transaction categories
- **TransactionTypeToggle**: Toggle between income/expense types
- **BottomNavigation**: Tab navigation at the bottom

### Services

- **storage**: Handles localStorage operations for persistence

### Types

- **Transaction**: Core transaction data structure
- **NewTransaction**: Form data for creating transactions
- **TabType**: Available tab options

## Usage

```tsx
import { FinanceTracker } from '../components/FinanceTracker';

function App() {
  return <FinanceTracker />;
}
```

## Features

- Dark blue theme optimized for menubar apps
- Local storage persistence
- Income and expense tracking
- Category organization
- Transaction history with delete functionality
- Responsive design for narrow menubar windows
- TypeScript support
- Modular component architecture

## Data Flow

1. **Storage Service**: Handles data persistence in localStorage
2. **Main Component**: Manages global state and business logic
3. **Tab Components**: Handle specific UI sections
4. **UI Components**: Reusable presentation components

## Styling

Uses Tailwind CSS with a custom dark blue theme:
- Primary: Blue shades (blue-700, blue-800, blue-900)
- Success: Green-400 for income
- Danger: Red-400 for expenses
- Text: Various blue shades for hierarchy
