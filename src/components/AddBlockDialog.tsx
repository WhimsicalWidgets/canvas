import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material'
import { KeyboardEvent, useState } from 'react'

interface AddBlockDialogProps {
  open: boolean
  onClose: () => void
  onAdd: (content: string) => Promise<void>
}

export function AddBlockDialog({ open, onClose, onAdd }: AddBlockDialogProps) {
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleAdd() {
    if (!content.trim()) return

    setIsSubmitting(true)
    try {
      await onAdd(content.trim())
      setContent('')
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleClose() {
    setContent('')
    onClose()
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      handleClose()
    }
    if (e.key === 'Enter' && e.metaKey) {
      handleAdd()
    }
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth='sm' fullWidth>
      <DialogTitle>Add Block</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth
          multiline
          minRows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Enter block content...'
          autoFocus
          sx={{ mt: 1 }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={handleAdd}
          variant='contained'
          disabled={!content.trim() || isSubmitting}
        >
          Add Block
        </Button>
      </DialogActions>
    </Dialog>
  )
}
