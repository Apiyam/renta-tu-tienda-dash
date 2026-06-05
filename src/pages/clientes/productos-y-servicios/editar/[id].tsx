import { useRouter } from 'next/router';
import ApiyamCardLayout from 'components/clientes/ApiyamLayout';
import ProductFormPage from 'components/clientes/ProductFormPage';
import LoadingInformation from 'components/clientes/LoadingInformation';

export default function ProductEditPage() {
    const router = useRouter();
    const id = Number(router.query.id);

    if (!router.isReady) {
        return (
            <ApiyamCardLayout title="Editar producto">
                <LoadingInformation title="Cargando..." description="" />
            </ApiyamCardLayout>
        );
    }

    if (!id || Number.isNaN(id)) {
        return (
            <ApiyamCardLayout title="Editar producto">
                <LoadingInformation title="Producto no válido" description="Vuelve al listado." />
            </ApiyamCardLayout>
        );
    }

    return (
        <ApiyamCardLayout title="Editar producto">
            <ProductFormPage productId={id} />
        </ApiyamCardLayout>
    );
}
