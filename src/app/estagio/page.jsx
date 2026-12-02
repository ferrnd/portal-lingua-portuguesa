import { Briefcase, ClipboardCheck, ExternalLink, Search } from 'lucide-react';
import styles from './page.module.css';

export const metadata = {
    title: 'Estágio',
};

export default function Estagio() {
    return (
        <main className="container">
            <section className="topo">
                <h1>Seu primeiro passo no mercado de trabalho</h1>
                <p>
                    O estágio é uma atividade supervisionada em que você aplica, num ambiente de trabalho, o que
                    aprendeu na escola. Muitas vezes, um bom estágio vira a primeira contratação.
                </p>
            </section>

            <section
                className="vitrine"
                style={{ backgroundImage: 'linear-gradient(rgba(11, 18, 32, 0.1), rgba(11, 18, 32, 0.45)), url(/fotos/estagio.webp)' }}
            >
                <div className="vitrineCartao">
                    <span className="etiqueta"><Briefcase size={16} /> Por que fazer estágio</span>
                    <h2>Experiência, rotina de verdade e a chance de descobrir sua área</h2>
                    <p>E tudo isso com a Lei do Estágio garantindo os seus direitos.</p>
                </div>
            </section>

            <nav className="indice">
                <span>Nesta página:</span>
                <a href="#funciona">Como funciona</a>
                <a href="#seletivo">Processo seletivo</a>
                <a href="#lei">A lei</a>
                <a href="#senai">SENAI Valinhos</a>
                <a href="#referencias">Referências</a>
            </nav>

            <section id="funciona" className="secao">
                <div className="secaoTopo">
                    <h2>Entenda como funciona</h2>
                </div>

                <div className={styles.grade2}>
                    <article className="cartaoClaro">
                        <span className="icone"><Briefcase size={22} /></span>
                        <h3>Obrigatório ou não obrigatório</h3>
                        <ul className={styles.checks}>
                            <li><strong>Obrigatório:</strong> faz parte do curso e é necessário para receber o diploma.</li>
                            <li><strong>Não obrigatório:</strong> é opcional, feito por escolha do estudante para ganhar experiência.</li>
                        </ul>
                    </article>

                    <article className="cartaoBranco">
                        <span className="icone"><Search size={22} /></span>
                        <h3>Onde procurar</h3>
                        <ul className={styles.checks}>
                            <li>
                                <strong>CIEE:</strong> vagas de estágio e de aprendizagem.{' '}
                                <a href="https://portal.ciee.org.br/" target="_blank" rel="noopener noreferrer" className={styles.link}>
                                    Acessar <ExternalLink size={13} />
                                </a>
                            </li>
                            <li>
                                <strong>Nube:</strong> oportunidades em várias áreas.{' '}
                                <a href="https://www.nube.com.br/" target="_blank" rel="noopener noreferrer" className={styles.link}>
                                    Acessar <ExternalLink size={13} />
                                </a>
                            </li>
                            <li>
                                <strong>SENAI-SP:</strong> cursos técnicos e contato com empresas parceiras.{' '}
                                <a href="https://www.sp.senai.br/" target="_blank" rel="noopener noreferrer" className={styles.link}>
                                    Acessar <ExternalLink size={13} />
                                </a>
                            </li>
                            <li><strong>Empresas:</strong> muitas divulgam vagas na própria página de carreiras.</li>
                        </ul>
                    </article>
                </div>
            </section>

            <section id="seletivo" className="secao dividido">
                <img src="/fotos/anotacoes.webp" alt="Mão escrevendo anotações ao lado de um notebook" />

                <div>
                    <div className="secaoTopo">
                        <div>
                            <h2>O português no processo seletivo</h2>
                            <p>Um erro de português pode eliminar um candidato logo na primeira etapa.</p>
                        </div>
                    </div>

                    <div className="lista">
                        <div className="itemLista">
                            <span className="numero">01</span>
                            <div>
                                <h3>Currículo</h3>
                                <p>Revise a ortografia, a acentuação e a pontuação antes de enviar.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">02</span>
                            <div>
                                <h3>Entrevista</h3>
                                <p>Organize as ideias antes de responder, fale com calma e evite gírias.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">03</span>
                            <div>
                                <h3>E-mails</h3>
                                <p>Mensagens curtas, educadas e sem abreviações como &quot;vc&quot; e &quot;tb&quot;.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">04</span>
                            <div>
                                <h3>Teste de redação</h3>
                                <p>Algumas empresas pedem um texto curto. Leia o tema com atenção e revise antes de entregar.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="lei" className="secao">
                <div className="secaoTopo">
                    <div>
                        <h2>O que diz a lei</h2>
                        <p>O estágio é regulamentado pela Lei nº 11.788/2008, a Lei do Estágio. Os principais pontos são:</p>
                    </div>
                    <a
                        href="https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11788.htm"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="botaoContorno"
                    >
                        Ler a lei <ExternalLink size={16} />
                    </a>
                </div>

                <div className="portal">
                    <div className="lista">
                        <div className="itemLista">
                            <span className="numero">01</span>
                            <div>
                                <h3>Carga horária</h3>
                                <p>Até 6 horas por dia e 30 horas por semana para estudantes do ensino médio e de cursos técnicos.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">02</span>
                            <div>
                                <h3>Bolsa</h3>
                                <p>No estágio não obrigatório, a bolsa e o auxílio-transporte são obrigatórios. No obrigatório, são opcionais.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">03</span>
                            <div>
                                <h3>Contrato</h3>
                                <p>O Termo de Compromisso de Estágio é assinado pelo estudante, pela empresa e pela escola.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">04</span>
                            <div>
                                <h3>Recesso</h3>
                                <p>30 dias de descanso a cada ano de estágio, de preferência nas férias escolares. Se durar menos de um ano, é proporcional.</p>
                            </div>
                        </div>
                        <div className="itemLista">
                            <span className="numero">05</span>
                            <div>
                                <h3>Duração</h3>
                                <p>O estágio na mesma empresa pode durar no máximo 2 anos.</p>
                            </div>
                        </div>
                    </div>

                    <aside className="lateral lateralCheia">
                        <div className="cartaoAzul">
                            <span className="etiqueta"><ClipboardCheck size={16} /> Antes de se candidatar</span>
                            <h3>Confira estes pontos</h3>
                            <ul className={styles.checks}>
                                <li>Currículo atualizado e revisado.</li>
                                <li>Carga horária compatível com os horários do curso.</li>
                                <li>Valor da bolsa e do auxílio-transporte conferidos.</li>
                                <li>Atividades da vaga relacionadas ao seu curso.</li>
                                <li>Pesquisa sobre a empresa feita antes da entrevista.</li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>

            <section id="senai" className="secao">
                <div className="secaoTopo">
                    <div>
                        <h2>Estágio nos cursos do SENAI Valinhos</h2>
                        <p>
                            Os alunos dos cursos técnicos do SENAI Valinhos também podem fazer estágio. Em todos eles, o
                            português aparece o tempo todo.
                        </p>
                    </div>
                </div>

                <div className={styles.grade2}>
                    <article className="cartaoBranco">
                        <span className="etiqueta">Desenvolvimento de Sistemas</span>
                        <h3>Documentar e explicar</h3>
                        <p>
                            Escrever a documentação de um programa, registrar os erros encontrados nos testes e explicar
                            o sistema para quem vai usá-lo.
                        </p>
                    </article>
                    <article className="cartaoBranco">
                        <span className="etiqueta">Mecânica e Eletroeletrônica</span>
                        <h3>Registrar e interpretar</h3>
                        <p>
                            Preencher ordens de serviço, relatar a manutenção realizada e interpretar manuais e normas
                            técnicas.
                        </p>
                    </article>
                    <article className="cartaoAzul">
                        <span className="etiqueta">No fim do estágio</span>
                        <h3>O relatório</h3>
                        <p>
                            Muitas vezes o estudante entrega um relatório com as atividades realizadas e o que aprendeu.
                            Um texto organizado e sem erros valoriza todo o trabalho feito.
                        </p>
                    </article>
                    <article className="cartaoClaro">
                        <span className="etiqueta">Não confunda</span>
                        <h3>Jovem Aprendiz</h3>
                        <p>
                            A aprendizagem industrial (Lei nº 10.097/2000) é diferente do estágio: o aprendiz tem
                            contrato de trabalho e estuda no SENAI ao mesmo tempo.
                        </p>
                    </article>
                </div>
            </section>

            <section id="referencias" className={styles.referencias}>
                <h2>Referências</h2>
                <ul>
                    <li>
                        BRASIL. Lei nº 11.788, de 25 de setembro de 2008.{' '}
                        <a
                            href="https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11788.htm"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                        >
                            Texto da lei <ExternalLink size={13} />
                        </a>
                    </li>
                    <li>
                        BRASIL. Lei nº 10.097, de 19 de dezembro de 2000.{' '}
                        <a
                            href="https://www.planalto.gov.br/ccivil_03/leis/l10097.htm"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                        >
                            Texto da lei <ExternalLink size={13} />
                        </a>
                    </li>
                </ul>
            </section>
        </main>
    );
}
