import { Typography } from '@mui/joy';
import ApiyamCardLayout from 'components/clientes/ApiyamLayout';
import MySales from 'components/clientes/MySales';

export default function DashboardPage() {
    return (
        <ApiyamCardLayout title="Mis ventas y pedidos">
            <MySales />
        </ApiyamCardLayout>
    );
}