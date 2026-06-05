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
import { BusinessCenter, ChatBubble, CheckCircle, Facebook, Instagram, LinkedIn, OpenInBrowserOutlined, Person2, WhatsApp, YouTube } from '@mui/icons-material';
import { ICompany } from 'types/interfaces';
import { ISocial } from 'types/types';
import Tiktok from 'components/commons/Tiktok';
import HourSelector from './HourSelector';
import { CircularProgress, Snackbar } from '@mui/joy';
import { uploadFile } from 'pages/api/fileServer';
import MetricsBusiness from './MetricsBusiness';
import { DEFAULT_COMPANY } from 'components/commons/constants';
import { isValidSlug, slugify } from 'utils/slug';

const STOREFRONT_BASE =
  process.env.NEXT_PUBLIC_STOREFRONT_URL || 'http://localhost:5173';

export default function MyBusiness() {
  const { business, updateBusiness, socials, updateSocial } = useBusiness();
  const [businessData, setBusinessData] = useState<ICompany>(DEFAULT_COMPANY);
  const [socialData, setSocialData] = useState<ISocial>();
  const [isSaving, setIsSaving] = useState(false);
  const [maxChars, setMaxChars] = useState(500);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [messageSnackbar, setMessageSnackbar] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if(business){
      setBusinessData(business);
      setSocialData(socials);
      setMaxChars(500 - (businessData?.description?.length || 0));
    }
  }, [business, socials]);

  const handleDescriptionChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!businessData) return;
  
    const value = event.target.value;
    const remainingChars = 500 - value.length;
  
    const updatedDescription = value.length > 500 ? value.slice(0, 500) : value;
    setBusinessData({ ...businessData, description: updatedDescription });
  
    setMaxChars(Math.max(0, remainingChars));
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if(businessData){
      setBusinessData({ ...businessData, [event.target.name]: event.target.value });
    }
  };

  const handleSocialChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if(socialData){
      setSocialData({ ...socialData, [event.target.name]: event.target.value });
    }
  };

  const updateBusinessData = async () => {
    setIsSaving(true);
    if(businessData){
      await updateBusiness(businessData);
      setIsSaving(false);
      setOpenSnackbar(true);
      setMessageSnackbar('Datos actualizados correctamente');
    }
  }

  const updateSocialData = async () => {
    setIsSaving(true);
    if(socialData){
      await updateSocial(socialData);
      setIsSaving(false);
      setOpenSnackbar(true);
      setMessageSnackbar('Datos actualizados correctamente');
    }
  }
  if(!business || !businessData){
    return <LoadingInformation />
  }
  
  const uploadLogo = async (file: File) => {
    setIsUploading(true);
    try {
      const data = await uploadFile(file, businessData.id, 'logo');
      const logo = data.url + '?v=' + new Date().getTime();
      const newBusinessData = { ...businessData, logo };
      setBusinessData(newBusinessData);
      await updateBusiness(newBusinessData);
      setOpenSnackbar(true);
      setMessageSnackbar('Logo actualizado correctamente');
    } catch (e) {
      console.error('Error subiendo el logo:', e);
    } finally {
      setIsUploading(false);
    }
  }

  return (
  <Stack spacing={2}>
    <Card>
      <Box sx={{ mb: 1 }}>
        <Typography level="title-md">Datos básicos</Typography>
        <Typography level="body-sm">
          Configura los datos básicos de tu negocio.
        </Typography>
      </Box>
      <Divider />
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        sx={{ my: 1 }}
      >
        {/* Logo + Botón */}
        <Box sx={{ position: 'relative', alignSelf: 'center' }}>
          <AspectRatio
            ratio="1"
            sx={{
              width: 120,
              borderRadius: '100%',
              mx: 'auto',
            }}
          >
            {isUploading ? <CircularProgress /> : (
              <img src={businessData.logo} loading="lazy" alt="Logo" />
            )}
          </AspectRatio>
          <IconButton
            aria-label="Subir tu logo"
            size="sm"
            variant="outlined"
            color="neutral"
            disabled={isUploading}
            sx={{
              position: 'absolute',
              bottom: 10,
              right: 10,
              transform: 'translate(50%, 50%)',
              zIndex: 2,
              borderRadius: '50%',
              boxShadow: 'sm',
              bgcolor: 'background.body',
            }}
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = 'image/*';
              input.onchange = () => {
                const file = input.files?.[0];
                if (file) uploadLogo(file);
              };
              input.click();
            }}
          >
            <EditRoundedIcon />
          </IconButton>
        </Box>

        {/* Formulario */}
        <Stack spacing={2} sx={{ flexGrow: 1 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <FormControl sx={{ flex: 1 }}>
              <FormLabel>Nombre del negocio</FormLabel>
              <Input name="name" startDecorator={<BusinessCenter />} size="sm" value={businessData?.name} onChange={handleChange} />
            </FormControl>
            <FormControl sx={{ flex: 1 }}>
              <FormLabel>Slug de tu tienda</FormLabel>
              <Input
                name="slug"
                size="sm"
                startDecorator={<OpenInBrowserOutlined />}
                placeholder="mi-tienda"
                value={businessData?.slug || ''}
                onChange={(e) => {
                  const raw = e.target.value;
                  setBusinessData({
                    ...businessData,
                    slug: slugify(raw),
                  });
                }}
              />
              <FormHelperText>
                {businessData?.slug && isValidSlug(businessData.slug)
                  ? `${STOREFRONT_BASE}/${businessData.slug}/tiendita/catalogo`
                  : 'Solo minúsculas, números y guiones (ej. mi-tienda)'}
              </FormHelperText>
            </FormControl>
            <FormControl sx={{ flex: 1 }}>
              <FormLabel>Slogan</FormLabel>
              <Input
                name="slogan"
                size="sm"
                startDecorator={<ChatBubble />}
                placeholder="Slogan"
                value={businessData?.slogan}
                onChange={handleChange}
              />
            </FormControl>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <FormControl sx={{ flex: 1 }}>
              <FormLabel>Nombre de contacto</FormLabel>
              <Input name="contact" startDecorator={<Person2 />} size="sm" value={businessData?.contact} onChange={handleChange} />
            </FormControl>
            <FormControl sx={{ flex: 1 }}>
              <FormLabel>Whatsapp</FormLabel>
              <Input name="whatsapp" startDecorator={<WhatsApp />} size="sm" value={businessData?.whatsapp} onChange={handleChange} />
            </FormControl>
            <FormControl sx={{ flex: 1 }}>
              <FormLabel>Correo electrónico</FormLabel>
              <Input
                size="sm"
                type="email"
                name="email"
                startDecorator={<EmailRoundedIcon />}
                placeholder="Correo electrónico"
                value={businessData?.email}
                onChange={handleChange}
              />
            </FormControl>
          </Stack>
        </Stack>
      </Stack>

      <CardOverflow sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        <CardActions sx={{ alignSelf: 'flex-end', pt: 2 }}>
          <Button size="sm" variant="solid" onClick={updateBusinessData} disabled={isSaving}>
            {isSaving ? 'Guardando cambios...' : 'Guardar cambios'}
          </Button>
        </CardActions>
      </CardOverflow>
    </Card>

    {/* Redes sociales y horario */}
    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, flexWrap: 'wrap' }}>
      <Card sx={{ flex: 1 }}>
        <Box sx={{ mb: 1 }}>
          <Typography level="title-md">Redes sociales</Typography>
          <Typography level="body-sm">Agrega tus redes sociales para que los clientes puedan contactarte.</Typography>
        </Box>
        <Divider />
        <Stack spacing={2} sx={{ my: 1 }}>
          <Input size="sm" value={socialData?.ig} onChange={handleSocialChange} placeholder="https://instagram.com/tu_negocio" name="ig" startDecorator={<Instagram />} />
          <Input size="sm" value={socialData?.fb} onChange={handleSocialChange} placeholder="https://facebook.com/tu_negocio" name="fb" startDecorator={<Facebook />} />
          <Input size="sm" value={socialData?.tt} onChange={handleSocialChange} placeholder="https://tiktok.com/tu_negocio" name="tt" startDecorator={<Tiktok color="#aaa" size={20} />} />
          <Input size="sm" value={socialData?.lk} onChange={handleSocialChange} placeholder="https://linkedin.com/tu_negocio" name="lk" startDecorator={<LinkedIn />} />
          <Input size="sm" value={socialData?.yt} onChange={handleSocialChange} placeholder="https://youtube.com/tu_negocio" name="yt" startDecorator={<YouTube />} />
          <Input size="sm" value={socialData?.other} onChange={handleSocialChange} placeholder="https://otro.com/tu_negocio" name="other" startDecorator={<OpenInBrowserOutlined />} />
        </Stack>
        <CardOverflow sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
          <CardActions sx={{ alignSelf: 'flex-end', pt: 2 }}>
            <Button size="sm" variant="solid" onClick={updateSocialData}>Guardar cambios</Button>
          </CardActions>
        </CardOverflow>
      </Card>

      {/* HourSelector debe tener width responsiva */}
      <Box sx={{ flex: 1, minWidth: { xs: '100%', md: '300px' } }}>
        <HourSelector />
      </Box>
    </Box>

    {/* Descripción */}
    <Card>
      <Box sx={{ mb: 1 }}>
        <Typography level="title-md">Descripción</Typography>
        <Typography level="body-sm">Describe tu negocio, tus servicios, tus productos de una manera clara y concisa.</Typography>
      </Box>
      <Divider />
      <Stack spacing={2} sx={{ my: 1 }}>
        <Textarea size="sm" minRows={4} value={businessData?.description} onChange={handleDescriptionChange} />
        <FormHelperText sx={{ mt: 0.75, fontSize: 'xs' }}>
          {maxChars} caracteres restantes
        </FormHelperText>
      </Stack>
      <CardOverflow sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        <CardActions sx={{ alignSelf: 'flex-end', pt: 2 }}>
          <Button size="sm" variant="solid" onClick={updateBusinessData} disabled={isSaving}>
            {isSaving ? 'Guardando cambios...' : 'Guardar cambios'}
          </Button>
        </CardActions>
      </CardOverflow>
    </Card>

    <MetricsBusiness />

    

    {/* Snackbar */}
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
  </Stack>
  );
}