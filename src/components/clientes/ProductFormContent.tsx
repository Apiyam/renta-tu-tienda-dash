import { useEffect, useState, type ReactNode, type MutableRefObject } from 'react';
import {
    Button,
    Card,
    Checkbox,
    CircularProgress,
    FormControl,
    FormLabel,
    IconButton,
    Input,
    Option,
    Select,
    Stack,
    Tooltip,
    Typography,
    Box,
} from '@mui/joy';
import { AutoAwesome, LightbulbCircleOutlined } from '@mui/icons-material';
import { ICategory, IService, ISubcategory } from 'types/interfaces';
import { uploadFile } from 'lib/uploadFile';
import { useBusiness } from 'hooks/useBusiness';
import { insertAndReturn, query, updateOne } from 'lib/supabase';
import LoadingInformation from './LoadingInformation';
import { applyProductImages, getProductImages } from 'utils/productImages';
import { applyProductFeatured, isProductFeatured } from 'utils/productMetadata';
import { stripHtmlToText } from 'utils/descriptionHtml';
import SimpleRichTextEditor from './SimpleRichTextEditor';
import ProductImageThumbnails from './ProductImageThumbnails';

export const defaultProduct: IService = {
    id: 0,
    title: '',
    business_id: 0,
    type: 'producto',
    description: '',
    image: '',
    price: 0,
    hidePrice: false,
    category_id: null,
    subcategory_id: null,
    is_active: true,
    stock_quantity: null,
    is_unlimited_stock: false,
};

