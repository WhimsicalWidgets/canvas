import { CssBaseline, ThemeProvider } from '@mui/material'
import { LivingPage } from './components/LivingPage'
import { theme } from './theme'

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div data-testid='app-root'>
        <LivingPage />
      </div>
    </ThemeProvider>
  )
}
