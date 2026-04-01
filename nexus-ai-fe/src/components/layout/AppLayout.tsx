'use client';

import { ReactNode, useState } from 'react';
import { Box, useMediaQuery, useTheme, IconButton, Drawer } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { TopNavbar } from './TopNavbar';
import { SidebarLeft } from './SidebarLeft';
import { SidebarRight } from './SidebarRight';
import { AIModel } from '@/types/navigation';

interface AppLayoutProps {
  children: ReactNode;
  showSidebars?: boolean;
}

export function AppLayout({ children, showSidebars = true }: AppLayoutProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [leftDrawerOpen, setLeftDrawerOpen] = useState(false);
  const [rightDrawerOpen, setRightDrawerOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<AIModel | null>(null);

  const handleModelSelect = (model: AIModel) => {
    setSelectedModel(model);
  };

  // Mobile: render without sidebars
  if (isMobile || !showSidebars) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <TopNavbar />
        <Box component="main" sx={{ flex: 1 }}>
          {children}
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Top Navbar */}
      <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1100 }}>
        <TopNavbar />
      </Box>

      {/* Main Content Area */}
      <Box sx={{ display: 'flex', flex: 1, mt: '64px' }}>
        {/* Left Sidebar - Models */}
        <Box
          sx={{
            position: 'fixed',
            left: 0,
            top: '64px',
            bottom: 0,
            zIndex: 1000,
          }}
        >
          <SidebarLeft
            selectedModelId={selectedModel?.id}
            onModelSelect={handleModelSelect}
          />
        </Box>

        {/* Center Content */}
        <Box
          component="main"
          sx={{
            flex: 1,
            ml: '280px',
            mr: '280px',
            minHeight: 'calc(100vh - 64px)',
            display: 'flex',
            flexDirection: 'column',
              minWidth: 0, // Prevent flex overflow
          }}
        >
          {children}
        </Box>

        {/* Right Sidebar - Quick Actions */}
        <Box
          sx={{
            position: 'fixed',
            right: 0,
            top: '64px',
            bottom: 0,
            zIndex: 1000,
          }}
        >
          <SidebarRight />
        </Box>
      </Box>
    </Box>
  );
}

// Mobile drawer versions
export function AppLayoutMobile({ children }: { children: ReactNode }) {
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <TopNavbar />
      <Box component="main" sx={{ flex: 1 }}>
        {children}
      </Box>

      {/* Mobile Drawers */}
      <Drawer
        anchor="left"
        open={leftOpen}
        onClose={() => setLeftOpen(false)}
      >
        <SidebarLeft />
      </Drawer>

      <Drawer
        anchor="right"
        open={rightOpen}
        onClose={() => setRightOpen(false)}
      >
        <SidebarRight />
      </Drawer>
    </Box>
  );
}