const toNullableId = (value: unknown): number | null => {
    if (value == null || value === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
};

const normalizeProductIds = (product: IService): IService => ({
    ...defaultProduct,
    ...product,
    category_id: toNullableId(product.category_id),
    subcategory_id: toNullableId(product.subcategory_id),
});

export interface ProductFormContentProps {
    product: IService | null;
    active: boolean;
    variant?: 'modal' | 'page';
    onSave: (data: IService, isNew: boolean) => void;
    /** Expone guardar para barra fija en página móvil */
    saveRef?: MutableRefObject<(() => void) | null>;
    onSavingChange?: (saving: boolean) => void;
    onValidChange?: (valid: boolean) => void;
}

function Section({
    title,
    children,
    page,
}: {
    title?: string;
    children: ReactNode;
    page: boolean;
}) {
    if (!page) return <>{children}</>;
    return (
        <Card variant="outlined" sx={{ p: 2 }}>
            {title ? (
                <Typography level="title-sm" sx={{ mb: 1.5 }}>
                    {title}
                </Typography>
            ) : null}
            <Stack spacing={2}>{children}</Stack>
        </Card>
    );
}

export default function ProductFormContent({
    product,
    active,
    variant = 'modal',
    onSave,
    saveRef,
    onSavingChange,
    onValidChange,
}: ProductFormContentProps) {
    const isPage = variant === 'page';
    const [productData, setProductData] = useState<IService>(defaultProduct);
    const [isUploading, setIsUploading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoadingCatalog, setIsLoadingCatalog] = useState(false);
    const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);
    const { business } = useBusiness();
    const [categories, setCategories] = useState<ICategory[]>([]);
    const [subcategories, setSubcategories] = useState<ISubcategory[]>([]);
    const [productImages, setProductImages] = useState<string[]>([]);
    const [isFeatured, setIsFeatured] = useState(false);

    const uploadImages = async (files: FileList | null) => {
        if (!files?.length) return;
        setIsUploading(true);
        try {
            const uploaded: string[] = [];
            for (const file of Array.from(files)) {
                const data = await uploadFile(file, business?.id || 0, 'product');
                uploaded.push(data.url + '?v=' + new Date().getTime());
            }
            setProductImages((prev) => [...prev, ...uploaded]);
        } catch (e) {
            console.error('Error subiendo imagenes:', e);
        } finally {
            setIsUploading(false);
        }
    };

    const removeImage = (index: number) => {
        setProductImages((prev) => prev.filter((_, i) => i !== index));
    };

    const reorderImages = (fromIndex: number, toIndex: number) => {
        setProductImages((prev) => {
            const next = [...prev];
            const [moved] = next.splice(fromIndex, 1);
            next.splice(toIndex, 0, moved);
            return next;
        });
    };

    useEffect(() => {
        if (product) {
            const merged = normalizeProductIds(product);
            setProductData(merged);
            setProductImages(getProductImages(merged));
            setIsFeatured(isProductFeatured(merged.metadata));
        } else {
            setProductData(defaultProduct);
            setProductImages([]);
            setIsFeatured(false);
        }
    }, [product]);

    useEffect(() => {
        const loadCatalog = async () => {
            if (!business?.id || !active) return;
            setIsLoadingCatalog(true);
            const cats = (await query('category', 'business_id', business.id)) || [];
            const subs = (await query('subcategory', 'business_id', business.id)) || [];
            setCategories(
                cats.map((c: ICategory) => ({ ...c, id: toNullableId(c.id) as number })),
            );
            setSubcategories(
                subs.map((s: ISubcategory) => ({
                    ...s,
                    id: toNullableId(s.id) as number,
                    category_id: toNullableId(s.category_id) as number,
                })),
            );
            setIsLoadingCatalog(false);
        };
        loadCatalog();
    }, [business?.id, active]);

    useEffect(() => {
        if (!active) {
            setProductData(defaultProduct);
            setProductImages([]);
            setIsFeatured(false);
        }
    }, [active]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setProductData((prev) => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || 0 : value,
        }));
    };

    const handleSave = async () => {
        if (!productData.title.trim()) return;
        setIsSaving(true);
        onSavingChange?.(true);
        const payload = applyProductFeatured(
            applyProductImages({ ...productData, business_id: business?.id || 0 }, productImages),
            isFeatured,
        );
        try {
            if (payload.id === 0) {
                const { id: _id, ...prodWithoutId } = payload;
                const data = await insertAndReturn('service', prodWithoutId);
                if (data) onSave(data, true);
            } else {
                const data = await updateOne('service', payload.id, payload);
                if (data) onSave(data, false);
            }
        } finally {
            setIsSaving(false);
            onSavingChange?.(false);
        }
    };

    useEffect(() => {
        if (saveRef) saveRef.current = () => {
            void handleSave();
        };
    });

    const canSave = productData.title.trim().length > 0;
    useEffect(() => {
        onValidChange?.(canSave);
    }, [canSave, onValidChange]);

    const canGenerateDescription = productData.title.trim().length > 5;
    const categoryName = categories.find((c) => c.id === productData.category_id)?.name ?? '';
    const subcategoryName =
        subcategories.find((s) => s.id === productData.subcategory_id)?.name ?? '';

    const generateDescription = async () => {
        if (!canGenerateDescription) return;
        setIsGeneratingDescription(true);
        try {
            const response = await fetch('/api/ai/generate-description', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: productData.title.trim(),
                    category: categoryName || undefined,
                    subcategory: subcategoryName || undefined,
                    type: productData.type,
                }),
            });
            const payload = await response.json();
            if (!response.ok) {
                throw new Error(payload?.error || 'No se pudo generar la descripción');
            }
            setProductData((prev) => ({
                ...prev,
                description: payload.description ?? '',
            }));
        } catch (e) {
            console.error('Error generando descripción:', e);
        } finally {
            setIsGeneratingDescription(false);
        }
    };

    const generateImage = async () => {
        const url = 'http://localhost:5678/webhook/generateAI';
        const data = {
            query:
                'Genera una imagen realista sin texto para un ' +
                productData.type +
                ' este es un ' +
                productData.title +
                ' con la siguiente descripción: ' +
                stripHtmlToText(productData.description),
        };
        setIsUploading(true);
        try {
            const response = await fetch(url, {
                method: 'POST',
                body: JSON.stringify(data),
                headers: { 'Content-Type': 'application/json' },
            });
            const binary = await response.json();
            const urlImage = 'data:image/jpeg;base64,' + binary.data;
            setProductImages((prev) => [...prev, urlImage]);
        } finally {
            setIsUploading(false);
        }
    };

    const renderIaImage = () => {
        if (
            productData.title !== '' &&
            stripHtmlToText(productData.description) !== '' &&
            !isUploading &&
            productImages.length === 0
        ) {
            return (
                <Button
                    size="sm"
                    variant="soft"
                    color="success"
                    onClick={() => generateImage()}
                    startDecorator={<LightbulbCircleOutlined />}
                    sx={{ width: isPage ? '100%' : undefined }}
                >
                    ¿No tienes imagen? Generar con IA
                </Button>
            );
        }
        return null;
    };

    if (isSaving || isLoadingCatalog) {
        return (
            <LoadingInformation
                title={isSaving ? 'Guardando...' : 'Cargando...'}
                description="Espera un momento..."
            />
        );
    }

    return (
        <Stack spacing={isPage ? 2.5 : 2}>
            <Section title="Tipo y categoría" page={isPage}>
                <FormControl>
                    <FormLabel>Tipo</FormLabel>
                    <Select
                        name="type"
                        value={productData.type}
                        onChange={(_, value) =>
                            setProductData((prev) => ({
                                ...prev,
                                type: value || 'producto',
                            }))
                        }
                    >
                        <Option value="producto">Producto</Option>
                        <Option value="servicio">Servicio</Option>
                    </Select>
                </FormControl>

                <Stack
                    spacing={2}
                    sx={{ flexDirection: isPage ? 'column' : { xs: 'column', sm: 'row' } }}
                >
                    <FormControl sx={{ flex: 1 }}>
                        <FormLabel>Categoría</FormLabel>
                        {isLoadingCatalog ? (
                            <CircularProgress size="sm" />
                        ) : (
                            <Select
                                value={productData.category_id}
                                onChange={(_, value) => {
                                    const categoryId = toNullableId(value);
                                    setProductData((prev) => {
                                        if (categoryId === prev.category_id) return prev;
                                        return {
                                            ...prev,
                                            category_id: categoryId,
                                            subcategory_id: null,
                                        };
                                    });
                                }}
                                placeholder={
                                    categories.length
                                        ? 'Selecciona'
                                        : 'Crea una categoría primero'
                                }
                            >
                                <Option value={null}>Sin categoría</Option>
                                {categories.map((c) => (
                                    <Option key={c.id} value={c.id}>
                                        {c.name}
                                    </Option>
                                ))}
                            </Select>
                        )}
                    </FormControl>

                    <FormControl sx={{ flex: 1 }}>
                        <FormLabel>Subcategoría</FormLabel>
                        {isLoadingCatalog ? (
                            <CircularProgress size="sm" />
                        ) : (
                            <Select
                                key={`subcategory-${productData.category_id ?? 'none'}`}
                                value={productData.subcategory_id}
                                onChange={(_, value) => {
                                    const subcategoryId = toNullableId(value);
                                    setProductData((prev) => {
                                        if (subcategoryId === prev.subcategory_id) return prev;
                                        return {
                                            ...prev,
                                            subcategory_id: subcategoryId,
                                        };
                                    });
                                }}
                                placeholder="Selecciona"
                                disabled={!productData.category_id}
                            >
                                <Option value={null}>Sin subcategoría</Option>
                                {subcategories
                                    .filter((s) => s.category_id === productData.category_id)
                                    .map((s) => (
                                        <Option key={s.id} value={s.id}>
                                            {s.name}
                                        </Option>
                                    ))}
                            </Select>
                        )}
                    </FormControl>
                </Stack>
            </Section>

            <Section title="Nombre y precio" page={isPage}>
                <FormControl>
                    <FormLabel>Nombre</FormLabel>
                    <Input name="title" value={productData.title} onChange={handleChange} />
                </FormControl>

                <FormControl>
                    <FormLabel>Precio</FormLabel>
                    <Input
                        type="text"
                        name="price"
                        value={productData.price}
                        onChange={handleChange}
                        startDecorator="$"
                        placeholder="0.00"
                    />
                </FormControl>


                <Checkbox
                    checked={productData.hidePrice}
                    onChange={(e) =>
                        setProductData((prev) => ({
                            ...prev,
                            hidePrice: e.target.checked,
                        }))
                    }
                    label="No quiero mostrar el precio"
                />

                <Checkbox
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    label="Destacado en el catálogo"
                />
                <FormControl>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <FormLabel sx={{ mb: 0 }}>Descripción</FormLabel>
                        <Tooltip
                            title={
                                canGenerateDescription
                                    ? 'Generar con IA'
                                    : 'Nombre de más de 5 caracteres'
                            }
                        >
                            <span>
                                <IconButton
                                    size="sm"
                                    variant="soft"
                                    color="primary"
                                    disabled={!canGenerateDescription || isGeneratingDescription}
                                    onClick={generateDescription}
                                >
                                    {isGeneratingDescription ? (
                                        <CircularProgress size="sm" />
                                    ) : (
                                        <AutoAwesome sx={{ fontSize: 18 }} />
                                    )}
                                </IconButton>
                            </span>
                        </Tooltip>
                    </Stack>
                    <SimpleRichTextEditor
                        value={productData.description}
                        onChange={(html) =>
                            setProductData((prev) => ({ ...prev, description: html }))
                        }
                        placeholder="Describe tu producto o servicio..."
                    />
                </FormControl>
                <FormControl>
                    <FormLabel>Imágenes del {productData.type}</FormLabel>
                    <ProductImageThumbnails
                        images={productImages}
                        onReorder={reorderImages}
                        onRemove={removeImage}
                    />
                    {!isUploading && (
                        <Input
                            type="file"
                            slotProps={{ input: { multiple: true, accept: 'image/*' } }}
                            onChange={(e) => {
                                uploadImages(e.target.files);
                                e.target.value = '';
                            }}
                        />
                    )}
                    {renderIaImage()}
                    {isUploading && <CircularProgress size="sm" />}
                    <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                        Sube varias imágenes. Arrastra para ordenar; la primera es la portada.
                    </Typography>
                </FormControl>
            </Section>

            {productData.type === 'producto' && (
                <Section title="Inventario" page={isPage}>
                    <Checkbox
                        checked={productData.is_unlimited_stock || false}
                        onChange={(e) =>
                            setProductData((prev) => ({
                                ...prev,
                                is_unlimited_stock: e.target.checked,
                                stock_quantity: e.target.checked
                                    ? null
                                    : (prev.stock_quantity ?? 0),
                            }))
                        }
                        label="Inventario ilimitado"
                    />
                    <FormControl>
                        <FormLabel>Cantidad disponible</FormLabel>
                        <Input
                            type="number"
                            name="stock_quantity"
                            value={
                                productData.is_unlimited_stock
                                    ? ''
                                    : (productData.stock_quantity ?? '')
                            }
                            onChange={(e) =>
                                setProductData((prev) => ({
                                    ...prev,
                                    stock_quantity: parseInt(e.target.value, 10) || 0,
                                }))
                            }
                            placeholder="Cantidad"
                            disabled={productData.is_unlimited_stock}
                            slotProps={{ input: { min: 0 } }}
                        />
                    </FormControl>
                    
                </Section>
            )}

        </Stack>
    );
}
