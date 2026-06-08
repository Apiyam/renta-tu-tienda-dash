import * as React from 'react';
import GlobalStyles from '@mui/joy/GlobalStyles';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Card from '@mui/joy/Card';
import Chip from '@mui/joy/Chip';
import Divider from '@mui/joy/Divider';
import IconButton from '@mui/joy/IconButton';
import LinearProgress from '@mui/joy/LinearProgress';
import List from '@mui/joy/List';
import ListItem from '@mui/joy/ListItem';
import ListItemButton, { listItemButtonClasses } from '@mui/joy/ListItemButton';
import ListItemContent from '@mui/joy/ListItemContent';
import Typography from '@mui/joy/Typography';
import Sheet from '@mui/joy/Sheet';
import Stack from '@mui/joy/Stack';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import QuestionAnswerRoundedIcon from '@mui/icons-material/QuestionAnswerRounded';
import SupportRoundedIcon from '@mui/icons-material/SupportRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import { closeSidebar } from './utils';
import { BusinessCenterOutlined, CategoryOutlined, CheckCircleRounded, HelpCenterSharp, Inventory2Outlined, LinkRounded, ShoppingCartOutlined } from '@mui/icons-material';
import { UserButton, useUser } from '@clerk/nextjs';
import { useState } from 'react';
import { useBusiness } from 'hooks/useBusiness';
import HelpCenterModal from './HelpCenterModal';

const baseUrl = "";

function Toggler({
  defaultExpanded = false,
  renderToggle,
  children,
}: {
  defaultExpanded?: boolean;
  children: React.ReactNode;
  renderToggle: (params: {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  }) => React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultExpanded);
  return (
    <React.Fragment>
      {renderToggle({ open, setOpen })}
      <Box
        sx={[
          {
            display: 'grid',
            transition: '0.2s ease',
            '& > *': {
              overflow: 'hidden',
            },
          },
          open ? { gridTemplateRows: '1fr' } : { gridTemplateRows: '0fr' },
        ]}
      >
        {children}
      </Box>
    </React.Fragment>
  );
}

