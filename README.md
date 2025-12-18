# Living Page

A collaborative web application where any user can add and improve content for everyone else. Built with Vite, React, TypeScript, Material-UI, and Firebase.

## Concept

The Living Page is a single, shared document composed of ordered blocks. Any authenticated user can:

- Add new blocks
- Edit existing blocks
- Delete blocks (soft delete)
- Reorder blocks

Every edit creates a new immutable version, enabling full version history tracking.

## Features

- ⚡️ Vite for super fast development
- 🎨 Material-UI with emotion styling
- 📝 TypeScript support
- 🔥 Firebase Authentication & Firestore
- 📦 Block-based content system with versioning
- ✅ Testing setup with Vitest and Testing Library
- 🔍 ESLint + Prettier configuration
- 📱 Responsive design ready

## Getting Started

1. Clone this template
2. Install dependencies:
   ```bash
   pnpm i
   ```
3. Set up Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Firestore Database
   - Enable Google Authentication
   - Copy your Firebase config and base64 encode it
   - Create a `.env` file based on `.env.example` and add your encoded config
4. Start the development server:
   ```bash
   make emulator
   ```

## Available Scripts

- `make emulator` - Start development server
- `make build` - Build for production
- `make lint` - Run ESLint
- `make lintFix` - Fix ESLint issues
- `make preCommit` - Run pre-commit checks manually
- `make test` - Run tests once
- `make test-watch` - Run tests in watch mode
- `make format` - Format all files
- `make checkFormat` - Check files for formatting issues (used in CI)
- `make clean` - Remove build artifacts

## Project Structure

```
src/
  ├── App.tsx              # Root application component
  ├── components/
  │   ├── LivingPage.tsx   # Main living page component
  │   ├── BlockItem.tsx    # Individual block with edit/delete/reorder
  │   ├── AddBlockDialog.tsx  # Dialog for adding new blocks
  │   ├── VersionHistory.tsx  # Version history viewer
  │   └── Login.tsx        # Authentication UI
  ├── context/
  │   └── AuthContext.tsx  # Firebase auth provider
  ├── hooks/
  │   ├── useAuth.ts       # Auth hook
  │   └── useBlocks.ts     # Block CRUD operations
  ├── lib/
  │   └── firebase.ts      # Firebase initialization
  ├── types/
  │   └── block.ts         # Block & version types
  ├── test/                # Test configuration
  ├── theme.ts             # Theme configuration
  └── main.tsx             # Application entry point
```

## How It Works

### Block System

- Each block has an ordered position in the page
- Blocks contain multiple versions (immutable history)
- Only the current version is displayed
- Soft deletes keep data but hide blocks from view

### Versioning

- Every edit creates a new version with:
  - Unique version ID
  - Content snapshot
  - Timestamp
  - Author information
- All versions are preserved in Firestore
- Users can view complete version history

### Firestore Structure

```
blocks/
  {blockId}/
    order: number
    isDeleted: boolean
    currentVersionId: string
    createdAt: timestamp
    createdBy: userId
    versions: [
      {
        id: string
        content: string
        createdAt: timestamp
        createdBy: userId
        createdByEmail: string
      }
    ]
```

## Contributing

Feel free to submit issues and enhancement requests!
