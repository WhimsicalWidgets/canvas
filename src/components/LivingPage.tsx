import { Add } from '@mui/icons-material'
import { Box, Button, Container, Fab, Typography } from '@mui/material'
import { useState } from 'react'
import { useBlocks } from '../hooks/useBlocks'
import { AddBlockDialog } from './AddBlockDialog'
import { BlockItem } from './BlockItem'
import { Header } from './Header'

export function LivingPage() {
  const { blocks, loading, addBlock, editBlock, deleteBlock, reorderBlocks } =
    useBlocks()
  const [addDialogOpen, setAddDialogOpen] = useState(false)

  async function handleAddBlock(content: string) {
    await addBlock({ content })
    setAddDialogOpen(false)
  }

  function handleMoveUp(index: number) {
    if (index === 0) return
    const reordered = [...blocks]
    const temp = reordered[index]
    reordered[index] = reordered[index - 1]
    reordered[index - 1] = temp
    reorderBlocks(reordered)
  }

  function handleMoveDown(index: number) {
    if (index === blocks.length - 1) return
    const reordered = [...blocks]
    const temp = reordered[index]
    reordered[index] = reordered[index + 1]
    reordered[index + 1] = temp
    reorderBlocks(reordered)
  }

  if (loading) {
    return (
      <>
        <Header />
        <Container maxWidth='md' sx={{ py: 4 }}>
          <Typography>Loading...</Typography>
        </Container>
      </>
    )
  }

  return (
    <>
      <Header />
      <Container
        maxWidth='md'
        sx={{ py: 4, position: 'relative', minHeight: '100vh' }}
      >
        <Box sx={{ mb: 4 }}>
          <Typography variant='body2' color='text.secondary'>
            A collaborative space where everyone can contribute
          </Typography>
        </Box>

        {blocks.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant='body1' color='text.secondary' sx={{ mb: 2 }}>
              No blocks yet. Start by adding one.
            </Typography>
            <Button variant='contained' onClick={() => setAddDialogOpen(true)}>
              Add First Block
            </Button>
          </Box>
        ) : (
          <Box sx={{ mb: 10 }}>
            {blocks.map((block, index) => (
              <BlockItem
                key={block.id}
                block={block}
                onEdit={editBlock}
                onDelete={deleteBlock}
                onMoveUp={() => handleMoveUp(index)}
                onMoveDown={() => handleMoveDown(index)}
                canMoveUp={index > 0}
                canMoveDown={index < blocks.length - 1}
              />
            ))}
          </Box>
        )}

        <Fab
          color='primary'
          aria-label='add block'
          onClick={() => setAddDialogOpen(true)}
          sx={{
            position: 'fixed',
            bottom: { xs: 16, sm: 32 },
            right: { xs: 16, sm: 32 },
          }}
        >
          <Add />
        </Fab>

        <AddBlockDialog
          open={addDialogOpen}
          onClose={() => setAddDialogOpen(false)}
          onAdd={handleAddBlock}
        />
      </Container>
    </>
  )
}
