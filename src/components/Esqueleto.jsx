'use client';

import { useSyncExternalStore } from 'react';
import { Skeleton } from 'antd';
import styles from './Esqueleto.module.css';

const nada = () => () => {};

export default function Esqueleto({ formato = 'cartoes' }) {
    // o Skeleton do antd lê Date.now(), o que quebra o prerender do Next; no servidor sai só a caixa vazia
    const noNavegador = useSyncExternalStore(nada, () => true, () => false);
    if (!noNavegador) return <div className={formato === 'bloco' ? styles.bloco : styles.cartoes} aria-label="Carregando" role="status" />;

    if (formato === 'bloco') {
        return (
            <div className={styles.bloco} aria-label="Carregando" role="status">
                <Skeleton active paragraph={{ rows: 2 }} />
                <Skeleton.Node active className={styles.imagemGrande} />
            </div>
        );
    }

    return (
        <div className={styles.cartoes} aria-label="Carregando" role="status">
            {[1, 2, 3].map((n) => (
                <div key={n}>
                    <Skeleton.Node active className={styles.imagem} />
                    <Skeleton active title={false} paragraph={{ rows: 2 }} />
                </div>
            ))}
        </div>
    );
}
