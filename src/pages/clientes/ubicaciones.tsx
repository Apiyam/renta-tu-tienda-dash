import ApiyamCardLayout from './components/ApiyamLayout';
import MyLocations from './components/MyLocations';
import MyProductsAndServices from './components/MyProductsAndServices';

export default function LocationsPage() {
    return (
        <ApiyamCardLayout title="Ubicaciones">
            <MyLocations />
        </ApiyamCardLayout>
    );
}