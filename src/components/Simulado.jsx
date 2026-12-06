'use client';

import { useState } from 'react';
import { Alert, Pagination, Progress, Segmented, Tag } from 'antd';
import { ArrowLeft, ArrowRight, CircleCheck, CircleX, Lightbulb, RotateCcw } from 'lucide-react';
import Antd from './Antd';
import styles from './Simulado.module.css';

const LETRAS = ['A', 'B', 'C', 'D', 'E'];

function Conteudo({ questoes }) {
    const [comecou, setComecou] = useState(false);
    const [respostas, setRespostas] = useState({});
    const [atual, setAtual] = useState(0);
    const [finalizado, setFinalizado] = useState(false);
    const [aviso, setAviso] = useState('');
    const [soErradas, setSoErradas] = useState(false);

    const respondidas = Object.keys(respostas).length;
    const acertos = questoes.filter((q) => respostas[q.id] === q.respostaCorreta).length;
    const porcentagem = Math.round((acertos / questoes.length) * 100);
    const ultima = atual === questoes.length - 1;

    const erradas = questoes.filter((q) => respostas[q.id] !== q.respostaCorreta);
    const naTela = finalizado ? (soErradas ? erradas : questoes) : [questoes[atual]];

    function escolher(idQuestao, letra) {
        if (finalizado) return;
        setRespostas((anteriores) => ({ ...anteriores, [idQuestao]: letra }));
        setAviso('');
    }

    function irPara(posicao) {
        setAtual(posicao);
        setAviso('');
    }

    function avancar() {
        if (!respostas[questoes[atual].id]) {
            setAviso('Escolha uma alternativa para avançar.');
            return;
        }
        irPara(atual + 1);
    }

    function finalizar() {
        const faltam = questoes.length - respondidas;

        if (faltam > 0) {
            setAviso(`Ainda ${faltam === 1 ? 'falta 1 questão' : `faltam ${faltam} questões`}. Use os números acima para voltar nelas.`);
            return;
        }

        setFinalizado(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function refazer() {
        setRespostas({});
        setAtual(0);
        setFinalizado(false);
        setAviso('');
        setSoErradas(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (!comecou) {
        return (
            <section className={styles.inicio}>
                <div className={styles.inicioCartao}>
                    <span className={styles.etiqueta}><Lightbulb size={16} /> Como funciona</span>
                    <h2>Pronto para começar?</h2>
                    <ul>
                        <li>{questoes.length} questões de vestibular, uma por vez.</li>
                        <li>Você pode voltar e trocar a resposta quando quiser.</li>
                        <li>No final, vê a nota e a explicação de cada questão.</li>
                    </ul>
                    <button className={styles.botao} onClick={() => setComecou(true)}>
                        Começar o simulado <ArrowRight size={18} />
                    </button>
                </div>
            </section>
        );
    }

    return (
        <div className={finalizado ? styles.simulado : styles.simuladoComLateral}>
            {finalizado ? (
                <section className={styles.resultado}>
                    <p className={styles.rotulo}>Seu resultado</p>
                    <Progress
                        type="circle"
                        percent={porcentagem}
                        size={170}
                        strokeColor="#ffffff"
                        railColor="rgba(255, 255, 255, 0.25)"
                        format={() => (
                            <span className={styles.notaCirculo}>
                                {acertos}<span>/{questoes.length}</span>
                            </span>
                        )}
                    />
                    <p className={styles.mensagem}>
                        {porcentagem >= 70
                            ? 'Mandou muito bem! Você está preparado para as provas.'
                            : porcentagem >= 50
                              ? 'Bom resultado! Revise as explicações das questões que errou.'
                              : 'Continue estudando! Leia as explicações abaixo para entender cada resposta.'}
                    </p>

                    <div className={styles.placar}>
                        <div>
                            <strong>{acertos}</strong>
                            <span>acertos</span>
                        </div>
                        <div>
                            <strong>{questoes.length - acertos}</strong>
                            <span>erros</span>
                        </div>
                        <div>
                            <strong>{porcentagem}%</strong>
                            <span>de aproveitamento</span>
                        </div>
                    </div>

                    <div className={styles.acoes}>
                        <button className={styles.botaoClaro} onClick={refazer}>
                            <RotateCcw size={18} /> Refazer o simulado
                        </button>
                        <a href="/dicas" className={styles.botaoContornoBranco}>
                            Ver as dicas <ArrowRight size={18} />
                        </a>
                    </div>
                </section>
            ) : (
                <nav className={styles.progresso} aria-label="Questões do simulado">
                    <p>
                        Questão <strong>{atual + 1}</strong> de {questoes.length} · {respondidas} respondidas
                    </p>
                    <Progress percent={Math.round((respondidas / questoes.length) * 100)} showInfo={false} />
                    <Pagination
                        align="center"
                        current={atual + 1}
                        total={questoes.length}
                        pageSize={1}
                        simple
                        showSizeChanger={false}
                        onChange={(pagina) => irPara(pagina - 1)}
                    />
                </nav>
            )}

            {finalizado ? (
                <div className={styles.topoRevisao}>
                    <h2 className={styles.tituloRevisao}>Revise suas respostas</h2>
                    {erradas.length > 0 ? (
                        <Segmented
                            value={soErradas ? 'erradas' : 'todas'}
                            onChange={(valor) => setSoErradas(valor === 'erradas')}
                            options={[
                                { label: 'Todas', value: 'todas' },
                                { label: `Só as que errei (${erradas.length})`, value: 'erradas' },
                            ]}
                        />
                    ) : null}
                </div>
            ) : null}

            {naTela.map((questao) => {
                const indice = questoes.indexOf(questao);
                const escolhida = respostas[questao.id];
                const acertou = escolhida === questao.respostaCorreta;

                return (
                    <article
                        key={questao.id}
                        className={finalizado ? (acertou ? styles.questaoCerta : styles.questaoErrada) : styles.questao}
                    >
                        <div className={styles.cabecalhoQuestao}>
                            <span className={styles.numero}>Questão {indice + 1}</span>
                            {finalizado ? (
                                acertou ? (
                                    <Tag color="success" icon={<CircleCheck size={14} />}>
                                        Acertou
                                    </Tag>
                                ) : (
                                    <Tag color="error" icon={<CircleX size={14} />}>
                                        Errou
                                    </Tag>
                                )
                            ) : null}
                        </div>

                        <div className={styles.enunciado}>
                            {questao.enunciado.split('\n').map((paragrafo, i) => (
                                <p key={i}>{paragrafo}</p>
                            ))}
                        </div>

                        <div className={styles.alternativas}>
                            {questao.alternativas.map((texto, i) => {
                                const letra = LETRAS[i];
                                const correta = letra === questao.respostaCorreta;

                                return (
                                    <button
                                        key={letra}
                                        className={
                                            finalizado
                                                ? correta
                                                    ? styles.alternativaCorreta
                                                    : letra === escolhida
                                                      ? styles.alternativaErrada
                                                      : styles.alternativaApagada
                                                : letra === escolhida
                                                  ? styles.alternativaEscolhida
                                                  : styles.alternativa
                                        }
                                        onClick={() => escolher(questao.id, letra)}
                                        disabled={finalizado}
                                    >
                                        <span className={styles.letra}>{letra}</span>
                                        {texto}
                                    </button>
                                );
                            })}
                        </div>

                        {finalizado ? (
                            <div className={styles.explicacao}>
                                <strong>Resposta correta: {questao.respostaCorreta}.</strong> {questao.explicacao}
                            </div>
                        ) : null}
                    </article>
                );
            })}

            {finalizado ? (
                <button className={styles.botao} onClick={refazer}>
                    <RotateCcw size={18} /> Refazer o simulado
                </button>
            ) : (
                <div className={styles.final}>
                    {aviso ? <Alert type="warning" showIcon title={aviso} /> : null}
                    <div className={styles.navegacao}>
                        {atual > 0 ? (
                            <button className={styles.botaoVoltar} onClick={() => irPara(atual - 1)}>
                                <ArrowLeft size={18} /> Anterior
                            </button>
                        ) : (
                            <span></span>
                        )}
                        {ultima ? (
                            <button className={styles.botao} onClick={finalizar}>
                                Finalizar simulado
                            </button>
                        ) : (
                            <button className={styles.botao} onClick={avancar}>
                                Avançar <ArrowRight size={18} />
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function Simulado(props) {
    return (
        <Antd>
            <Conteudo {...props} />
        </Antd>
    );
}
