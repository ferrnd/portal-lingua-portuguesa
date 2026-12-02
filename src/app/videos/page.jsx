import { Suspense } from 'react';
import { connection } from 'next/server';
import { PlayCircle } from 'lucide-react';
import VideoModel from '@/models/VideoModel.js';
import styles from './page.module.css';
import Esqueleto from '@/components/Esqueleto';

export const metadata = {
    title: 'Videoaulas',
};

async function ListaVideos() {
    await connection();
    const videos = await VideoModel.buscarTodos();

    if (videos.length === 0) {
        return <p className="introducao">Nenhum vídeo cadastrado ainda. Volte em breve!</p>;
    }

    const [destaque, ...outros] = videos;

    return (
        <>

            <section className={`secao ${styles.destaque}`}>
                <iframe
                    src={`https://www.youtube.com/embed/${destaque.youtubeId}`}
                    title={destaque.titulo}
                    loading="lazy"
                    allowFullScreen
                    className={styles.videoGrande}
                />
                <div className="cartaoClaro">
                    <span className="etiqueta">
                        <PlayCircle size={16} /> Comece por este
                    </span>
                    <h2 className={styles.tituloDestaque}>{destaque.titulo}</h2>
                    <p>{destaque.descricao}</p>
                </div>
            </section>

            <section className="secao">
                <div className="secaoTopo">
                    <h2>Todas as videoaulas</h2>
                </div>
                <div className="grade3">
                    {outros.map((video) => (
                        <article key={video.id} className={styles.card}>
                            <iframe
                                src={`https://www.youtube.com/embed/${video.youtubeId}`}
                                title={video.titulo}
                                loading="lazy"
                                allowFullScreen
                                className={styles.video}
                            />
                            <h3>{video.titulo}</h3>
                            <p>{video.descricao}</p>
                        </article>
                    ))}
                </div>
            </section>
        </>
    );
}

export default function Videos() {
    return (
        <main className="container">
            <section className="topo">
                <h1>Aulas curtas para estudar quando quiser</h1>
                <p>Videoaulas de gramática, interpretação de texto e redação, escolhidas pela equipe.</p>
            </section>

            <Suspense fallback={<Esqueleto />}>
                <ListaVideos />
            </Suspense>
        </main>
    );
}
