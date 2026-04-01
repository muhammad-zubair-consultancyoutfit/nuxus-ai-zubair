'use client';

import { Box, Card, CardContent, Typography, Grid, Chip, Avatar } from '@mui/material';
import { useAuth } from '@/hooks';

export default function DashboardPage() {
  const { user } = useAuth();

  const getInitials = () => {
    if (!user) return '?';
    return `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
  };

  return (
    <Box>
      {/* Welcome Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: 'primary.main',
                fontSize: '1.5rem',
              }}
            >
              {getInitials()}
            </Avatar>
            <Box>
              <Typography variant="h4" gutterBottom>
                Welcome back, {user?.firstName}!
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Here&apos;s your Nexus AI dashboard overview.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Account Status
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="h5">Active</Typography>
                <Chip label="Verified" color="success" size="small" />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Email
              </Typography>
              <Typography variant="h6">{user?.email}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Member Since
              </Typography>
              <Typography variant="h6">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Getting Started
          </Typography>
          <Typography color="text.secondary">
            Welcome to Nexus AI! This dashboard demonstrates the authentication flow with:
          </Typography>
          <Box component="ul" sx={{ mt: 2, pl: 2 }}>
            <Typography component="li" color="text.secondary">
              JWT-based authentication with access &amp; refresh tokens
            </Typography>
            <Typography component="li" color="text.secondary">
              Secure httpOnly cookie storage
            </Typography>
            <Typography component="li" color="text.secondary">
              Guest session management
            </Typography>
            <Typography component="li" color="text.secondary">
              Protected routes with auth guards
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}