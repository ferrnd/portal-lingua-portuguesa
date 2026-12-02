import { Suspense } from 'react';
import { connection } from 'next/server';
import { ArrowRight, ClipboardCheck, Lightbulb, PlayCircle, Plus } from 'lucide-react';
import CartaoVirgula from '@/components/CartaoVirgula';
import NoticiaModel from '@/models/NoticiaModel.js';
import QuestaoModel from '@/models/QuestaoModel.js';
import VideoModel from '@/models/VideoModel.js';
import styles from './page.module.css';
import Esqueleto from '@/components/Esqueleto';

function dataCurta(data) {
    return data.toLocaleDateString('pt-BR', { timeZone: 'UTC', day: 'numeric', month: 'long' });
}

async function NoticiasDaHome() {
    await connection();
    const noticias = await NoticiaModel.buscarTodos();
    const questoes = await QuestaoModel.buscarTodos();
    const videos = await VideoModel.buscarTodos();
    const video = videos[0];
    const [primeira, segunda, terceira] = noticias;
    const maisNoticias = noticias.slice(3, 8);

    return (
        <>
            <section className={`container ${styles.secao}`}>
                <div className={styles.secaoTopo}>
                    <h2>Últimas notícias</h2>
                    <a href="/noticias">
                        Ver todas <ArrowRight size={16} />
                    </a>
                </div>

                <div className={styles.destaques}>
                    <a
                        href={`/noticias/${primeira.id}`}
                        className={styles.destaqueFoto}
                        style={{ backgroundImage: `linear-gradient(rgba(11, 18, 32, 0.1), rgba(11, 18, 32, 0.9)), url(${primeira.urlImagem})` }}
                    >
                        <span className={styles.data}>{dataCurta(primeira.dataPublicacao)}</span>
                        <h3>{primeira.titulo}</h3>
                    </a>

                    <a href={`/noticias/${segunda.id}`} className={styles.destaqueClaro}>
                        <img src={segunda.urlImagem} alt={segunda.titulo} className={styles.destaqueImagem} />
                        <span className={styles.data}>{dataCurta(segunda.dataPublicacao)}</span>
                        <h3>{segunda.titulo}</h3>
                        <p>{segunda.resumo}</p>
                        <span className={styles.lerMais}>
                            Ler notícia <ArrowRight size={16} />
                        </span>
                    </a>

                    <a href={`/noticias/${terceira.id}`} className={styles.destaqueEscuro}>
                        <img src={terceira.urlImagem} alt={terceira.titulo} className={styles.destaqueImagem} />
                        <span className={styles.data}>{dataCurta(terceira.dataPublicacao)}</span>
                        <h3>{terceira.titulo}</h3>
                        <p>{terceira.resumo}</p>
                        <span className={styles.lerMais}>
                            Ler notícia <ArrowRight size={16} />
                        </span>
                    </a>
                </div>
            </section>

            <section className={`container ${styles.secao} ${styles.portal}`}>
                <div>
                    <h2 className={styles.subtitulo}>Mais notícias</h2>
                    <div className={styles.lista}>
                        {maisNoticias.map((noticia) => (
                            <a key={noticia.id} href={`/noticias/${noticia.id}`} className={styles.itemLista}>
                                <img src={noticia.urlImagem} alt={noticia.titulo} />
                                <div>
                                    <span className={styles.data}>{dataCurta(noticia.dataPublicacao)}</span>
                                    <h3>{noticia.titulo}</h3>
                                    <p>{noticia.resumo}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <aside className={styles.lateral}>
                    <div className={styles.cartaoSimulado}>
                        <span className={styles.iconeRedondo}>
                            <ClipboardCheck size={22} />
                        </span>
                        <h3>Simulado de vestibular</h3>
                        <p>
                            {questoes.length} questões, uma por vez. No final, você vê a nota e a explicação de cada resposta.
                        </p>
                        <a href="/simulado" className={styles.botaoClaro}>
                            Começar agora <ArrowRight size={16} />
                        </a>
                    </div>

                    <div className={styles.cartaoDica}>
                        <p className={styles.dicaTopo}>
                            <Lightbulb size={16} /> Palavra do dia
                        </p>
                        <h3>Açúcar</h3>
                        <p>
                            Veio do árabe <strong>as-sukkar</strong>. Muitas palavras começadas em &quot;a&quot;, como algodão,
                            azeite e almofada, também chegaram ao português pelo árabe.
                        </p>
                        <a href="/videos">Ver a videoaula sobre o árabe</a>
                    </div>

                    <div className={styles.cartaoVideo}>
                        <div className={styles.videoCapa}>
                            <iframe
                                src={`https://www.youtube.com/embed/${video.youtubeId}`}
                                title={video.titulo}
                                loading="lazy"
                                allowFullScreen
                            />
                        </div>
                        <p className={styles.dicaTopo}>
                            <PlayCircle size={16} /> Videoaula
                        </p>
                        <h3>{video.titulo}</h3>
                        <a href="/videos" className={styles.lerMais}>
                            Ver as {videos.length} videoaulas <ArrowRight size={16} />
                        </a>
                    </div>
                </aside>
            </section>
        </>
    );
}

export default function Home() {
    return (
        <main>
            <section className={`container ${styles.topo}`}>
                <h1>Tudo sobre Língua Portuguesa em um só lugar</h1>
                <p>
                    Notícias, videoaulas, dicas de estudo e um simulado com correção para o Ensino Médio e o vestibular.
                </p>
                <a href="/simulado" className={styles.botaoPrincipal}>
                    Fazer o simulado <ArrowRight size={18} />
                </a>
            </section>

            <section className="container">
                <div className={styles.vitrine}>
                    <div className={styles.vitrineCartao}>
                        <CartaoVirgula />
                    </div>
                </div>
            </section>

            <section className={`container ${styles.vestibulares}`}>
                <p>Questões dos principais vestibulares do país</p>
                <div>
                    <span>Enem</span>
                    <span>Fuvest</span>
                    <span>Unesp</span>
                    <span>UERJ</span>
                    <span>PUC-SP</span>
                    <span>UEA</span>
                </div>
            </section>

            <Suspense fallback={<div className="container"><Esqueleto /></div>}>
                <NoticiasDaHome />
            </Suspense>

            <section className={`container ${styles.secao}`}>
                <div className={styles.secaoTopo}>
                    <h2>Explore o portal</h2>
                </div>
                <div className={styles.explore}>
                    <a href="/dicas" className={styles.exploreCard}>
                        <div className={styles.exploreFoto}>
                            <img src="/fotos/dicas.webp" alt="" />
                            <span><Plus size={18} /></span>
                        </div>
                        <h3>Dicas</h3>
                        <p>Orientações de estudo e preparação para o vestibular.</p>
                    </a>
                    <a href="/carreiras" className={styles.exploreCard}>
                        <div className={styles.exploreFoto}>
                            <img src="/fotos/carreiras.webp" alt="" />
                            <span><Plus size={18} /></span>
                        </div>
                        <h3>Carreiras</h3>
                        <p>Profissões em que o Português faz diferença.</p>
                    </a>
                    <a href="/estagio" className={styles.exploreCard}>
                        <div className={styles.exploreFoto}>
                            <img src="/fotos/estagio.webp" alt="" />
                            <span><Plus size={18} /></span>
                        </div>
                        <h3>Estágio</h3>
                        <p>O que é, como funciona e como se preparar.</p>
                    </a>
                    <a href="/videos" className={styles.exploreCard}>
                        <div className={styles.exploreFoto}>
                            <img src="/fotos/videos.webp" alt="" />
                            <span><Plus size={18} /></span>
                        </div>
                        <h3>Vídeos</h3>
                        <p>Aulas curtas de gramática, interpretação e redação.</p>
                    </a>
                </div>
            </section>
        </main>
    );
}
