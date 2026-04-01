'use client';

import { Box, Container } from '@mui/material';
import { AppLayout } from '@/components/layout';
import { WelcomeCard, ActionGrid } from '@/components/home';
import { ChatInput } from '@/components/chat';
import { useGuestSession } from '@/hooks';
import { useAuth } from '@/hooks';

export default function HomePage() {
  const { isInitialized, isGuest, addAction } = useGuestSession();
  const { isAuthenticated, user } = useAuth();

  const handleSendMessage = (message: string) => {
    console.log('Message sent:', message);
    // TODO: Implement chat functionality
  };

  const handleActionClick = (cardId: string) => {
    addAction?.(cardId);
    console.log('Action clicked:', cardId);
    // TODO: Navigate to action route
  };

  if (!isInitialized) {
    return null; // Or a loading spinner
  }

  return (
    <AppLayout>
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          py: 4,
          px: { xs: 2, sm: 3 },
        }}
      >
        {/* Main Content */}
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <WelcomeCard
            isGuest={isGuest ?? true}
            userName={isAuthenticated ? user?.firstName : undefined}
          />
          <ActionGrid onActionClick={handleActionClick} />
        </Box>

        {/* Chat Input - Fixed at Bottom */}
        <Box sx={{ mt: 'auto', width: '100%', maxWidth: 800, mx: 'auto' }}>
          <ChatInput onSendMessage={handleSendMessage} />
        </Box>
      </Box>
    </AppLayout>
  );
}