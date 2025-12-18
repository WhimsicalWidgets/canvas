# Living Page - Usage Guide

## Overview

The Living Page is a collaborative document where authenticated users can add, edit, delete, and reorder blocks of content. Every edit is versioned, creating an immutable history.

## Features

### Authentication

- Sign in with Google SSO
- All users must be authenticated to view or edit content
- User information (email, avatar) displayed in header
- Logout functionality available

### Block Management

#### Adding a Block

1. Click the blue floating action button (FAB) in the bottom-right corner
2. Enter your content in the dialog
3. Click "Add Block" or press Cmd+Enter (Mac) / Ctrl+Enter (Windows/Linux)

#### Editing a Block

1. Hover over a block to reveal action buttons
2. Click the Edit icon (pencil)
3. Modify the content in the text field
4. Click Save icon or press Cmd+Enter to save
5. Press Escape to cancel

#### Deleting a Block

1. Hover over a block to reveal action buttons
2. Click the Delete icon (trash can)
3. Confirm deletion in the dialog
4. Block is soft-deleted (hidden but preserved in database)

#### Reordering Blocks

1. Hover over a block to reveal action buttons
2. Click the up arrow to move block up
3. Click the down arrow to move block down
4. Changes are saved immediately

#### Viewing Version History

1. Hover over a block to reveal action buttons
2. Click the History icon (clock)
3. View all versions in chronological order
4. Current version is highlighted
5. Each version shows:
   - Content
   - Timestamp
   - Author email
   - Version number

## Keyboard Shortcuts

- **Cmd+Enter** (Mac) / **Ctrl+Enter** (Windows/Linux): Save edit or add block
- **Escape**: Cancel edit or close dialog

## UI Elements

### Header

- **Living Page** title
- User avatar and email (desktop only)
- Logout button

### Block Card

- Content display
- Action buttons (visible on hover on desktop, always visible on mobile):
  - Edit
  - Move up
  - Move down
  - Version history
  - Delete
- Version info (if edited): "v{number} · Edited by {email}"

### Empty State

- Displays when no blocks exist
- "Add First Block" button to get started

### Floating Action Button (FAB)

- Fixed position in bottom-right corner
- Quick access to add new blocks
- Visible on all screen sizes

## Data Structure

### Block

- Ordered position in the page
- Soft delete flag
- Reference to current version
- Array of all versions

### Version

- Unique ID
- Content snapshot
- Creation timestamp
- Author information (ID and email)

## Best Practices

1. **Be Collaborative**: Remember that everyone can see and edit all content
2. **Write Clear Content**: Make blocks easy to understand
3. **Check Version History**: Before editing, review what others have contributed
4. **Respect Others' Work**: Build on existing content rather than replacing it
5. **Use Soft Delete**: Deleted blocks can be recovered by administrators

## Mobile Experience

- All features available on mobile devices
- Action buttons always visible (no hover required)
- Touch-optimized interface
- Responsive layout

## Technical Details

### Firebase Services Used

- **Authentication**: Google provider
- **Firestore**: Real-time database for blocks

### Security

- All operations require authentication
- Firestore security rules enforce permissions
- User identity tracked with every change

### Performance

- Real-time updates via Firestore listeners
- Optimistic UI updates
- Indexed queries for fast loading

## Troubleshooting

### Can't sign in

- Ensure Firebase Authentication is enabled
- Check that Google provider is configured
- Verify your email is authorized (if using restricted access)

### Blocks not loading

- Check browser console for errors
- Verify Firestore is enabled in Firebase project
- Ensure security rules are properly configured

### Changes not saving

- Check network connectivity
- Verify you're still authenticated
- Check browser console for Firestore errors

## Future Enhancements

Potential features for future development:

- Rich text editing
- Block templates
- Search functionality
- Comments on blocks
- User permissions and roles
- Block types (text, code, image, etc.)
- Export functionality
- Undo/redo
- Real-time collaboration indicators
