'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './BarraRolagem.module.css';

export default function BarraRolagem() {
    const [barra, setBarra] = useState({ altura: 0, topo: 0 });
    const arrastando = useRef(null);

    function atualizar() {
        const tela = window.innerHeight;
        const pagina = document.documentElement.scrollHeight;
        if (pagina <= tela) {
            setBarra({ altura: 0, topo: 0 });
            return;
        }
        const altura = Math.max(40, (tela / pagina) * tela);
        const topo = (window.scrollY / (pagina - tela)) * (tela - altura);
        setBarra({ altura, topo });
    }

    useEffect(() => {
        setTimeout(atualizar, 0);
        const observador = new ResizeObserver(atualizar);
        observador.observe(document.body);
        window.addEventListener('scroll', atualizar, { passive: true });
        window.addEventListener('resize', atualizar);

        function mover(evento) {
            if (!arrastando.current) return;
            const { inicioY, inicioScroll } = arrastando.current;
            const tela = window.innerHeight;
            const pagina = document.documentElement.scrollHeight;
            const altura = Math.max(40, (tela / pagina) * tela);
            const proporcao = (pagina - tela) / (tela - altura);
            window.scrollTo(0, inicioScroll + (evento.clientY - inicioY) * proporcao);
        }

        function soltar() {
            arrastando.current = null;
            document.body.style.userSelect = '';
        }

        window.addEventListener('pointermove', mover);
        window.addEventListener('pointerup', soltar);

        return () => {
            observador.disconnect();
            window.removeEventListener('scroll', atualizar);
            window.removeEventListener('resize', atualizar);
            window.removeEventListener('pointermove', mover);
            window.removeEventListener('pointerup', soltar);
        };
    }, []);

    function segurar(evento) {
        arrastando.current = { inicioY: evento.clientY, inicioScroll: window.scrollY };
        document.body.style.userSelect = 'none';
    }

    if (!barra.altura) return null;

    return (
        <div className={styles.trilho} aria-hidden="true">
            <div
                className={styles.posicao}
                style={{ height: barra.altura, transform: `translateY(${barra.topo}px)` }}
            >
                <div className={styles.barra} onPointerDown={segurar} />
            </div>
        </div>
    );
}
