import * as React from 'react';
import { Box, IconButton } from '@mui/joy';
import Typography from '@mui/joy/Typography';
import Avatar from '@mui/joy/Avatar';
import ColorSchemeToggle from './ColorSchemeToggle';
import SagaLogo from './SagaLogo';

export default function NavBar() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        top: 0,
        px: 1.5,
        py: 1,
        zIndex: 10000,
        backgroundColor: 'background.body',
        borderBottom: '1px solid',
        borderColor: 'divider',
        position: 'sticky',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <IconButton size="sm" variant="soft">
          <SagaLogo />
        </IconButton>
        <Typography component="h1" sx={{ fontWeight: 'xl' }}>
          SAGA: Reserva tu aventura
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
        <Box
          sx={{ gap: 1, alignItems: 'center', display: { xs: 'none', sm: 'flex' } }}
        >
          <Avatar
            variant="outlined"
            size="sm"
            src="https://previews.123rf.com/images/jemastock/jemastock1706/jemastock170619912/81143751-avatar-masculino-del-viajero-o-del-turista-con-dise%C3%B1o-del-ejemplo-del-vector-de-la-imagen-del-icono.jpg"
          />
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography level="title-sm">Fernando Gabriel</Typography>
            <Typography level="body-xs">fernandogabriel@gmail.com</Typography>
          </Box>
        </Box>
        <ColorSchemeToggle sx={{ alignSelf: 'center' }} />
      </Box>
    </Box>
  );
}
