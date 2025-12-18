import { Close } from '@mui/icons-material'
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  Typography,
} from '@mui/material'
import { BlockVersion } from '../types/block'

interface VersionHistoryProps {
  open: boolean
  onClose: () => void
  versions: BlockVersion[]
  currentVersionId: string
}

export function VersionHistory({
  open,
  onClose,
  versions,
  currentVersionId,
}: VersionHistoryProps) {
  const sortedVersions = [...versions].sort((a, b) => b.createdAt - a.createdAt)

  function formatDate(timestamp: number) {
    return new Date(timestamp).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth='md' fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        Version History
        <IconButton onClick={onClose} size='small'>
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <List>
          {sortedVersions.map((version, index) => (
            <ListItem
              key={version.id}
              sx={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                borderLeft:
                  version.id === currentVersionId
                    ? '3px solid'
                    : '3px solid transparent',
                borderColor: 'primary.main',
                bgcolor:
                  version.id === currentVersionId
                    ? 'action.selected'
                    : 'transparent',
                mb: 2,
                borderRadius: 1,
              }}
            >
              <Box sx={{ display: 'flex', gap: 1, mb: 1, width: '100%' }}>
                <Typography variant='caption' color='text.secondary'>
                  v{sortedVersions.length - index}
                </Typography>
                {version.id === currentVersionId && (
                  <Typography
                    variant='caption'
                    color='primary'
                    sx={{ fontWeight: 'bold' }}
                  >
                    CURRENT
                  </Typography>
                )}
              </Box>

              <Typography
                variant='body2'
                sx={{ whiteSpace: 'pre-wrap', mb: 1 }}
              >
                {version.content}
              </Typography>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Typography variant='caption' color='text.secondary'>
                  {formatDate(version.createdAt)}
                </Typography>
                <Typography variant='caption' color='text.secondary'>
                  by {version.createdByEmail}
                </Typography>
              </Box>
            </ListItem>
          ))}
        </List>
      </DialogContent>
    </Dialog>
  )
}
