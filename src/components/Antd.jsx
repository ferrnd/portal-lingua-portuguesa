'use client';

import { ConfigProvider } from 'antd';

const tema = {
    token: {
        colorPrimary: '#2563eb',
        fontFamily: 'var(--font-manrope), system-ui, sans-serif',
        borderRadius: 4,
    },
};

export default function Antd({ children }) {
    return (
        <ConfigProvider theme={tema}>{children}</ConfigProvider>
    );
}
