import { Typography } from '@mui/joy';
import ApiyamCardLayout from './components/ApiyamLayout';
import MySales from './components/MySales';

export default function DashboardPage() {
    return (
        <ApiyamCardLayout title="Mis ventas y pedidos">
            <MySales />
        </ApiyamCardLayout>
    );
}