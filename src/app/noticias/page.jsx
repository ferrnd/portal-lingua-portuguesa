import Noticias from '@/components/Noticias';

export const metadata = {
    title: 'Notícias',
};

export default function PaginaNoticias() {
    return (
        <main className="container">
            <section className="topo">
                <h1>O que está acontecendo na Língua Portuguesa</h1>
                <p>Leitura, educação, literatura e vestibulares, com as notícias mais recentes primeiro.</p>
            </section>

            <Noticias />
        </main>
    );
}
