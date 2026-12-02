import { Suspense } from 'react';
import { connection } from 'next/server';
import Simulado from '@/components/Simulado';
import QuestaoModel from '@/models/QuestaoModel.js';
import Esqueleto from '@/components/Esqueleto';

export const metadata = {
    title: 'Simulado',
};

async function QuestoesDoSimulado() {
    await connection();
    const questoes = await QuestaoModel.buscarTodos();

    if (questoes.length === 0) {
        return <p className="introducao">Nenhuma questão cadastrada ainda. Volte em breve!</p>;
    }

    return (
        <section className="secao">
            <Simulado questoes={questoes} />
        </section>
    );
}

export default function PaginaSimulado() {
    return (
        <main className="container">
            <section className="topo">
                <h1>Teste o que você sabe</h1>
                <p>Questões do Enem, Fuvest, Unesp, UERJ, PUC-SP e UEA, com a correção e a explicação de cada resposta.</p>
            </section>

            <Suspense fallback={<Esqueleto formato="bloco" />}>
                <QuestoesDoSimulado />
            </Suspense>
        </main>
    );
}