export default function Sidebar() {
  const { user } = useUser();
  const { business } = useBusiness();
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <Sheet
      className="Sidebar"
      sx={{
        position: { xs: 'fixed', md: 'sticky' },
        transform: {
          xs: 'translateX(calc(100% * (var(--SideNavigation-slideIn, 0) - 1)))',
          md: 'none',
        },
        transition: 'transform 0.4s, width 0.4s',
        zIndex: 10000,
        height: '100dvh',
        width: 'var(--Sidebar-width)',
        top: 0,
        p: 2,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        borderRight: '1px solid',
        borderColor: 'divider',
      }}
    >
      <GlobalStyles
        styles={(theme) => ({
          ':root': {
            '--Sidebar-width': '220px',
            [theme.breakpoints.up('lg')]: {
              '--Sidebar-width': '240px',
            },
          },
        })}
      />
      <Box
        className="Sidebar-overlay"
        sx={{
          position: 'fixed',
          zIndex: 9998,
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          opacity: 'var(--SideNavigation-slideIn)',
          backgroundColor: 'var(--joy-palette-background-backdrop)',
          transition: 'opacity 0.4s',
          transform: {
            xs: 'translateX(calc(100% * (var(--SideNavigation-slideIn, 0) - 1) + var(--SideNavigation-slideIn, 0) * var(--Sidebar-width, 0px)))',
            lg: 'translateX(-100%)',
          },
        }}
        onClick={() => closeSidebar()}
      />
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <IconButton variant="soft" color="primary" size="sm">
          <img src="/logo.png" alt="Apiyam" width="30" height="30" />
        </IconButton>
        <Typography level="title-lg">Apiyam - Renta tu tienda</Typography>
      </Box>
      
      <HelpCenterModal open={helpOpen} onClose={() => setHelpOpen(false)} />
      <Box
        sx={{
          minHeight: 0,
          overflow: 'hidden auto',
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          [`& .${listItemButtonClasses.root}`]: {
            gap: 1.5,
          },
        }}
      >
        <List
          size="sm"
          sx={{
            gap: 1,
            '--List-nestedInsetStart': '30px',
            '--ListItem-radius': (theme) => theme.vars.radius.sm,
          }}
        >
          <ListItem>
            <ListItemButton component="a" href={baseUrl + "/ventas"}>
              <ShoppingCartOutlined />
              <Typography level="title-sm">Ventas</Typography>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton
              component="a"
              href={
                business?.slug
                  ? `${process.env.NEXT_PUBLIC_STOREFRONT_URL || 'http://localhost:5173'}/${business.slug}/tiendita/catalogo`
                  : business?.apiyam_url
              }
              target="_blank"
            >
              <LinkRounded />
              <ListItemContent>
                <Typography level="title-sm">
                  {business?.slug ? 'Ver mi tiendita' : 'URL de mi negocio'}
                </Typography>
              </ListItemContent>
            </ListItemButton>
          </ListItem>
          <ListItem nested>
            <Toggler
              renderToggle={({ open, setOpen }) => (
                <ListItemButton onClick={() => setOpen(!open)}>
                  <BusinessCenterOutlined />
                  <ListItemContent>
                    <Typography level="title-sm">Mi negocio</Typography>
                  </ListItemContent>
                  <KeyboardArrowDownIcon
                    sx={[
                      open ? { transform: 'rotate(180deg)' } : { transform: 'none' },
                    ]}
                  />
                </ListItemButton>
              )}
            >
              <List sx={{ gap: 0.5 }}>
                <ListItem sx={{ mt: 0.5 }}>
                  <ListItemButton component="a" href={baseUrl + "/mi-negocio"}>Datos de mi negocio</ListItemButton>
                </ListItem>
                
                <ListItem>
                  <ListItemButton component="a" href={baseUrl + "/pago-y-envio"}>Pago y envío</ListItemButton>
                </ListItem>

                <ListItem>
                  <ListItemButton component="a" href={baseUrl + "/ajustes-de-tienda"}>Ajustes de tienda</ListItemButton>
                </ListItem>
                
                <ListItem>
                  <ListItemButton component="a" href={baseUrl + "/ubicaciones"}>Ubicaciones</ListItemButton>
                </ListItem>
                <ListItem>
                  <ListItemButton component="a" href={baseUrl + "/galeria-de-imagenes"}>Galería de imágenes</ListItemButton>
                </ListItem>
              </List>
            </Toggler>
          </ListItem>
          <ListItem>
            <ListItemButton component="a" href={baseUrl + "/categorias"}>
              <CategoryOutlined />
              <Typography level="title-sm">Categorías</Typography>
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton component="a" href={baseUrl + "/productos-y-servicios"}>
              <Inventory2Outlined />
              <Typography level="title-sm">Productos y servicios</Typography>
            </ListItemButton>
          </ListItem>
          
          
          
          {
            /*
            
            <ListItem nested>
            <Toggler
              renderToggle={({ open, setOpen }) => (
                <ListItemButton onClick={() => setOpen(!open)}>
                  <AssignmentRoundedIcon />
                  <ListItemContent>
                    <Typography level="title-sm">Cuestionarios</Typography>
                  </ListItemContent>
                  <KeyboardArrowDownIcon
                    sx={[
                      open ? { transform: 'rotate(180deg)' } : { transform: 'none' },
                    ]}
                  />
                </ListItemButton>
              )}
            >
              <List sx={{ gap: 0.5 }}>
                <ListItem sx={{ mt: 0.5 }}>
                  <ListItemButton component="a" href={baseUrl + "/cuestionario-calidad-servicio"}>Calidad de servicio</ListItemButton>
                </ListItem>
                <ListItem>
                  <ListItemButton>Calidad de producto</ListItemButton>
                </ListItem>
                <ListItem>
                  <ListItemButton>Satisfacción del cliente</ListItemButton>
                </ListItem>
              </List>
            </Toggler>
          </ListItem>
          <ListItem>
            <ListItemButton
              role="menuitem"
              component="a"
              href={baseUrl + "/contacto"}
            >
              <QuestionAnswerRoundedIcon />
              <ListItemContent>
                <Typography level="title-sm">Contacto</Typography>
              </ListItemContent>
              <Chip size="sm" color="primary" variant="solid">
                4
              </Chip>
            </ListItemButton>
          </ListItem>

          <ListItem nested>
            <Toggler
              renderToggle={({ open, setOpen }) => (
                <ListItemButton onClick={() => setOpen(!open)}>
                  <SettingsRoundedIcon />
                  <ListItemContent>
                    <Typography level="title-sm">Configuraciones</Typography>
                  </ListItemContent>
                  <KeyboardArrowDownIcon
                    sx={[
                      open ? { transform: 'rotate(180deg)' } : { transform: 'none' },
                    ]}
                  />
                </ListItemButton>
              )}
            >
              <List sx={{ gap: 0.5 }}>
                <ListItem sx={{ mt: 0.5 }}>
                  <ListItemButton component="a" href={baseUrl + "/pixel-de-seguimiento"}>Pixel de seguimiento</ListItemButton>
                </ListItem>
                <ListItem>
                  <ListItemButton component="a" href={baseUrl + "/google-analytics"}>Google Analytics</ListItemButton>
                </ListItem>
                <ListItem>
                  <ListItemButton component="a" href={baseUrl + "/personalizacion-de-colores"}>Personalización de colores</ListItemButton>
                </ListItem>
                <ListItem sx={{ mt: 0.5 }}>
                  <ListItemButton component="a" href={baseUrl + "/personalizacion-de-cuestionarios"}>Personalización de cuestionarios</ListItemButton>
                </ListItem>
              </List>
            </Toggler>
          </ListItem>
            */
          }
          
          <ListItem>
            <ListItemButton component="a" href={baseUrl + "/personalizacion-de-tienda"}>
              <SettingsRoundedIcon />
              <Typography level="title-sm">Personaliza tu tienda</Typography>
            </ListItemButton>
          </ListItem>
        </List>
        <Card
          invertedColors
          variant="soft"
          color="success"
          size="sm"
          sx={{ boxShadow: 'none' }}
        >
          <Button
        size="sm"
        variant="soft"
        color="neutral"
        fullWidth
        startDecorator={<HelpCenterSharp />}
        onClick={() => setHelpOpen(true)}
      >
        Ayuda
      </Button>
          <Stack
            direction="row"
            sx={{ justifyContent: 'space-between', alignItems: 'center' }}
          >
            
            <Typography level="title-sm">Plan PRO activado</Typography>
            <IconButton size="sm">
              <CheckCircleRounded />
            </IconButton>
          </Stack>
          <Typography level="body-xs">
            Tienes el plan PRO activado, puedes ver y actualizar tu plan en cualquier momento.
          </Typography>
          <LinearProgress variant="outlined" value={100} determinate sx={{ my: 1 }} />
          <Button size="sm" variant="solid" component="a" href={baseUrl + "/planes"}>
            Ver y actualizar plan
          </Button>
        </Card>
      </Box>
      <Divider />
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <UserButton />
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography level="title-sm">{user?.fullName}</Typography>
          <Typography level="body-xs">{user?.emailAddresses[0].emailAddress}</Typography>
        </Box>
      </Box>
    </Sheet>
  );
}