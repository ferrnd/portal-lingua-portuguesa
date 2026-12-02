import { Suspense } from 'react';
import { connection } from 'next/server';
import { ArrowRight, ClipboardCheck, Lightbulb } from 'lucide-react';
import NoticiaModel from '@/models/NoticiaModel.js';
import styles from '@/app/noticias/page.module.css';
import Esqueleto from '@/components/Esqueleto';

function dataLonga(data) {
    return data.toLocaleDateString('pt-BR', { timeZone: 'UTC', dateStyle: 'long' });
}

async function ListaNoticias() {
    await connection();
    const noticias = await NoticiaModel.buscarTodos();

    if (noticias.length === 0) {
        return <p className="introducao">Nenhuma notícia publicada ainda. Volte em breve!</p>;
    }

    const [manchete, segunda, terceira, quarta] = noticias;
    const restantes = quarta ? noticias.slice(4) : noticias.slice(1);
    const aoLado = restantes.slice(0, 3);
    const embaixo = restantes.slice(3);

    return (
        <>
            <a href={`/noticias/${manchete.id}`} className={styles.manchete}>
                <div className={styles.mancheteFoto}>
                    <img src={manchete.urlImagem} alt={manchete.titulo} />
                </div>
                <div className="cartaoClaro">
                    <span className="etiqueta">Manchete · {dataLonga(manchete.dataPublicacao)}</span>
                    <h2>{manchete.titulo}</h2>
                    <p>{manchete.resumo}</p>
                    <span className={styles.lerMais}>
                        Ler notícia <ArrowRight size={16} />
                    </span>
                </div>
            </a>

            {quarta ? (
                <section className="secao">
                    <div className="secaoTopo">
                        <h2>Em destaque</h2>
                    </div>
                    <div className="grade3">
                        <a
                            href={`/noticias/${segunda.id}`}
                            className={`cartaoFoto ${styles.destaque}`}
                            style={{ backgroundImage: `linear-gradient(rgba(11, 18, 32, 0.1), rgba(11, 18, 32, 0.9)), url(${segunda.urlImagem})` }}
                        >
                            <span className={styles.data}>{dataLonga(segunda.dataPublicacao)}</span>
                            <h3>{segunda.titulo}</h3>
                        </a>

                        <a href={`/noticias/${terceira.id}`} className={`cartaoClaro ${styles.destaque}`}>
                            <img src={terceira.urlImagem} alt={terceira.titulo} />
                            <span className={styles.data}>{dataLonga(terceira.dataPublicacao)}</span>
                            <h3>{terceira.titulo}</h3>
                            <span className={styles.lerMais}>
                                Ler notícia <ArrowRight size={16} />
                            </span>
                        </a>

                        <a href={`/noticias/${quarta.id}`} className={`cartaoAzul ${styles.destaque}`}>
                            <img src={quarta.urlImagem} alt={quarta.titulo} />
                            <span className={styles.data}>{dataLonga(quarta.dataPublicacao)}</span>
                            <h3>{quarta.titulo}</h3>
                            <span className={styles.lerMais}>
                                Ler notícia <ArrowRight size={16} />
                            </span>
                        </a>
                    </div>
                </section>
            ) : null}

            {restantes.length > 0 ? (
                <section className="secao portal">
                    <div>
                        <h2 className="subtitulo">Todas as notícias</h2>
                        <div className="lista">
                            {aoLado.map((noticia) => (
                                <a key={noticia.id} href={`/noticias/${noticia.id}`} className={styles.itemNoticia}>
                                    <img src={noticia.urlImagem} alt={noticia.titulo} />
                                    <div>
                                        <span className={styles.data}>{dataLonga(noticia.dataPublicacao)}</span>
                                        <h3>{noticia.titulo}</h3>
                                        <p>{noticia.resumo}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    <aside className="lateral lateralCheia">
                        <div className="cartaoAzul">
                            <span className="etiqueta">
                                <ClipboardCheck size={16} /> Simulado
                            </span>
                            <h3>Leu as notícias? Agora teste o que sabe</h3>
                            <p>Questões de vestibular, uma por vez, com a explicação de cada resposta.</p>
                            <a href="/simulado" className="botaoClaro">
                                Começar agora <ArrowRight size={16} />
                            </a>
                        </div>

                        <div className="cartaoClaro">
                            <span className="etiqueta">
                                <Lightbulb size={16} /> Dica rápida
                            </span>
                            <h3>Há ou a?</h3>
                            <p>
                                Se der para trocar por &quot;faz&quot;, use <strong>há</strong>: &quot;a notícia saiu há
                                dois dias&quot;.
                            </p>
                            <a href="/dicas" className={styles.lerMais}>
                                Ver todas as dicas <ArrowRight size={16} />
                            </a>
                        </div>
                    </aside>
                </section>
            ) : null}

            {embaixo.length > 0 ? (
                <section className={`lista ${styles.listaLarga}`}>
                    {embaixo.map((noticia) => (
                        <a key={noticia.id} href={`/noticias/${noticia.id}`} className={styles.itemNoticia}>
                            <img src={noticia.urlImagem} alt={noticia.titulo} />
                            <div>
                                <span className={styles.data}>{dataLonga(noticia.dataPublicacao)}</span>
                                <h3>{noticia.titulo}</h3>
                                <p>{noticia.resumo}</p>
                            </div>
                        </a>
                    ))}
                </section>
            ) : null}
        </>
    );
}

export default function Noticias() {
    return (
        <Suspense fallback={<Esqueleto />}>
            <ListaNoticias />
        </Suspense>
    );
}
