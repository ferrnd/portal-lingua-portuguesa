import { ArrowRight, Lightbulb } from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
    title: 'Dicas',
};

export default function Dicas() {
    return (
        <main className="container">
            <section className="topo">
                <h1>Pequenas dúvidas, grandes diferenças</h1>
                <p>
                    As dúvidas de português mais comuns, a redação do Enem e a interpretação de texto, explicadas de um
                    jeito rápido.
                </p>
            </section>

            <section
                className="vitrine"
                style={{ backgroundImage: 'linear-gradient(rgba(11, 18, 32, 0.15), rgba(11, 18, 32, 0.45)), url(/fotos/dicas.webp)' }}
            >
                <div className="vitrineCartao">
                    <span className="etiqueta"><Lightbulb size={16} /> Dica do dia</span>
                    <h2>Mas ou mais?</h2>
                    <p>
                        Se der para trocar por &quot;porém&quot;, é <strong>mas</strong>. Se for o contrário de
                        &quot;menos&quot;, é <strong>mais</strong>.
                    </p>
                </div>
            </section>

            <nav className="indice">
                <span>Nesta página:</span>
                <a href="#duvidas">Dúvidas comuns</a>
                <a href="#porques">Os porquês</a>
                <a href="#redacao">Redação</a>
                <a href="#leitura">Leitura</a>
                <a href="#consulta">Onde consultar</a>
            </nav>

            <section id="duvidas" className="secao">
                <div className="secaoTopo">
                    <div>
                        <h2>Dúvidas que todo mundo tem</h2>
                        <p>Palavras parecidas que confundem na hora de escrever, com um truque para não errar mais.</p>
                    </div>
                </div>

                <div className={styles.grupo}>
                    <div className={styles.grupoNome}>
                        <span>01</span>
                        <h3>Palavras parecidas</h3>
                        <p>Mudam uma letra e mudam todo o sentido.</p>
                    </div>
                    <div>
                        <div className={styles.duvida}>
                            <h3>Mas ou mais?</h3>
                            <div>
                                <p><strong>Mas</strong> indica oposição, dá para trocar por &quot;porém&quot;. <strong>Mais</strong> indica quantidade.</p>
                                <p className={styles.exemploLinha}>Estudei muito, mas quero estudar mais.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Bom ou bem?</h3>
                            <div>
                                <p><strong>Bom</strong> acompanha um substantivo (um bom livro). <strong>Bem</strong> acompanha um verbo (escreveu bem).</p>
                                <p className={styles.exemploLinha}>Foi um bom dia: dormi bem e fui bem na prova.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Mau ou mal?</h3>
                            <div>
                                <p><strong>Mau</strong> é o contrário de &quot;bom&quot;. <strong>Mal</strong> é o contrário de &quot;bem&quot;.</p>
                                <p className={styles.exemploLinha}>Ele não é um mau aluno, só dormiu mal.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Traz ou trás?</h3>
                            <div>
                                <p><strong>Traz</strong> é do verbo trazer. <strong>Trás</strong> indica posição, o mesmo que &quot;atrás&quot;.</p>
                                <p className={styles.exemploLinha}>Ele traz o caderno. Olhe para trás.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Sessão, seção ou cessão?</h3>
                            <div>
                                <p><strong>Sessão</strong> é o tempo de uma reunião ou filme. <strong>Seção</strong> é uma parte ou setor. <strong>Cessão</strong> é o ato de ceder.</p>
                                <p className={styles.exemploLinha}>Na sessão das oito, compramos na seção de doces.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Viagem ou viajem?</h3>
                            <div>
                                <p><strong>Viagem</strong>, com G, é o substantivo. <strong>Viajem</strong>, com J, é o verbo viajar.</p>
                                <p className={styles.exemploLinha}>A viagem foi ótima. Espero que vocês viajem logo.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Meio ou meia?</h3>
                            <div>
                                <p>Quando é &quot;um pouco&quot;, <strong>meio</strong> não muda. Quando é &quot;metade&quot;, concorda: <strong>meia</strong> hora.</p>
                                <p className={styles.exemploLinha}>Ela ficou meio cansada. Chegou ao meio-dia e meia.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Menos ou menas?</h3>
                            <div>
                                <p><strong>Menos</strong> nunca muda, nem com palavras femininas. &quot;Menas&quot; não existe na norma-padrão.</p>
                                <p className={styles.exemploLinha}>Hoje tem menos pessoas e menos provas.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.grupo}>
                    <div className={styles.grupoNome}>
                        <span>02</span>
                        <h3>Tempo e lugar</h3>
                        <p>Quando foi, quanto falta e para onde vai.</p>
                    </div>
                    <div>
                        <div className={styles.duvida}>
                            <h3>Há ou a?</h3>
                            <div>
                                <p><strong>Há</strong> indica tempo que já passou (troque por &quot;faz&quot;). <strong>A</strong> indica futuro ou distância.</p>
                                <p className={styles.exemploLinha}>Cheguei há dez minutos. A prova começa daqui a uma hora.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Onde ou aonde?</h3>
                            <div>
                                <p><strong>Onde</strong> é o lugar em que se está. <strong>Aonde</strong> indica movimento, com verbos como &quot;ir&quot;.</p>
                                <p className={styles.exemploLinha}>Onde você mora? Aonde você vai?</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Acerca de ou há cerca de?</h3>
                            <div>
                                <p><strong>Acerca de</strong> quer dizer &quot;sobre&quot;. <strong>Há cerca de</strong> quer dizer &quot;faz aproximadamente&quot;.</p>
                                <p className={styles.exemploLinha}>Falamos acerca do Enem há cerca de um mês.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.grupo}>
                    <div className={styles.grupoNome}>
                        <span>03</span>
                        <h3>Expressões</h3>
                        <p>Parecem iguais, mas dizem coisas diferentes.</p>
                    </div>
                    <div>
                        <div className={styles.duvida}>
                            <h3>Senão ou se não?</h3>
                            <div>
                                <p><strong>Senão</strong> é &quot;caso contrário&quot; ou &quot;a não ser&quot;. <strong>Se não</strong> é &quot;caso não&quot;.</p>
                                <p className={styles.exemploLinha}>Estude, senão vai mal. Se não chover, vamos à praça.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Em vez de ou ao invés de?</h3>
                            <div>
                                <p><strong>Em vez de</strong> é &quot;no lugar de&quot;. <strong>Ao invés de</strong> é &quot;ao contrário de&quot;, só para coisas opostas.</p>
                                <p className={styles.exemploLinha}>Em vez de suco, tomei água. Ao invés de subir, desceu.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Ao encontro de ou de encontro a?</h3>
                            <div>
                                <p><strong>Ao encontro de</strong> é a favor, combina. <strong>De encontro a</strong> é contra, bater de frente.</p>
                                <p className={styles.exemploLinha}>A ideia veio ao encontro do que eu pensava.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>A fim ou afim?</h3>
                            <div>
                                <p><strong>A fim de</strong> indica finalidade, o mesmo que &quot;para&quot;. <strong>Afim</strong> quer dizer semelhante.</p>
                                <p className={styles.exemploLinha}>Estudo a fim de passar no Enem. Temos gostos afins.</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Tampouco ou tão pouco?</h3>
                            <div>
                                <p><strong>Tampouco</strong> quer dizer &quot;também não&quot;. <strong>Tão pouco</strong> quer dizer &quot;muito pouco&quot;.</p>
                                <p className={styles.exemploLinha}>Não estudou, tampouco dormiu. Dormiu tão pouco!</p>
                            </div>
                        </div>
                        <div className={styles.duvida}>
                            <h3>Para mim ou para eu?</h3>
                            <div>
                                <p>Antes de verbo no infinitivo, use <strong>eu</strong>, porque é quem faz a ação. Sem verbo depois, use <strong>mim</strong>.</p>
                                <p className={styles.exemploLinha}>Trouxe o livro para eu ler. Trouxe o livro para mim.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="porques" className={`secao cartaoAzul ${styles.faixaAzul}`}>
                <span className="etiqueta">As que mais confundem</span>
                <h2>Os quatro porquês</h2>
                <div className={styles.porques}>
                    <div>
                        <strong>Por que</strong>
                        <p>Pergunta, no começo ou no meio da frase.</p>
                        <em>Por que você saiu?</em>
                    </div>
                    <div>
                        <strong>Porque</strong>
                        <p>Responde ou explica.</p>
                        <em>Saí porque estava cansado.</em>
                    </div>
                    <div>
                        <strong>Por quê</strong>
                        <p>Pergunta no fim da frase, antes do ponto.</p>
                        <em>Você saiu por quê?</em>
                    </div>
                    <div>
                        <strong>Porquê</strong>
                        <p>Substantivo, vem com artigo.</p>
                        <em>Explique o porquê.</em>
                    </div>
                </div>

                <div className={styles.crase}>
                    <h3>E a crase?</h3>
                    <p>
                        Troque a palavra feminina por uma masculina. Se virar <strong>ao</strong>, use crase:{' '}
                        <em>vou à escola (vou ao colégio)</em>. Antes de palavra masculina não existe crase:{' '}
                        <em>fui a pé</em>.
                    </p>
                </div>
            </section>

            <section id="redacao" className="secao">
                <div className="secaoTopo">
                    <div>
                        <h2>Redação do Enem</h2>
                        <p>
                            É um texto dissertativo-argumentativo: você defende um ponto de vista e propõe uma solução para o
                            problema. A nota vai de 0 a 1.000, dividida em cinco competências de até 200 pontos.
                        </p>
                    </div>
                </div>

                <div className="portal">
                    <div className="lista">
                        <div className="itemLista">
                            <span className="numero">1</span>
                            <div>
                                <h3>Norma-padrão</h3>
                                <p>Domínio da norma-padrão da língua escrita: ortografia, acentuação, concordância.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">2</span>
                            <div>
                                <h3>Tema e tipo de texto</h3>
                                <p>Compreender o tema e escrever um texto dissertativo-argumentativo.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">3</span>
                            <div>
                                <h3>Argumentação</h3>
                                <p>Selecionar e organizar as informações para defender o ponto de vista.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">4</span>
                            <div>
                                <h3>Coesão</h3>
                                <p>Ligar as ideias com conectivos e retomadas, como &quot;além disso&quot; e &quot;portanto&quot;.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">5</span>
                            <div>
                                <h3>Proposta de intervenção</h3>
                                <p>Propor uma solução para o problema, respeitando os direitos humanos.</p>
                            </div>
                        </div>
                    </div>

                    <aside className="lateral">
                        <div className="cartaoClaro">
                            <span className="etiqueta">Uma estrutura que funciona</span>
                            <ul className={styles.checks}>
                                <li><strong>Introdução:</strong> apresente o tema e deixe clara a sua tese.</li>
                                <li><strong>Desenvolvimento:</strong> dois parágrafos, cada um com um argumento e um exemplo, dado ou referência.</li>
                                <li><strong>Conclusão:</strong> retome a tese e diga o que deve ser feito, quem faz, como, por qual meio e para quê.</li>
                            </ul>
                        </div>

                        <div
                            className={`cartaoFoto ${styles.fotoBaixa}`}
                            style={{ backgroundImage: 'linear-gradient(rgba(11, 18, 32, 0.1), rgba(11, 18, 32, 0.88)), url(/fotos/caderno.webp)' }}
                        >
                            <h3>Hora de praticar</h3>
                            <p>Questões de vestibular com a explicação de cada resposta.</p>
                            <a href="/simulado" className="botaoClaro">
                                Treinar no simulado <ArrowRight size={16} />
                            </a>
                        </div>
                    </aside>
                </div>
            </section>

            <section id="leitura" className="secao dividido">
                <img src="/fotos/leitura.webp" alt="Mesa de estudos com livros e marca-textos" />

                <div>
                    <div className="secaoTopo">
                        <div>
                            <h2>Leitura e interpretação</h2>
                            <p>Quem lê mais escreve melhor e erra menos nas questões de texto.</p>
                        </div>
                    </div>

                    <h3 className="subtitulo">Como ler mais</h3>
                    <ul className={styles.checks}>
                        <li><strong>Comece pequeno:</strong> dez páginas por dia somam mais de um livro por mês.</li>
                        <li><strong>Escolha pelo interesse:</strong> contos, crônicas, quadrinhos e reportagens também contam.</li>
                        <li><strong>Leia em voz alta de vez em quando:</strong> ajuda a perceber o ritmo e a pontuação.</li>
                        <li><strong>Anote palavras novas:</strong> procure o significado e use numa frase.</li>
                        <li><strong>Clássicos curtos:</strong> contos de Machado de Assis, crônicas de Rubem Braga e poemas de Drummond caem bastante em vestibulares.</li>
                    </ul>

                    <h3 className={`subtitulo ${styles.espacoAcima}`}>Interpretação de texto</h3>
                    <ul className={styles.checks}>
                        <li><strong>Leia o enunciado antes do texto:</strong> assim você já sabe o que procurar.</li>
                        <li><strong>Marque as palavras-chave:</strong> &quot;exceto&quot;, &quot;não&quot; e &quot;segundo o autor&quot; mudam a resposta.</li>
                        <li><strong>Volte ao texto:</strong> a resposta está no que foi escrito, não na sua opinião.</li>
                        <li><strong>Desconfie dos extremos:</strong> &quot;sempre&quot;, &quot;nunca&quot; e &quot;todos&quot; costumam generalizar demais.</li>
                        <li><strong>Elimine as erradas:</strong> descartar quatro opções pode ser mais fácil que achar a certa.</li>
                    </ul>
                </div>
            </section>

            <section id="consulta" className="secao">
                <div className="secaoTopo">
                    <h2>Onde tirar dúvidas</h2>
                </div>

                <div className="grade3">
                    <div className="passo">
                        <span>Ortografia</span>
                        <h3>VOLP</h3>
                        <p>
                            O Vocabulário Ortográfico da Língua Portuguesa é a lista oficial da Academia Brasileira de
                            Letras com a grafia correta das palavras.
                        </p>
                    </div>
                    <div className="passo">
                        <span>Significados</span>
                        <h3>Dicionários on-line</h3>
                        <p>Michaelis e Aulete são confiáveis para conferir significados e sinônimos.</p>
                    </div>
                    <div className="passo">
                        <span>Redação</span>
                        <h3>Cartilha do Participante</h3>
                        <p>Material do Inep com as regras da redação do Enem e exemplos de textos com nota máxima.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
