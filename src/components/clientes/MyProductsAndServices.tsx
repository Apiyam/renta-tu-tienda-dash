import { useMemo, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import AspectRatio from '@mui/joy/AspectRatio';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Divider from '@mui/joy/Divider';
import IconButton from '@mui/joy/IconButton';
import Input from '@mui/joy/Input';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import Card from '@mui/joy/Card';
import { useBusiness } from 'hooks/useBusiness';
import LoadingInformation from './LoadingInformation';
import {
  AddBusinessRounded,
  CheckCircle,
  DeleteRounded,
  EditRounded,
  SearchRounded,
} from '@mui/icons-material';
import { ICategory, IService, ISubcategory } from 'types/interfaces';
import { Chip, Option, Select, Sheet, Snackbar, Table } from '@mui/joy';
import ProductForm from './ProductForm';
import { convertToFormatMoney } from 'utils/Utils';
import ConfirmationDialog from './ConfirmationDialog';
import TablePagination, { DEFAULT_PAGE_SIZE } from './TablePagination';
import { clampPage, paginateSlice } from 'utils/tablePagination';
import { deleteOne, query, queryOne } from 'lib/supabase';
import { useIsMobileProductForm } from 'hooks/useIsMobileProductForm';
import { productEditPath, productNewPath } from 'utils/productFormRoutes';

export default function MyProductsAndServices() {
  const router = useRouter();
  const isMobileForm = useIsMobileProductForm();
  const { business, services: servicesBusiness } = useBusiness();
  const [isLoading, setIsLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [messageSnackbar, setMessageSnackbar] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [productToEdit, setProductToEdit] = useState<IService | null>(null);
  const [openConfirmationDialog, setOpenConfirmationDialog] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<IService | null>(null);

  const [services, setServices] = useState<IService[]>();
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [subcategories, setSubcategories] = useState<ISubcategory[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  useEffect(() => {
    const loadCatalog = async () => {
      if(!business?.id) return;
      const cats = (await query('category', 'business_id', business.id)) || [];
      const subs = (await query('subcategory', 'business_id', business.id)) || [];
      setCategories(cats);
      setSubcategories(subs);
    }
    loadCatalog();
  }, [business?.id]);

  useEffect(() => {
    if(servicesBusiness){
      setServices(servicesBusiness);
      setIsLoading(false);
    }
  }, [servicesBusiness]);

  const filteredServices = useMemo(() => {
    const list = services ?? [];
    const q = search.trim().toLowerCase();
    return list.filter((s) => {
      if (activeSubcategoryId != null && s.subcategory_id !== activeSubcategoryId) {
        return false;
      }
      if (activeCategoryId != null && s.category_id !== activeCategoryId) {
        return false;
      }
      if (!q) return true;
      const cat = categories.find((c) => c.id === s.category_id)?.name?.toLowerCase() || '';
      const sub = subcategories.find((sc) => sc.id === s.subcategory_id)?.name?.toLowerCase() || '';
      return (
        s.title?.toLowerCase().includes(q) ||
        s.type?.toLowerCase().includes(q) ||
        cat.includes(q) ||
        sub.includes(q) ||
        String(s.id).includes(q)
      );
    });
  }, [services, activeCategoryId, activeSubcategoryId, search, categories, subcategories]);

  useEffect(() => {
    setPage((p) => clampPage(p, filteredServices.length, pageSize));
  }, [filteredServices.length, pageSize, search, activeCategoryId, activeSubcategoryId]);

  const paginatedServices = useMemo(
    () => paginateSlice(filteredServices, page, pageSize),
    [filteredServices, page, pageSize],
  );

  const currentSubs = useMemo(() => {
    if(activeCategoryId == null) return [];
    return subcategories.filter((s) => s.category_id === activeCategoryId);
  }, [subcategories, activeCategoryId]);

  const catName = (id?: number | null) =>
    categories.find((c) => c.id === id)?.name || '-';
  const subName = (id?: number | null) =>
    subcategories.find((s) => s.id === id)?.name || '-';

  if(isLoading){
    return <LoadingInformation title="Cargando..." description="Espera un momento mientras se cargan los productos y servicios..." />
  }

  if(!services){
    return <LoadingInformation />
  }


  const confirmDelete = (service: IService) => {
    setServiceToDelete(service);
    setOpenConfirmationDialog(true);
  }

  const deleteService = async (id: number) => {
    await deleteOne('service', id);
    setOpenSnackbar(true);
    setMessageSnackbar('Producto o servicio eliminado correctamente');
    setServices(services.filter((service) => service.id !== id));
    setOpenConfirmationDialog(false);
  };

  const openCreate = () => {
    if (isMobileForm) {
      router.push(productNewPath());
      return;
    }
    setProductToEdit(null);
    setOpenModal(true);
  };

  const openEdit = async (service: IService) => {
    if (isMobileForm) {
      router.push(productEditPath(service.id));
      return;
    }
    setProductToEdit(service);
    setOpenModal(true);
    const row = await queryOne('service', 'id', String(service.id));
    if (row) {
      setProductToEdit({
        ...service,
        ...row,
        category_id:
          row.category_id == null || row.category_id === ''
            ? null
            : Number(row.category_id),
        subcategory_id:
          row.subcategory_id == null || row.subcategory_id === ''
            ? null
            : Number(row.subcategory_id),
      } as IService);
    }
  };

  return (
  <Stack spacing={2}>

    <Card>
      <Box sx={{ mb: 1, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' } }}>
        <Stack>
          <Typography level="title-md">Listado de mis productos y servicios</Typography>
          <Typography level="body-sm">Agrega, edita y elimina productos y servicios. Organízalos por categorías y subcategorías.</Typography>
        </Stack>
        <Button sx={{ mt: { xs: 1, sm: 0 } }} color="success" startDecorator={<AddBusinessRounded />} size="sm" variant="solid" onClick={openCreate}>Agregar producto o servicio</Button>
      </Box>
      <Divider />
      <Stack spacing={2} sx={{ my: 1 }}>

      <Stack spacing={1.5}>
        <Input
          size="sm"
          placeholder="Buscar por nombre, tipo, categoría o ID..."
          startDecorator={<SearchRounded />}
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ alignItems: { sm: 'center' } }}>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
            <Chip
              variant={activeCategoryId == null && activeSubcategoryId == null ? 'solid' : 'soft'}
              color="primary"
              onClick={() => {
                setActiveCategoryId(null);
                setActiveSubcategoryId(null);
                setPage(1);
              }}
              sx={{ cursor: 'pointer' }}
            >
              Todo
            </Chip>
          </Stack>
          <Box sx={{ flex: 1 }} />
          <Stack direction="row" spacing={1} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            <Select
              placeholder="Categoría"
              value={(activeCategoryId ?? null) as any}
              onChange={(_, v) => {
                setActiveCategoryId((v as any) ?? null);
                setActiveSubcategoryId(null);
                setPage(1);
              }}
              sx={{ minWidth: { xs: '100%', sm: 220 } }}
            >
              <Option value={null as any}>Todas</Option>
              {categories.map((c) => (
                <Option key={c.id} value={c.id as any}>
                  {c.name}
                </Option>
              ))}
            </Select>
            <Select
              placeholder="Subcategoría"
              value={(activeSubcategoryId ?? null) as any}
              onChange={(_, v) => {
                setActiveSubcategoryId((v as any) ?? null);
                setPage(1);
              }}
              disabled={activeCategoryId == null}
              sx={{ minWidth: { xs: '100%', sm: 220 } }}
            >
              <Option value={null as any}>Todas</Option>
              {currentSubs.map((s) => (
                <Option key={s.id} value={s.id as any}>
                  {s.name}
                </Option>
              ))}
            </Select>
          </Stack>
        </Stack>
      </Stack>
        
      <Sheet
      sx={{
        overflow: 'auto',
        width: '100%',
        maxWidth: '100%',
        borderRadius: 'md',
        maxHeight: '80vh',
      }}
    >
      {filteredServices.length > 0 ? (
      <Table
        stickyHeader
        variant="outlined"
        stripe="even"
        sx={{
          minWidth: 1100,
        }}
      >
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Subcategoría</th>
              <th>Precio</th>
              <th>Inventario</th>
              <th>¿Esconder precio?</th>
              <th>¿Es destacado?</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {paginatedServices.map((service) => (
              <tr key={service.id}>
                <td>
                  <AspectRatio ratio="1" sx={{ width: 100 }}>
                    <img src={service.image} alt={service.title} />
                  </AspectRatio>
                </td>
                <td>{service.title}</td>
                <td>{catName(service.category_id ?? null)}</td>
                <td>{subName(service.subcategory_id ?? null)}</td>
                <td>{convertToFormatMoney(service.price)}</td>
                <td>
                  {service.is_unlimited_stock !== false
                    ? 'Ilimitado'
                    : (service.stock_quantity ?? 0)}
                </td>
                <td>{service.hidePrice ? 'Si' : 'No'}</td>
                <td>{service.metadata?.featured ? 'Si' : 'No'}</td>
                <td>
                <IconButton sx={{ mr: 1 }} color="success" variant="soft" onClick={() => openEdit(service)}>
                  <EditRounded />
                </IconButton>
                
                <IconButton color="danger" variant="soft" onClick={() => confirmDelete(service)}>
                  <DeleteRounded />
                </IconButton>
              </td>
            </tr>
            ))}
          </tbody>
        </Table>
      
      ) : (
        <Typography level="body-md">
          {services.length === 0
            ? 'No hay productos o servicios. Agrega uno para empezar.'
            : 'No hay resultados con este filtro o búsqueda.'}
        </Typography>
      )}
      </Sheet>
      {filteredServices.length > 0 ? (
        <TablePagination
          page={page}
          pageSize={pageSize}
          totalItems={filteredServices.length}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
          itemLabel="productos"
        />
      ) : null}
        </Stack>
    </Card>
    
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
    {!isMobileForm ? (
      <ProductForm
        product={productToEdit}
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setProductToEdit(null);
        }}
        onSave={(data, isNew) => {
          if (data) {
            setOpenSnackbar(true);
            setMessageSnackbar(
              isNew
                ? 'Producto o servicio agregado correctamente'
                : 'Cambios guardados correctamente',
            );
            if (isNew) {
              setServices([...services, data]);
            } else {
              setServices(services.map((service) => (service.id === data.id ? data : service)));
            }
          }
        }}
      />
    ) : null}
    <ConfirmationDialog
      open={openConfirmationDialog}
      onCancel={() => setOpenConfirmationDialog(false)}
      onConfirm={() => {
        if(serviceToDelete){
          deleteService(serviceToDelete.id);
        }
      }}
      title="¿Estás seguro de querer eliminar este producto o servicio?"
      description="Esta acción no se puede deshacer."
    />
  </Stack>
  );
}