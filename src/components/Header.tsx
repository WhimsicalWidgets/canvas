import { Logout } from '@mui/icons-material'
import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import { signOut } from 'firebase/auth'
import { useAuth } from '../hooks/useAuth'
import { auth } from '../lib/firebase'

export function Header() {
  const { user } = useAuth()

  async function handleLogout() {
    await signOut(auth)
  }

  return (
    <AppBar position='sticky' color='default' elevation={1}>
      <Toolbar>
        <Typography variant='h6' component='div' sx={{ flexGrow: 1 }}>
          Living Page
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              gap: 1,
            }}
          >
            <Avatar
              src={user.photoURL || undefined}
              alt={user.displayName || user.email || 'User'}
              sx={{ width: 32, height: 32 }}
            />
            <Typography variant='body2'>{user.email}</Typography>
          </Box>

          <Tooltip title='Logout'>
            <IconButton onClick={handleLogout} size='small'>
              <Logout />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
