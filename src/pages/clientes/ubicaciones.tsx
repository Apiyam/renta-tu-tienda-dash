import ApiyamCardLayout from 'components/clientes/ApiyamLayout';
import MyLocations from 'components/clientes/MyLocations';
import MyProductsAndServices from 'components/clientes/MyProductsAndServices';

export default function LocationsPage() {
    return (
        <ApiyamCardLayout title="Ubicaciones">
            <MyLocations />
        </ApiyamCardLayout>
    );
}