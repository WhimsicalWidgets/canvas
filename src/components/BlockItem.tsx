import {
  ArrowDownward,
  ArrowUpward,
  Delete,
  Edit,
  History,
  Save,
} from '@mui/icons-material'
import {
  Box,
  Card,
  IconButton,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import { KeyboardEvent, useState } from 'react'
import { Block } from '../types/block'
import { DeleteConfirmDialog } from './DeleteConfirmDialog'
import { VersionHistory } from './VersionHistory'

interface BlockItemProps {
  block: Block
  onEdit: (blockId: string, content: string) => Promise<void>
  onDelete: (blockId: string) => Promise<void>
  onMoveUp: () => void
  onMoveDown: () => void
  canMoveUp: boolean
  canMoveDown: boolean
}

export function BlockItem({
  block,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}: BlockItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState('')
  const [showHistory, setShowHistory] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const currentVersion = block.versions.find(
    (v) => v.id === block.currentVersionId,
  )

  function handleStartEdit() {
    setEditContent(currentVersion?.content || '')
    setIsEditing(true)
  }

  async function handleSaveEdit() {
    if (editContent.trim() && editContent !== currentVersion?.content) {
      await onEdit(block.id, editContent.trim())
    }
    setIsEditing(false)
  }

  function handleCancelEdit() {
    setIsEditing(false)
    setEditContent('')
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      handleCancelEdit()
    }
    if (e.key === 'Enter' && e.metaKey) {
      handleSaveEdit()
    }
  }

  return (
    <>
      <Card
        sx={{
          mb: 2,
          p: 2,
          position: 'relative',
          '&:hover .block-actions': {
            opacity: 1,
          },
        }}
      >
        {isEditing ? (
          <Box>
            <TextField
              fullWidth
              multiline
              minRows={3}
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              placeholder='Enter block content...'
              sx={{ mb: 1 }}
            />
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
              <IconButton
                size='small'
                onClick={handleCancelEdit}
                color='default'
              >
                <Typography variant='caption'>Cancel</Typography>
              </IconButton>
              <IconButton
                size='small'
                onClick={handleSaveEdit}
                color='primary'
                disabled={!editContent.trim()}
              >
                <Save fontSize='small' />
              </IconButton>
            </Box>
          </Box>
        ) : (
          <>
            <Typography
              variant='body1'
              sx={{
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                pr: 6,
              }}
            >
              {currentVersion?.content}
            </Typography>

            <Box
              className='block-actions'
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                display: 'flex',
                gap: 0.5,
                opacity: { xs: 1, sm: 0 },
                transition: 'opacity 0.2s',
              }}
            >
              <Tooltip title='Edit'>
                <IconButton size='small' onClick={handleStartEdit}>
                  <Edit fontSize='small' />
                </IconButton>
              </Tooltip>

              <Tooltip title='Move up'>
                <span>
                  <IconButton
                    size='small'
                    onClick={onMoveUp}
                    disabled={!canMoveUp}
                  >
                    <ArrowUpward fontSize='small' />
                  </IconButton>
                </span>
              </Tooltip>

              <Tooltip title='Move down'>
                <span>
                  <IconButton
                    size='small'
                    onClick={onMoveDown}
                    disabled={!canMoveDown}
                  >
                    <ArrowDownward fontSize='small' />
                  </IconButton>
                </span>
              </Tooltip>

              <Tooltip title='Version history'>
                <IconButton size='small' onClick={() => setShowHistory(true)}>
                  <History fontSize='small' />
                </IconButton>
              </Tooltip>

              <Tooltip title='Delete'>
                <IconButton
                  size='small'
                  onClick={() => setShowDeleteConfirm(true)}
                  color='error'
                >
                  <Delete fontSize='small' />
                </IconButton>
              </Tooltip>
            </Box>

            {block.versions.length > 1 && (
              <Typography
                variant='caption'
                color='text.secondary'
                sx={{ display: 'block', mt: 1 }}
              >
                v{block.versions.length} · Edited by{' '}
                {currentVersion?.createdByEmail}
              </Typography>
            )}
          </>
        )}
      </Card>

      <VersionHistory
        open={showHistory}
        onClose={() => setShowHistory(false)}
        versions={block.versions}
        currentVersionId={block.currentVersionId}
      />

      <DeleteConfirmDialog
        open={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => {
          onDelete(block.id)
          setShowDeleteConfirm(false)
        }}
      />
    </>
  )
}
