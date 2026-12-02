import { ArrowRight, Newspaper } from 'lucide-react';
import styles from './not-found.module.css';

export const metadata = {
    title: 'Página não encontrada',
};

export default function NaoEncontrada() {
    return (
        <main className={`container ${styles.pagina}`}>
            <p className={styles.numero} aria-label="404">
                <span>4</span>
                <img src="/logo.png" alt="" />
                <span>4</span>
            </p>
            <h1>Essa página não existe</h1>
            <p className={styles.texto}>
                O endereço pode ter sido digitado errado ou a página mudou de lugar.
            </p>
            <div className={styles.botoes}>
                <a href="/" className={styles.botaoPrincipal}>
                    Voltar ao início <ArrowRight size={18} />
                </a>
                <a href="/noticias" className={styles.botaoContorno}>
                    <Newspaper size={18} /> Ver as notícias
                </a>
            </div>
        </main>
    );
}
