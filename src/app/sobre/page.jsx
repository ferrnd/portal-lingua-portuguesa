import { ArrowRight, ClipboardCheck, Lightbulb, Newspaper, SquarePlay, Target, Users } from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
    title: 'Sobre nós',
};

export default function Sobre() {
    return (
        <main className="container">
            <section className="topo">
                <h1>Um portal feito por estudantes, para estudantes</h1>
                <p>
                    O Vocábulo é o Portal de Língua Portuguesa do Grupo 4 do curso Técnico em Desenvolvimento de
                    Sistemas do SENAI Valinhos.
                </p>
            </section>

            <section className="secao dividido">
                <img src="/fotos/sobre.webp" alt="Sala de aula vazia com mesas e cadeiras" />

                <div>
                    <div className="secaoTopo">
                        <h2>O projeto</h2>
                    </div>
                    <p className="introducao">
                        O Vocábulo foi criado como Projeto Integrador final do curso. O portal reúne notícias,
                        videoaulas, dicas e um simulado para apoiar o estudo de leitura, escrita e interpretação de
                        texto.
                    </p>

                    <div className={`${styles.grade2} ${styles.espacoAcima}`}>
                        <article className="cartaoClaro">
                            <span className="icone"><Target size={22} /></span>
                            <h3>Objetivo</h3>
                            <p>
                                Ajudar os estudantes a aprimorar seus conhecimentos em Língua Portuguesa e a se preparar
                                para provas e vestibulares.
                            </p>
                        </article>
                        <article className="cartaoBranco">
                            <span className="icone"><Users size={22} /></span>
                            <h3>Para quem</h3>
                            <p>
                                Estudantes que querem reforçar o que aprenderam na escola, revisar conteúdos e treinar
                                para o Enem e outros vestibulares.
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            <section className="secao">
                <div className="secaoTopo">
                    <h2>O que você encontra aqui</h2>
                </div>

                <div className={styles.grade4}>
                    <a href="/noticias" className="passo">
                        <span><Newspaper size={18} /></span>
                        <h3>Notícias</h3>
                        <p>Leitura, educação, literatura e vestibulares.</p>
                    </a>
                    <a href="/videos" className="passo">
                        <span><SquarePlay size={18} /></span>
                        <h3>Videoaulas</h3>
                        <p>Gramática, interpretação de texto e redação.</p>
                    </a>
                    <a href="/simulado" className="passo">
                        <span><ClipboardCheck size={18} /></span>
                        <h3>Simulado</h3>
                        <p>Questões de vestibular com correção e explicação.</p>
                    </a>
                    <a href="/dicas" className="passo">
                        <span><Lightbulb size={18} /></span>
                        <h3>Dicas, carreiras e estágio</h3>
                        <p>Como estudar melhor e onde o português leva você.</p>
                    </a>
                </div>
            </section>

            <section className={`secao cartaoAzul ${styles.faixaAzul}`}>
                <span className="etiqueta">Portal Integrador</span>
                <h2>Os outros grupos criaram portais de outras disciplinas</h2>
                <p>Todos se encontram no Portal Integrador do SENAI Valinhos.</p>
                <a href="https://portal-integrador-senai.vercel.app" className="botaoClaro">
                    Conhecer o Portal Integrador <ArrowRight size={16} />
                </a>
            </section>
        </main>
    );
}
