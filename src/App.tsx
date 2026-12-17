import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Box, Chip, Container, Typography } from '@mui/material'
import { api, describeError, type Health } from './api'
import { auth, authConfigError } from './supabaseClient'

function App() {
  const [health, setHealth] = useState<Health | null>(null)
  const [healthError, setHealthError] = useState<string | null>(null)
  const [session, setSession] = useState<Session | null>(null)

  useEffect(() => {
    api.health().then(setHealth, (error) => setHealthError(describeError(error)))
  }, [])

  useEffect(() => {
    if (!auth) return
    void auth.getSession().then(({ data }) => setSession(data.session))
    const { data } = auth.onAuthStateChange((_event, next) => setSession(next))
    return () => data.subscription.unsubscribe()
  }, [])

  const apiLabel = health
    ? `API ${health.status} · database ${health.database.replace('_', ' ')}`
    : (healthError ?? 'Checking API…')

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Pharmacy Management System
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Chip label={apiLabel} color={health?.status === 'ok' ? 'success' : 'warning'} variant="outlined" />
        <Chip
          label={authConfigError ? 'Sign-in not configured' : session ? 'Signed in' : 'Signed out'}
          variant="outlined"
        />
      </Box>
    </Container>
  )
}

export default App
