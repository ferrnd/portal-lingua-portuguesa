import {
    BookOpen,
    Building2,
    Code2,
    ExternalLink,
    FileCheck2,
    FileText,
    GraduationCap,
    Headphones,
    Languages,
    Newspaper,
    PenTool,
    Presentation,
    Search,
    Wrench,
    Zap,
} from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
    title: 'Carreiras',
};

export default function Carreiras() {
    return (
        <main className="container">
            <section className="topo">
                <h1>Seu português também pode virar profissão</h1>
                <p>
                    Quem gosta de ler e escrever pode trabalhar com isso. E, em qualquer carreira, inclusive nas técnicas,
                    se comunicar bem faz diferença para conseguir um emprego e crescer na empresa.
                </p>
            </section>

            <section
                className="vitrine"
                style={{ backgroundImage: 'linear-gradient(rgba(11, 18, 32, 0.1), rgba(11, 18, 32, 0.45)), url(/fotos/carreiras.webp)' }}
            >
                <div className="vitrineCartao">
                    <span className="etiqueta"><Building2 size={16} /> Onde essas pessoas trabalham</span>
                    <h2>Escolas, editoras, jornais, agências e empresas de tecnologia</h2>
                    <p>Com a internet, a procura por quem escreve de forma clara e correta só aumentou.</p>
                </div>
            </section>

            <nav className="indice">
                <span>Nesta página:</span>
                <a href="#profissoes">Profissões</a>
                <a href="#senai">SENAI Valinhos</a>
                <a href="#funcoes">Funções</a>
                <a href="#comecar">Como começar</a>
            </nav>

            <section id="profissoes" className="secao">
                <div className="secaoTopo">
                    <div>
                        <h2>Profissões ligadas ao português</h2>
                        <p>Áreas para quem quer trabalhar diretamente com a leitura, a escrita e a linguagem.</p>
                    </div>
                </div>

                <div className={styles.profissoes}>
                    <div className={styles.ladoFoto}>
                        <article
                            className="cartaoFoto"
                            style={{ backgroundImage: 'linear-gradient(rgba(11, 18, 32, 0.1), rgba(11, 18, 32, 0.88)), url(/fotos/noticias.webp)' }}
                        >
                            <span className="etiqueta"><Newspaper size={16} /> Jornalista</span>
                            <h3>Apura fatos, entrevista pessoas e escreve notícias e reportagens</h3>
                            <p>Formação: Jornalismo</p>
                        </article>

                        <article className="cartaoAzul">
                            <span className="etiqueta">Por conta própria</span>
                            <h3>Muitos trabalham como autônomos</h3>
                            <p>
                                Principalmente revisores, tradutores e redatores, que atendem vários clientes ao mesmo tempo.
                            </p>
                        </article>
                    </div>

                    <div>
                        <div className={styles.profissao}>
                            <span className="icone"><GraduationCap size={20} /></span>
                            <div>
                                <h3>Professor de Língua Portuguesa</h3>
                                <p>Ensina gramática, redação e literatura em escolas e cursos.</p>
                            </div>
                            <span className={styles.formacao}>Licenciatura em Letras</span>
                        </div>
                        <div className={styles.profissao}>
                            <span className="icone"><FileCheck2 size={20} /></span>
                            <div>
                                <h3>Revisor de textos</h3>
                                <p>Corrige erros e deixa os textos mais claros em editoras, jornais e empresas.</p>
                            </div>
                            <span className={styles.formacao}>Letras, Jornalismo ou Comunicação</span>
                        </div>
                        <div className={styles.profissao}>
                            <span className="icone"><Languages size={20} /></span>
                            <div>
                                <h3>Tradutor e intérprete</h3>
                                <p>Traduz textos e falas de outros idiomas, inclusive em Libras.</p>
                            </div>
                            <span className={styles.formacao}>Letras ou curso de Libras</span>
                        </div>
                        <div className={styles.profissao}>
                            <span className="icone"><PenTool size={20} /></span>
                            <div>
                                <h3>Redator</h3>
                                <p>Cria textos para sites, redes sociais e campanhas de propaganda.</p>
                            </div>
                            <span className={styles.formacao}>Letras, Jornalismo ou Publicidade</span>
                        </div>
                        <div className={styles.profissao}>
                            <span className="icone"><BookOpen size={20} /></span>
                            <div>
                                <h3>Editor de livros</h3>
                                <p>Acompanha a produção de um livro, do texto do autor até a publicação.</p>
                            </div>
                            <span className={styles.formacao}>Letras, Editoração ou Jornalismo</span>
                        </div>
                        <div className={styles.profissao}>
                            <span className="icone"><Search size={20} /></span>
                            <div>
                                <h3>Linguista</h3>
                                <p>Pesquisa como as línguas funcionam e mudam ao longo do tempo.</p>
                            </div>
                            <span className={styles.formacao}>Letras, com mestrado ou doutorado</span>
                        </div>
                    </div>
                </div>
            </section>

            <section id="senai"
                className={styles.faixaFoto}
                style={{ backgroundImage: 'linear-gradient(rgba(11, 18, 32, 0.84), rgba(11, 18, 32, 0.92)), url(/fotos/mesa-tecnologia.webp)' }}
            >
                <div className="secaoTopo">
                    <div>
                        <h2>O português nos cursos do SENAI Valinhos</h2>
                        <p>
                            Ler e escrever bem também faz parte do dia a dia nas áreas técnicas, mesmo nas que parecem
                            distantes da língua portuguesa.
                        </p>
                    </div>
                    <a
                        href="https://sp.senai.br/unidade/valinhos/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="botaoContorno"
                    >
                        Site do SENAI Valinhos <ExternalLink size={16} />
                    </a>
                </div>

                <div className="grade3">
                    <article className={styles.cartaoVidro}>
                        <h3><Code2 size={20} /> Desenvolvimento de Sistemas</h3>
                        <p>
                            Documentar o sistema, registrar o que o cliente precisa, escrever manuais e mensagens claras.
                            Um código bem feito, mas mal explicado, é difícil de manter.
                        </p>
                    </article>
                    <article className={styles.cartaoVidro}>
                        <h3><Wrench size={20} /> Mecânica e manutenção</h3>
                        <p>
                            Preencher ordens de serviço, escrever relatórios sobre o reparo feito e interpretar manuais
                            técnicos e normas de segurança.
                        </p>
                    </article>
                    <article className={styles.cartaoVidro}>
                        <h3><Zap size={20} /> Eletroeletrônica</h3>
                        <p>
                            Registrar inspeções, escrever laudos e entender normas como a NR-10, que trata da segurança em
                            instalações elétricas.
                        </p>
                    </article>
                </div>
            </section>

            <section id="funcoes" className="secao portal">
                <div>
                    <h2 className="subtitulo">Funções que unem técnica e escrita</h2>
                    <div className="lista">
                        <div className="itemLista">
                            <span className="numero"><FileText size={30} /></span>
                            <div>
                                <h3>Redator técnico</h3>
                                <p>Escreve manuais, tutoriais e a documentação de produtos e sistemas.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero"><Headphones size={30} /></span>
                            <div>
                                <h3>Analista de suporte</h3>
                                <p>Atende clientes e explica soluções de forma simples, por escrito ou por telefone.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero"><Presentation size={30} /></span>
                            <div>
                                <h3>Instrutor técnico</h3>
                                <p>Ensina a profissão a outras pessoas, o que exige clareza na fala e na escrita.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <aside className="lateral lateralCheia">
                    <div className="cartaoClaro">
                        <span className="etiqueta">Por que isso importa</span>
                        <h3>Um técnico que escreve bem se destaca</h3>
                        <p>
                            Ele explica um problema com clareza, registra o que foi feito sem deixar dúvidas e se comunica
                            melhor com clientes e colegas.
                        </p>
                    </div>
                </aside>
            </section>

            <section id="comecar" className="secao">
                <div className="secaoTopo">
                    <div>
                        <h2>Como começar ainda no ensino médio</h2>
                        <p>Atitudes práticas para desenvolver a leitura e a escrita desde já.</p>
                    </div>
                </div>

                <div className={styles.passos}>
                    <div className="passo">
                        <span>Passo 1</span>
                        <h3>Leia com frequência</h3>
                        <p>Livros, crônicas e reportagens ampliam o vocabulário.</p>
                    </div>
                    <div className="passo">
                        <span>Passo 2</span>
                        <h3>Escreva todo dia</h3>
                        <p>Mesmo textos curtos, como um resumo do que estudou.</p>
                    </div>
                    <div className="passo">
                        <span>Passo 3</span>
                        <h3>Peça revisão</h3>
                        <p>Mostre seus textos a um professor ou colega e aprenda com as correções.</p>
                    </div>
                    <div className="passo">
                        <span>Passo 4</span>
                        <h3>Participe de concursos</h3>
                        <p>A Olimpíada de Língua Portuguesa e os concursos de redação são ótimas chances.</p>
                    </div>
                    <div className="passo">
                        <span>Passo 5</span>
                        <h3>Treine a redação</h3>
                        <p>Ela é cobrada no Enem, em vestibulares e em processos seletivos.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
