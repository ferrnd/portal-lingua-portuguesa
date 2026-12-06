'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Drawer } from 'antd';
import { Lock, Menu } from 'lucide-react';
import Antd from './Antd';
import styles from './Cabecalho.module.css';

const PAGINAS = [
    ['/', 'Início'],
    ['/noticias', 'Notícias'],
    ['/carreiras', 'Carreiras'],
    ['/dicas', 'Dicas'],
    ['/estagio', 'Estágio'],
    ['/simulado', 'Simulado'],
    ['/videos', 'Vídeos'],
    ['/sobre', 'Sobre nós'],
];

export default function Cabecalho() {
    const [aberto, setAberto] = useState(false);
    const caminho = usePathname();

    const links = PAGINAS.map(([href, nome]) => {
        const ativo = href === '/' ? caminho === '/' : caminho.startsWith(href);
        return (
            <a key={href} href={href} className={ativo ? styles.ativo : styles.link}>
                {nome}
            </a>
        );
    });

    return (
        <header className={styles.cabecalho}>
            <div className={`container ${styles.conteudo}`}>
                <a href="/" className={styles.logo}>
                    <img src="/logo.png" alt="" className={styles.icone} />
                    Vocábulo
                </a>

                <nav className={styles.nav}>
                    {links}
                </nav>

                <a href="/admin" className={styles.painel}>
                    <Lock size={16} /> Painel
                </a>

                <button className={styles.botaoMenu} onClick={() => setAberto(true)} aria-label="Abrir menu">
                    <Menu size={22} />
                </button>

                {/* só monta a gaveta depois do clique: o Drawer do antd lê Date.now() e quebrava o prerender */}
                {aberto ? (
                    <Antd>
                        <Drawer title="Vocábulo" placement="right" size={300} open onClose={() => setAberto(false)}>
                            <nav className={styles.gaveta}>
                                {links}
                                <a href="/admin" className={styles.painelCelular}>
                                    <Lock size={16} /> Painel
                                </a>
                            </nav>
                        </Drawer>
                    </Antd>
                ) : null}
            </div>
        </header>
    );
}
