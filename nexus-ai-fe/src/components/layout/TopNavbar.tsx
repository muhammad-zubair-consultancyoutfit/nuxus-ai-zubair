'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Tabs,
  Tab,
} from '@mui/material';
import { useAuth } from '@/hooks';

const NAV_ITEMS = [
  { label: 'Chat Hub', href: '/', isActive: true },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Agents', href: '/agents' },
  { label: 'Discover New', href: '/discover' },
];

export function TopNavbar() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: '#ffffff',
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 120 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              <Box
                component="span"
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: '6px',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 700,
                  mr: 0.5,
                }}
              >
                N
              </Box>
              NexusAI
            </Typography>
          </Link>
        </Box>

        {/* Center Navigation */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{
              '& .MuiTabs-indicator': {
                display: 'none',
              },
              minHeight: 40,
            }}
          >
            {NAV_ITEMS.map((item, index) => (
              <Tab
                key={item.label}
                label={item.label}
                component={Link}
                href={item.href}
                sx={{
                  minHeight: 40,
                  px: 2,
                  textTransform: 'none',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                  color: 'text.secondary',
                  borderRadius: 2,
                  '&.Mui-selected': {
                    color: 'primary.main',
                    bgcolor: 'primary.main',
                    '&:hover': {
                      bgcolor: 'primary.dark',
                    },
                  },
                  '&:hover': {
                    color: 'text.primary',
                    bgcolor: 'action.hover',
                  },
                }}
              />
            ))}
          </Tabs>
        </Box>

        {/* Right Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 200, justifyContent: 'flex-end' }}>
          {!isAuthenticated ? (
            <>
              <Button
                component={Link}
                href="/login"
                sx={{
                  textTransform: 'none',
                  fontWeight: 500,
                  color: 'text.primary',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                Sign In
              </Button>
              <Button
                component={Link}
                href="/signup"
                variant="contained"
                endIcon={
                  <Box component="span" sx={{ ml: 0.5 }}>→</Box>
                }
                sx={{
                  textTransform: 'none',
                  fontWeight: 600,
                  px: 2.5,
                  py: 1,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  boxShadow: '0 4px 14px rgba(99, 102, 241, 0.25)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                    boxShadow: '0 6px 20px rgba(99, 102, 241, 0.35)',
                  },
                }}
              >
                Try free
              </Button>
            </>
          ) : (
            <Button
              component={Link}
              href="/dashboard"
              variant="contained"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
              }}
            >
              Dashboard
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}