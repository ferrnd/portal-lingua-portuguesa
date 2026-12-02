import styles from './Esqueleto.module.css';

export default function Esqueleto({ formato = 'cartoes' }) {
    if (formato === 'bloco') {
        return (
            <div className={styles.bloco} aria-label="Carregando" role="status">
                <span className={`${styles.pulso} ${styles.titulo}`} />
                <span className={`${styles.pulso} ${styles.linha}`} />
                <span className={`${styles.pulso} ${styles.linhaCurta}`} />
                <span className={`${styles.pulso} ${styles.imagemGrande}`} />
            </div>
        );
    }

    return (
        <div className={styles.cartoes} aria-label="Carregando" role="status">
            <div>
                <span className={`${styles.pulso} ${styles.imagem}`} />
                <span className={`${styles.pulso} ${styles.linha}`} />
                <span className={`${styles.pulso} ${styles.linhaCurta}`} />
            </div>
            <div>
                <span className={`${styles.pulso} ${styles.imagem}`} />
                <span className={`${styles.pulso} ${styles.linha}`} />
                <span className={`${styles.pulso} ${styles.linhaCurta}`} />
            </div>
            <div>
                <span className={`${styles.pulso} ${styles.imagem}`} />
                <span className={`${styles.pulso} ${styles.linha}`} />
                <span className={`${styles.pulso} ${styles.linhaCurta}`} />
            </div>
        </div>
    );
}
