import { useState } from 'react';
import ApiyamCardLayout from 'components/clientes/ApiyamLayout';
import FormBuilder from 'components/clientes/FormBuilder';
import MyForms from 'components/clientes/MyForms';

export default function PersonalizationPage() {
    return (
        <ApiyamCardLayout title="Personalización de cuestionarios">
            <MyForms />
        </ApiyamCardLayout>
    );
}