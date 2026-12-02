import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, ClipboardCheck, ExternalLink } from 'lucide-react';
import NoticiaModel from '@/models/NoticiaModel.js';
import styles from './page.module.css';
import Esqueleto from '@/components/Esqueleto';

export const metadata = {
    title: 'Notícia',
};

function dataLonga(data) {
    return data.toLocaleDateString('pt-BR', { timeZone: 'UTC', dateStyle: 'long' });
}

async function Detalhe({ params }) {
    const { id } = await params;

    if (isNaN(id)) {
        notFound();
    }

    const noticia = await NoticiaModel.buscarPorId(parseInt(id));

    if (!noticia) {
        notFound();
    }

    const todas = await NoticiaModel.buscarTodos();
    const outras = todas.filter((item) => item.id !== noticia.id).slice(0, 3);

    const paragrafos = noticia.conteudo.split('\n').filter((paragrafo) => paragrafo.trim() !== '');
    const minutos = Math.max(1, Math.round(noticia.conteudo.split(/\s+/).length / 200));

    return (
        <>
            <header className={styles.cabecalho}>
                <a href="/noticias" className={styles.voltar}>
                    <ArrowLeft size={16} /> Notícias
                </a>
                <h1>{noticia.titulo}</h1>
                <p className={styles.resumo}>{noticia.resumo}</p>
                <p className={styles.meta}>
                    <span>{dataLonga(noticia.dataPublicacao)}</span>
                    <span className={styles.ponto}>·</span>
                    <span className={styles.tempo}>
                        <Clock size={15} /> {minutos} min de leitura
                    </span>
                </p>
            </header>

            <img src={noticia.urlImagem} alt={noticia.titulo} className={styles.imagem} />

            <section className={`portal ${styles.corpo}`}>
                <div className={styles.conteudo}>
                    {paragrafos.map((paragrafo, i) =>
                        paragrafo.startsWith('Fonte:') || paragrafo.startsWith('Foto:') ? (
                            <p key={i} className={styles.credito}>{paragrafo}</p>
                        ) : (
                            <p key={i}>{paragrafo}</p>
                        ),
                    )}
                </div>

                <aside className="lateral">
                    {noticia.urlFonte ? (
                        <div className="cartaoClaro">
                            <span className="etiqueta">De onde veio esta notícia</span>
                            <h3>Leia a reportagem completa no site original</h3>
                            <a href={noticia.urlFonte} target="_blank" rel="noopener noreferrer" className={styles.lerMais}>
                                Ler a reportagem original <ExternalLink size={16} />
                            </a>
                        </div>
                    ) : null}

                    <div className="cartaoAzul">
                        <span className="etiqueta">
                            <ClipboardCheck size={16} /> Simulado
                        </span>
                        <h3>Teste o que você sabe</h3>
                        <p>Questões de vestibular, uma por vez, com a explicação de cada resposta.</p>
                        <a href="/simulado" className="botaoClaro">
                            Começar agora <ArrowRight size={16} />
                        </a>
                    </div>
                </aside>
            </section>

            {outras.length > 0 ? (
                <section className="secao">
                    <div className="secaoTopo">
                        <h2>Leia também</h2>
                        <a href="/noticias" className="botaoContorno">
                            Ver todas <ArrowRight size={16} />
                        </a>
                    </div>
                    <div className="grade3">
                        {outras.map((item) => (
                            <a key={item.id} href={`/noticias/${item.id}`} className={`cartaoClaro ${styles.destaque}`}>
                                <img src={item.urlImagem} alt={item.titulo} />
                                <span className={styles.data}>{dataLonga(item.dataPublicacao)}</span>
                                <h3>{item.titulo}</h3>
                                <span className={styles.lerMais}>
                                    Ler notícia <ArrowRight size={16} />
                                </span>
                            </a>
                        ))}
                    </div>
                </section>
            ) : null}
        </>
    );
}

export default function PaginaNoticia({ params }) {
    return (
        <main className="container">
            <Suspense fallback={<Esqueleto formato="bloco" />}>
                <Detalhe params={params} />
            </Suspense>
        </main>
    );
}
