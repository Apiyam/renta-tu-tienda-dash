import { useState, useEffect } from 'react';
import AspectRatio from '@mui/joy/AspectRatio';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Divider from '@mui/joy/Divider';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import FormHelperText from '@mui/joy/FormHelperText';
import Input from '@mui/joy/Input';
import IconButton from '@mui/joy/IconButton';
import Textarea from '@mui/joy/Textarea';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import Card from '@mui/joy/Card';
import CardActions from '@mui/joy/CardActions';
import CardOverflow from '@mui/joy/CardOverflow';

import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { useBusiness } from 'hooks/useBusiness';
import LoadingInformation from './LoadingInformation';
import { AddBusinessRounded, AddCard, BusinessCenter, ChatBubble, CheckCircle, DeleteRounded, EditRounded, Facebook, Instagram, LinkedIn, OpenInBrowserOutlined, Person2, WhatsApp, YouTube } from '@mui/icons-material';
import { ICompany, IService } from 'types/interfaces';
import { ILocation, ISocial } from 'types/types';
import Tiktok from 'components/commons/Tiktok';
import HourSelector from './HourSelector';
import { CircularProgress, Sheet, Snackbar, Table } from '@mui/joy';  
import ProductForm from './ProductForm';
import { convertToFormatMoney } from 'utils/Utils';
import ConfirmationDialog from './ConfirmationDialog';
import { deleteOne } from 'lib/supabase';
import LocationForm from './LocationForm';

export default function MyLeadContacts() {
  type LeadContact = {
    id: number;
    name: string;
    street: string;
    phone: string;
    email: string;
    website: string;
  };
  const [openModal, setOpenModal] = useState(false);
  const [contacts, setContacts] = useState<LeadContact[]>([]);
  return (
  <Stack spacing={2}>

    <Card>
      <Box sx={{ mb: 1, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}>
        <Stack>
          <Typography level="title-md">Listado de mis contactos</Typography>
          <Typography level="body-sm">Aquí aparecerán los contactos interesados que han contactado con tu negocio.</Typography>
        </Stack>
      </Box>
      <Divider />
      <Stack spacing={2} sx={{ my: 1 }}>
        
      <Sheet
      sx={{
        overflow: 'auto',
        width: '100%',
        maxWidth: '100%',
        borderRadius: 'md',
        maxHeight: '80vh',
      }}
    >
      {contacts.length > 0 ? (
      <Table
        stickyHeader
        variant="outlined"
        stripe="even"
        sx={{
          minWidth: 800,
        }}
      >
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Dirección</th>
              <th>Teléfono</th>
              <th>Email</th>
              <th>Página web</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {contacts?.map((contact) => (
              <tr key={contact.id}>
                <td>{contact.name}</td>
                <td>{contact.street}</td>
                <td>{contact.phone}</td>
                <td>{contact.email}</td>
                <td>{contact.website}</td>
                <td>
               {
                /*
                 <IconButton sx={{ mr: 1 }} color="success" variant="soft" onClick={() => {setContactToEdit(contact); setOpenModal(true)}}>
                  <EditRounded />
                </IconButton>
                
                <IconButton color="danger" variant="soft" onClick={() => confirmDelete(location)}>
                  <DeleteRounded />
                </IconButton>
                */
               }
              </td>
            </tr>
            ))}
          </tbody>
        </Table>
      
      ) : (
        <Typography level="body-md">Aún no hay contactos en tu negocio.</Typography>
      )}
      </Sheet>
        </Stack>
    </Card>
    
    {/* Snackbar 
    <Snackbar
      open={openSnackbar}
      onClose={() => setOpenSnackbar(false)}
      autoHideDuration={2000}
      color="success"
      size="sm"
      variant="solid"
      startDecorator={<CheckCircle />}
    >
      {messageSnackbar}
    </Snackbar>
    <LocationForm 
      location={locationToEdit} 
      open={openModal} 
      onClose={() => setOpenModal(false)} 
      onSave={(data, isNew) => {
        if(data){
          setOpenSnackbar(true);
          setMessageSnackbar('Ubicación agregada correctamente');
          if(isNew){
            setLocationsBusiness([...locationsBusiness, data]);
          }else{
            setLocationsBusiness(locationsBusiness.map((location) => location.id === data.id ? data : location));
          }
        }
      }}
    />
    <ConfirmationDialog
      open={openConfirmationDialog}
      onCancel={() => setOpenConfirmationDialog(false)}
      onConfirm={() => {
        if(locationToDelete){
          deleteLocation(locationToDelete.id);
        }
      }}
      title="¿Estás seguro de querer eliminar esta ubicación?"
      description="Esta acción no se puede deshacer."
    />*/}
  </Stack>
  );
}