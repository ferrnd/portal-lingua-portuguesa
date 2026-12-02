import { Suspense } from 'react';
import { connection } from 'next/server';
import { UserButton } from '@clerk/nextjs';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import Painel from '@/components/admin/Painel';
import styles from './page.module.css';
import Esqueleto from '@/components/Esqueleto';

async function AreaDoPainel() {
    await connection();
    return (
        <AntdRegistry>
            <Painel />
        </AntdRegistry>
    );
}

export default function AdminPage() {
    return (
        <main className={`container ${styles.pagina}`}>
            <div className={styles.topo}>
                <h1>Painel</h1>
                <div className={styles.usuario}>
                    <span>Conectado como administrador</span>
                    <Suspense>
                        <UserButton />
                    </Suspense>
                </div>
            </div>

            <Suspense fallback={<Esqueleto formato="bloco" />}>
                <AreaDoPainel />
            </Suspense>
        </main>
    );
}
