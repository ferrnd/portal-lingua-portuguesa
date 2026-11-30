import pg from 'pg';
import 'dotenv/config';
import pkg from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const { PrismaClient } = pkg;
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const noticias = [
    // 1
    {
        titulo: 'Brasil ainda tem 8,4 milhões de pessoas que não sabem ler e escrever',
        resumo: 'Apesar da redução da taxa de analfabetismo no Brasil, 8,4 milhões de pessoas com 15 anos ou mais ainda não sabem ler e escrever. Os dados foram divulgados pelo IBGE em junho de 2026 e mostram que o analfabetismo continua sendo um problema social no país.',
        conteudo: 'De acordo com dados divulgados pelo Instituto Brasileiro de Geografia e Estatística (IBGE), o Brasil tinha 8,4 milhões de pessoas analfabetas em 2025, o equivalente a 4,9% da população com 15 anos ou mais. É a primeira vez que a taxa fica abaixo de 5% e a menor desde o início da série histórica, em 2016. Mesmo assim, o número ainda chama a atenção.\nA pesquisa revelou que a maior parte das pessoas que não sabem ler e escrever tem 60 anos ou mais: elas representam 58% do total de analfabetos. Ou seja, boa parte do problema está concentrada em quem não teve acesso à escola na infância, décadas atrás.\nA desigualdade regional também aparece com força. A região Nordeste concentra 4,8 milhões de pessoas analfabetas, mais da metade do total do país.\nOutro dado preocupante é a diferença entre grupos da população. Entre pessoas pretas ou pardas com 60 anos ou mais, a taxa de analfabetismo chega a 20,6%. Entre pessoas brancas da mesma faixa etária, o índice é de 7,3%, quase três vezes menor.\nO analfabetismo dificulta atividades do dia a dia que muitas pessoas fazem sem pensar: ler um documento, entender uma bula de remédio, preencher um formulário, escrever uma mensagem no celular ou acompanhar uma notícia. Por isso, a alfabetização é considerada uma porta de entrada para outros direitos.\nPara quem estuda para o Enem e os vestibulares, o tema é um bom exemplo de como dados oficiais podem ser usados numa redação: números do IBGE ajudam a sustentar um argumento sobre desigualdade, educação e cidadania.\nFonte: IBGE, PNAD Contínua Educação 2025.\nFoto: Geovana Albuquerque/Agência Brasília (CC BY 2.0).',
        dataPublicacao: new Date('2026-06-19'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/analfabetismo-ibge.webp',
        urlFonte: 'https://agenciadenoticias.ibge.gov.br/agencia-sala-de-imprensa/2012-agencia-de-noticias/noticias/47221-analfabetismo-fica-abaixo-de-5-em-2025-mas-8-4-milhoes-ainda-nao-sabem-ler-e-escrever.html',
    },
    // 2
    {
        titulo: 'Tema da redação do ENEM 2026 é a valorização do SUS',
        resumo: 'O tema da redação do ENEM 2026 foi "A valorização do Sistema Único de Saúde (SUS) como direito universal". O assunto foi divulgado no dia da prova, 8 de novembro, e pediu um texto dissertativo-argumentativo de até 30 linhas.',
        conteudo: 'O tema da redação do Exame Nacional do Ensino Médio (Enem) de 2026 foi "A valorização do Sistema Único de Saúde (SUS) como direito universal". O assunto foi divulgado pelo Ministério da Educação, por meio do Inep, no próprio dia da prova, domingo, 8 de novembro.\nComo nas edições anteriores, os participantes tiveram que escrever um texto dissertativo-argumentativo de até 30 linhas, defendendo um ponto de vista e apresentando uma proposta de intervenção para o problema discutido.\nAs provas foram aplicadas em dois domingos, 8 e 15 de novembro, em todos os estados e no Distrito Federal. No primeiro dia, além da redação, os candidatos fizeram as provas de Linguagens e Ciências Humanas, com duração de cinco horas e trinta minutos.\nA correção da redação é feita por dois avaliadores. Cada um dá de 0 a 200 pontos em cada uma das cinco competências, o que soma até 1.000 pontos. A nota final é a média das duas correções.\nSegundo professores de redação, o tema rompe com a tendência dos últimos três anos, em que o exame abordou recortes voltados a grupos específicos da sociedade: o envelhecimento, a herança africana e o trabalho de cuidado.\nCriado em 1998, o Enem é usado para o acesso à educação superior desde 2009. Para quem vai prestar vestibulares, o tema reforça a importância de acompanhar assuntos ligados à saúde pública, à cidadania e aos direitos garantidos pela Constituição.\nFonte: Inep e Agência Gov.\nFoto: Agência Brasil.',
        dataPublicacao: new Date('2026-11-08'),
        urlImagem: 'https://imagens.ebc.com.br/D9_gV7cEmqq2K2i19yLv8RV_ccQ=/1600x800/https://agenciabrasil.ebc.com.br/sites/default/files/thumbnails/image/2026/11/13/55641538510_d044394866_o.jpg?itok=tHAakisP',
        urlFonte: 'https://www.gov.br/inep/pt-br/centrais-de-conteudo/noticias/enem/tema-da-redacao-a-valorizacao-do-sistema-unico-de-saude-sus-como-direito-universal',
    },
    // 3
    {
        titulo: 'Ruy Castro vence o Prêmio Jabuti 2026 pela segunda vez seguida',
        resumo: 'O escritor Ruy Castro conquistou o prêmio de Livro do Ano do 68º Prêmio Jabuti com "Trincheira tropical", sobre o Rio de Janeiro durante a Segunda Guerra Mundial. Eliana Alves Cruz venceu na categoria Romance Literário.',
        conteudo: 'O escritor Ruy Castro venceu a categoria Livro do Ano do 68º Prêmio Jabuti com a obra "Trincheira tropical: a Segunda Guerra Mundial no Rio", publicada pela Companhia das Letras. Foi a segunda vez consecutiva que o autor conquistou o prêmio principal da premiação.\nO livro reconstitui a vida no Rio de Janeiro entre 1935 e 1945 e também venceu nas categorias Biografia e Reportagem. Ruy Castro não compareceu à cerimônia por questões de saúde.\nNa categoria Romance Literário, a vencedora foi a escritora Eliana Alves Cruz, com "Meridiana", também da Companhia das Letras. O mesmo livro está entre os finalistas do Prêmio São Paulo de Literatura 2026.\nA edição homenageou Lygia Bojunga, escolhida como Personalidade Literária do ano. Um de seus livros mais conhecidos, "A Bolsa Amarela", completa 50 anos.\nUma das novidades foi a categoria "Incentivo à Leitura – Cultura Digital", que recebeu 402 indicações válidas. O vencedor foi Pedro Pacífico, criador do canal Bookster, que fala sobre livros nas redes sociais.\nA cerimônia aconteceu na noite de 27 de outubro de 2026, na Sala São Paulo. Criado em 1959 e promovido pela Câmara Brasileira do Livro (CBL), o Jabuti é um dos prêmios literários mais tradicionais do Brasil. Cada categoria paga R$ 5 mil ao vencedor.\nFonte: Folha de Pernambuco e Agência Brasil.\nFoto: cerimônia do 65º Prêmio Jabuti, em 2023. Sintegrity/Wikimedia Commons (CC BY-SA 4.0).',
        dataPublicacao: new Date('2026-10-27'),
        urlImagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/65%C2%B0_Pr%C3%AAmio_Jabuti_2023_21.jpg/1280px-65%C2%B0_Pr%C3%AAmio_Jabuti_2023_21.jpg',
        urlFonte: 'https://www.folhape.com.br/cultura/ruy-castro-premiojabuti/521164/',
    },
    // 4
    {
        titulo: 'Agentes de leitura aceleram a alfabetização infantil em Belém',
        resumo: 'Projeto da Prefeitura de Belém coloca pedagogos para atender, um a um, crianças com dificuldade de leitura. Em sete meses, o número de leitores fluentes na rede municipal mais que dobrou.',
        conteudo: 'A Secretaria Municipal de Educação de Belém (Semec) criou em 2026 um projeto de agentes de leitura para ajudar crianças que têm dificuldade na alfabetização. A prefeitura apresenta a iniciativa como inédita na cidade e pioneira no Brasil.\nOs agentes são pedagogos contratados por processo seletivo simplificado. Cada um atende os alunos individualmente, em encontros de 30 minutos, usando livros, gibis, poemas, receitas e até notícias. O objetivo é transformar crianças que leem apenas palavras soltas e frases curtas em leitoras capazes de entender textos completos.\nOs resultados já aparecem nas avaliações da própria rede. Segundo dados do Saev, o sistema de avaliação municipal, a porcentagem de leitores fluentes era de 19% em março de 2026. Em junho, subiu para 31%, e no início de outubro chegou a 41%.\nNa Escola Municipal Solerno Moreira, no bairro da Terra Firme, a porcentagem de alunos alfabetizados no 2º ano, que era de 27%, praticamente dobrou. A meta da escola é chegar a 80% até o fim do ano.\nHoje, a rede conta com 33 agentes de leitura e mais de 100 bolsistas. Uma nova chamada para contratar profissionais está prevista para 2027. De acordo com a coordenação, o modelo já inspirou outras cidades, como Juazeiro, na Bahia.\nO projeto mostra que a atenção individual faz diferença: quando a criança é acompanhada de perto, as dificuldades são identificadas mais cedo e a leitura avança mais rápido.\nFonte: Agência Belém.\nFoto: Theatro da Paz, em Belém. Wikimedia Commons.',
        dataPublicacao: new Date('2026-11-06'),
        urlImagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Theatro_da_Paz_Bel%C3%A9m_Par%C3%A1_2023-7979.jpg/1280px-Theatro_da_Paz_Bel%C3%A9m_Par%C3%A1_2023-7979.jpg',
        urlFonte: 'https://agencia.belem.pa.gov.br/agentes-de-leitura-aceleram-a-alfabetizacao-infantil-em-belem/',
    },
    // 5
    {
        titulo: 'A disputa pela atenção e a queda da leitura de livros no Brasil',
        resumo: 'Artigo do Ipea mostra que, pela primeira vez, os não leitores de livros são maioria no Brasil. O texto relaciona a queda ao tempo gasto na internet e nas redes sociais.',
        conteudo: 'Um artigo publicado pelo Instituto de Pesquisa Econômica Aplicada (Ipea) em 9 de novembro de 2026 aponta uma situação preocupante: em 2024, pela primeira vez, os não leitores de livros se tornaram maioria no Brasil, somando 53% da população com cinco anos ou mais.\nEm números absolutos, os leitores caíram de 104,7 milhões em 2015 para 93,4 milhões em 2024. A queda aconteceu mesmo com o aumento da população pesquisada, que passou de 188 milhões para 201 milhões de pessoas.\nOs dados vêm da pesquisa Retratos da Leitura no Brasil, do Instituto Pró-Livro. Ela mostra que 75% dos leitores gostariam de ter lido mais, que apenas 43% leem por vontade própria e que 75% não frequentam bibliotecas.\nO artigo relaciona essa queda à disputa pela atenção. Segundo dados citados no texto, os brasileiros passam em média 53 horas e 30 minutos por semana na internet, o quarto maior tempo do mundo. Mesmo assim, só 6% dos internautas citam a leitura de livros entre as atividades que fazem online.\nO mercado editorial também sente o efeito: as vendas caíram de 479,9 milhões de exemplares em 2013, o maior número da série, para 354,9 milhões em 2025.\nO texto cita iniciativas recentes para mudar esse cenário, como o MEC Livros, biblioteca digital gratuita do Ministério da Educação lançada em abril de 2026, e o novo Plano Nacional do Livro e Leitura (PNLL), previsto para o período de 2026 a 2036.\nFonte: Ipea, artigo de Antônio de Pádua de Lima Brito.\nFoto: Unsplash.',
        dataPublicacao: new Date('2026-11-09'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/parede-de-livros.webp',
        urlFonte: 'https://www.ipea.gov.br/cts/pt/central-de-conteudo/artigos/artigos/559-a-disputa-pela-atencao-e-a-queda-da-leitura-de-livros-no-brasil',
    },
    // 6
    {
        titulo: 'Escritora portuguesa Lídia Jorge vence o Prêmio Camões 2026',
        resumo: 'A portuguesa Lídia Jorge foi escolhida por unanimidade para receber o Prêmio Camões 2026, o mais importante da literatura em língua portuguesa. O prêmio vale 100 mil euros.',
        conteudo: 'A escritora portuguesa Lídia Jorge foi escolhida como vencedora do Prêmio Camões 2026, o mais importante reconhecimento dado a autores de língua portuguesa. O anúncio foi feito em 2 de julho, depois de uma reunião virtual do júri.\nA decisão foi unânime. Segundo os organizadores, a escolha levou em conta o conjunto diversificado da obra da autora e sua contribuição para o patrimônio literário e cultural da língua portuguesa.\nNo Brasil, os livros de Lídia Jorge são publicados pela Autêntica Contemporânea. Entre eles estão "Misericórdia" e "Diante da manta do soldado". A editora anunciou que "A costa dos murmúrios" deve chegar em breve.\nO júri de 2026 foi formado por José Carlos Seabra Pereira, Ana Mafalda Leite, Lucia Santaella, José Ribamar Bessa Freire, Lopito Feijó e Odete Semedo, representando diferentes países de língua portuguesa.\nO prêmio tem valor de 100 mil euros, pagos pela Fundação Biblioteca Nacional e pelo Governo de Portugal. A vencedora também recebe um diploma assinado pelos chefes de Estado do Brasil e de Portugal.\nInstituído em 1988 pelos dois países, o Prêmio Camões teve sua primeira edição em 1989 e é entregue todos os anos a um autor de qualquer país que tenha o português como língua oficial. Na edição anterior, a homenageada foi a escritora angolana Ana Paula Tavares.\nFonte: PublishNews.\nFoto: Monumento a Luís Vaz de Camões, em Lisboa. Wikimedia Commons.',
        dataPublicacao: new Date('2026-07-03'),
        urlImagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Monumento_a_Lu%C3%ADs_Vaz_de_Cam%C3%B5es_-_Lisboa_-_Portugal_%2826450896822%29.jpg/1280px-Monumento_a_Lu%C3%ADs_Vaz_de_Cam%C3%B5es_-_Lisboa_-_Portugal_%2826450896822%29.jpg',
        urlFonte: 'https://www.publishnews.com.br/materias/2026/07/03/lidia-jorge-e-a-vencedora-do-premio-camoes-de-literatura-2026',
    },
    // 7
    {
        titulo: 'Especialista alerta para os desafios da leitura e da escrita na educação brasileira',
        resumo: 'Às vésperas do Dia Nacional da Alfabetização, a pesquisadora Maria Mortatti, da Unesp, analisa a queda no número de leitores e o papel da escola na formação de quem lê.',
        conteudo: 'Às vésperas do Dia Nacional da Alfabetização, comemorado em 14 de novembro, o Jornal da Unesp entrevistou a pesquisadora Maria Mortatti sobre os desafios de ensinar crianças e jovens a ler e escrever no Brasil.\nProfessora titular da Unesp, em Marília, Mortatti é presidente emérita da Associação Brasileira de Alfabetização e recebeu o Prêmio Jabuti de Educação em 2012. Em 2026, a Editora Unesp lançou seis livros dela, cinco deles em segunda edição.\nNa entrevista, a pesquisadora comenta os dados da pesquisa Retratos da Leitura. Em 2024, apenas 47% dos brasileiros eram leitores, contra 50% em 2001 e 52% em 2019. É o menor índice da série comparável, um resultado que ela chamou de "surpreendente e assustador".\nMortatti destaca o papel da escola: entre os leitores, 46% disseram que o interesse pela literatura veio de indicações da escola ou de professores. Para ela, isso mostra que a sala de aula continua sendo um dos principais caminhos para formar leitores.\nA especialista também critica a Política Nacional de Alfabetização, criada por decreto em 2019, pela ênfase no método fônico, e defende que a alfabetização vá além de decifrar letras e sons.\nApesar do cenário difícil, ela cita sinais positivos, como os 760 mil visitantes da Bienal do Livro de São Paulo em 2026 e o MEC Livros, biblioteca digital gratuita com mais de 26 mil títulos.\nFonte: Jornal da Unesp.\nFoto: Jornal da Unesp.',
        dataPublicacao: new Date('2026-11-11'),
        urlImagem: 'https://jornal.unesp.br/wp-content/uploads/2026/11/mortatti-capas-ALTA.jpg-1-1536x910.jpeg',
        urlFonte: 'https://jornal.unesp.br/2026/11/11/maria-mortatti-discute-os-desafios-de-ensinar-a-ler-e-escrever-no-brasil/',
    },
    // 8
    {
        titulo: 'Projeto leva incentivo à leitura para estações de metrô em São Paulo',
        resumo: 'O projeto "Pelos Caminhos da Leitura" vai distribuir cerca de 10 mil gibis da Turma da Mônica em estações de trem e metrô da Grande São Paulo, com mais de 140 atividades gratuitas.',
        conteudo: 'O Instituto Mauricio de Sousa e o Instituto Motiva realizaram, em 12 de novembro, uma ação gratuita de incentivo à leitura na Estação Vila das Belezas, da Linha 5-Lilás do metrô de São Paulo. A atividade aconteceu das 10h às 14h.\nA ação faz parte do projeto "Pelos Caminhos da Leitura", iniciado em outubro de 2026. Ao longo de 12 meses, estão previstas mais de 140 atividades gratuitas em estações de trem e metrô da Grande São Paulo, com a participação de cerca de 360 voluntários.\nA proposta usa personagens conhecidos, como os da Turma da Mônica e o Chico Bento, para despertar o interesse de crianças e famílias pelos livros. Durante o projeto, cerca de 10 mil gibis serão distribuídos.\nA primeira ação aconteceu em 29 de outubro, na Estação da Luz, da Linha 4-Amarela. Naquele dia, 60 voluntários participaram, 205 crianças de escolas municipais visitaram a estação e 2.671 passageiros receberam gibis.\nA escolha das estações não é por acaso: as linhas 4, 5, 8 e 9 recebem mais de dois milhões de passageiros por dia, o que permite levar a leitura a quem talvez não entraria numa livraria ou biblioteca.\nCriado em 1997, o Instituto Mauricio de Sousa vai comemorar 30 anos em 2027. Os gibis são, para muitas crianças brasileiras, o primeiro contato com a leitura por prazer.\nFonte: Instituto Motiva.\nFoto: Estação Vila das Belezas. Wikimedia Commons.',
        dataPublicacao: new Date('2026-11-12'),
        urlImagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Esta%C3%A7%C3%A3o_Vila_das_Belezas_%E2%80%A2_Linha_5_Lil%C3%A1s_%E2%80%A2_Metr%C3%B4_de_S%C3%A3o_Paulo_%E2%80%A2_1.jpg/1280px-Esta%C3%A7%C3%A3o_Vila_das_Belezas_%E2%80%A2_Linha_5_Lil%C3%A1s_%E2%80%A2_Metr%C3%B4_de_S%C3%A3o_Paulo_%E2%80%A2_1.jpg',
        urlFonte: 'https://www.motiva.com.br/noticias/acao-incentivo-leitura-estacao-vila-das-belezas/',
    },
    // 9
    {
        titulo: 'Feira de Santana prepara 15 mil estudantes com aulas de Português',
        resumo: 'A Prefeitura de Feira de Santana fez aulões de Língua Portuguesa e Matemática para preparar os alunos da rede municipal para o SABE 2026, a avaliação da educação baiana.',
        conteudo: 'A Prefeitura de Feira de Santana, na Bahia, realizou entre 10 e 12 de novembro uma série de aulões de revisão de Língua Portuguesa e Matemática para preparar os estudantes da rede municipal para o SABE 2026, o Sistema de Avaliação Baiano da Educação.\nMais de 2 mil alunos participaram presencialmente. Outras escolas acompanharam as aulas por transmissão ao vivo no YouTube, que contou com intérprete de Libras para garantir a acessibilidade.\nCada dia foi dedicado a uma etapa: o 9º ano no dia 10, o 2º ano no dia 11 e o 5º ano no dia 12. Só no último dia, mais de 850 alunos do 5º ano estiveram presentes.\nCerca de 145 escolas municipais participam da avaliação, e a expectativa é que aproximadamente 15 mil estudantes façam as provas, aplicadas entre 24 de novembro e 4 de dezembro.\nOs aulões não foram a única ação. Antes deles, o projeto Sabadou reuniu alunos em seis sábados, em agosto e setembro, com reforço para quem tinha mais dificuldade.\nAvaliações como o SABE ajudam as redes de ensino a identificar o que os estudantes já aprenderam e onde precisam de mais apoio. Em Língua Portuguesa, a prova costuma medir principalmente a leitura e a interpretação de textos.\nFonte: Jornal Grande Bahia.\nFoto: vista de Feira de Santana. Ricardo Patrese/Wikimedia Commons.',
        dataPublicacao: new Date('2026-11-12'),
        urlImagem: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Vista_a%C3%A9rea_da_Catedral_Metropolitana_de_Sant%27Ana_em_Feira_de_Santana%2C_BA_-_por_Ricardo_Patrese_%40oricardopatrese.jpg/1280px-Vista_a%C3%A9rea_da_Catedral_Metropolitana_de_Sant%27Ana_em_Feira_de_Santana%2C_BA_-_por_Ricardo_Patrese_%40oricardopatrese.jpg',
        urlFonte: 'https://jornalgrandebahia.com.br/2026/11/sabe-2026-governo-ronaldo-prepara-15-mil-estudantes-de-feira-de-santana-com-auloes-de-portugues-e-matematica-antes-da-avaliacao-estadual/',
    },
    // 10
    {
        titulo: 'Alunos migrantes sofrem preconceito por causa da maneira como falam',
        resumo: 'Pesquisa da Faculdade de Educação da USP acompanhou estudantes de origem boliviana numa escola de São Paulo e mostrou como o preconceito linguístico afeta a vida escolar.',
        conteudo: 'Uma pesquisa de mestrado da Faculdade de Educação da Universidade de São Paulo (USP) discutiu o preconceito linguístico enfrentado por estudantes migrantes nas escolas. O estudo foi feito pela educadora Talita Zanatta entre 2022 e 2023, numa escola municipal da zona norte de São Paulo.\nA escola recebia alunos de origem boliviana, e a pesquisadora registrou casos de violência verbal e até física contra os estudantes migrantes. Muitos deles misturam o português com o espanhol ou com outras línguas e acabam sendo julgados pela maneira como falam.\nPara enfrentar o problema, foi criado o projeto "Cultura, Histórias e Ação". Durante um ano, 17 estudantes participaram de atividades de escrita criativa e puderam escrever na língua que preferissem.\nO trabalho se apoia no conceito de translinguagem. Segundo essa ideia, não existe um uso "certo" ou "errado" da língua, e sim adaptações de acordo com o contexto e com quem está conversando.\nA conclusão da pesquisadora é que o ensino que aceita apenas uma língua, o chamado ensino monolíngue, acaba sendo atravessado pela xenofobia e, de forma mais escondida, pelo racismo.\nO preconceito linguístico é um tema frequente em provas de Linguagens. Entender que existem variações na forma de falar, sem que uma seja melhor que a outra, ajuda a interpretar textos e a construir argumentos sobre diversidade e respeito.\nFonte: Jornal da USP.\nFoto: Jornal da USP.',
        dataPublicacao: new Date('2025-11-26'),
        urlImagem: 'https://jornal.usp.br/wp-content/uploads/2025/11/20251126_preconceito-linguistico.jpg',
        urlFonte: 'https://jornal.usp.br/diversidade/como-algumas-escolas-mantem-preconceitos-linguisticos-contra-alunos-migrantes/',
    },
    // 11
    {
        titulo: 'Literatura indígena e afro-brasileira ganha espaço em festival literário',
        resumo: 'A 5ª FliSol, em Araraquara, teve uma mesa sobre contação de histórias indígenas e afro-brasileiras com o escritor Daniel Munduruku e a pesquisadora Luana Antunes.',
        conteudo: 'A 5ª edição da FliSol, a Festa Literária da Morada do Sol, aconteceu em Araraquara, no interior de São Paulo, entre 11 e 15 de novembro de 2026, com programação gratuita.\nUm dos destaques foi a mesa "A magia da contação de histórias indígenas e afro-brasileiras", realizada no domingo, 15 de novembro, às 11h, no Teatro Municipal Clodoaldo Medina.\nParticiparam do encontro o escritor Daniel Munduruku, autor de mais de 60 livros, a maioria para o público infantil e infantojuvenil, e Luana Antunes, pós-doutora em Literatura Comparada. A mediação foi de Vanessa Ventura.\nA mesa discutiu como as narrativas indígenas e afro-brasileiras ajudam a preservar memórias, apresentar diferentes realidades e combater a invisibilidade desses grupos na produção literária brasileira.\nO festival foi realizado pelo Instituto Colibri, com o Governo de São Paulo e o Ministério da Cultura, em parceria com a Prefeitura de Araraquara. Instituições como Sesc, Senac, Unesp, Uniara e IFSP apoiaram o evento.\nA valorização da literatura indígena e afro-brasileira também aparece nos vestibulares: listas de leituras obrigatórias, como a da Fuvest, incluem cada vez mais autoras e autores negros e de outros países de língua portuguesa.\nFonte: Araraquara Agora.\nFoto: vista de Araraquara. Wikimedia Commons.',
        dataPublicacao: new Date('2026-11-13'),
        urlImagem: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Vista_de_Araraquara.JPG',
        urlFonte: 'https://araraquaraagora.com/noticia/58047/flisol-2026-literatura-indigena-afro-brasileira-araraquara',
    },
    // 12
    {
        titulo: 'Prova de Linguagens do Enem 2026 apresenta literatura e temas atuais',
        resumo: 'A prova de Linguagens do primeiro dia do Enem 2026 trouxe clássicos como "Menino de Engenho" e "A Paixão Segundo G.H.", além de questões sobre ECA Digital e inteligência artificial.',
        conteudo: 'O primeiro dia do Enem 2026, em 8 de novembro, trouxe uma prova de Linguagens que misturou clássicos da literatura brasileira com temas muito atuais.\nEntre as obras literárias cobradas estavam "Menino de Engenho", de José Lins do Rego, o conto "Seminário dos Ratos", de Lygia Fagundes Telles, e "A Paixão Segundo G.H.", de Clarice Lispector. Este último livro também está na lista de leituras obrigatórias da Fuvest 2027.\nOs temas atuais apareceram em questões sobre o ECA Digital, que trata da proteção de crianças e adolescentes na internet, em charges sobre inteligência artificial e num infográfico sobre a Lei Rouanet, de incentivo à cultura.\nA prova repetiu um formato adotado em 2025: um mesmo texto servindo de base para um bloco de cinco questões. Isso exige leitura atenta e capacidade de voltar ao texto várias vezes.\nNas línguas estrangeiras, a prova de espanhol trouxe o poema "El Miedo", do uruguaio Eduardo Galeano, e a de inglês teve um texto sobre o voto e um trecho da escritora norte-americana Alice Walker.\nPara os professores ouvidos pela reportagem, a prova reforçou que interpretar textos de diferentes gêneros, como poemas, charges e infográficos, continua sendo a habilidade mais importante da área.\nFonte: CNN Brasil.\nFoto: Unsplash.',
        dataPublicacao: new Date('2026-11-08'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/enem-2026-linguagens.webp',
        urlFonte: 'https://www.cnnbrasil.com.br/educacao/enem-2026-prova-de-linguagens-tem-classicos-literarios-ia-e-temas-sociais/',
    },
    // 13
    {
        titulo: 'Estudo aponta aumento no número de estudantes que leem livros',
        resumo: 'Pesquisa com 264 escolas brasileiras comparou 2022 e 2026 e encontrou mais alunos terminando livros por vontade própria e lendo obras de Machado de Assis, Graciliano Ramos e Kafka.',
        conteudo: 'Um estudo da empresa de educação Árvore, feito em 264 escolas brasileiras, comparou os hábitos de leitura dos estudantes em 2022 e em 2026 e encontrou mudanças positivas.\nEntre os alunos que leram, a porcentagem dos que terminaram pelo menos um livro por vontade própria no primeiro semestre subiu de 21,5% para 35,1%. A taxa de conclusão de livros longos, com mais de 200 páginas, também cresceu, de 27% para 31%.\nO tempo médio dedicado à leitura nas escolas aumentou de 143 para 158 minutos no período analisado.\nOs títulos mais lidos também mudaram. Em 2022, a lista era dominada por quadrinhos e livros infantojuvenis, como Turma da Mônica e Minecraft. Em 2026, aparecem autores como Franz Kafka, Machado de Assis, Graciliano Ramos e George Orwell.\nO único indicador que caiu foi a duração média de cada sessão de leitura, que passou de 7,5 para 6 minutos. Ou seja, os estudantes estão lendo mais, mas em momentos mais curtos.\nO resultado mostra a importância dos projetos de leitura nas escolas, especialmente num momento em que pesquisas nacionais, como a Retratos da Leitura, apontam queda no número de leitores no país.\nFonte: CNN Brasil.\nFoto: Pexels.',
        dataPublicacao: new Date('2026-10-16'),
        urlImagem: 'https://images.pexels.com/photos/13061433/pexels-photo-13061433.jpeg?auto=compress&w=1200',
        urlFonte: 'https://www.cnnbrasil.com.br/educacao/numero-de-estudantes-que-nao-tinham-lido-nenhum-livro-caiu-25-em-2026/',
    },
    // 14
    {
        titulo: 'Bienal do Livro de São Paulo registra público recorde',
        resumo: 'A 28ª Bienal Internacional do Livro de São Paulo recebeu cerca de 760 mil visitantes, um recorde, num momento em que as pesquisas mostram queda no número de leitores.',
        conteudo: 'A 28ª Bienal Internacional do Livro de São Paulo, realizada de 4 a 13 de setembro no Distrito Anhembi, terminou com um recorde de público: cerca de 760 mil visitantes.\nO resultado chama a atenção porque acontece num momento difícil para a leitura no país. Segundo a 6ª edição da pesquisa Retratos da Leitura, de 2024, só 47% dos brasileiros são leitores, cerca de 93,4 milhões de pessoas. Em 2007, eram 55%.\nA pesquisa também mostra que diminuiu o número de pessoas que dizem gostar muito de ler, de 31% em 2019 para 26% em 2024. Já os que dizem não gostar de ler subiram de 22% para 29%.\nOs principais motivos apontados para não ler são a falta de tempo (46%), o cansaço (15%), a preferência por outras atividades (13%) e o preço dos livros (12%).\nAo mesmo tempo, a leitura digital cresce: dados da Nielsen BookData indicam que cerca de 94 milhões de brasileiros leem em dispositivos eletrônicos, principalmente no celular.\nPara o escritor Edson Gabriel Garcia, a Bienal é "um evento, um espetáculo", mas formar leitores é um processo lento e contínuo, que depende da escola, das bibliotecas e da família.\nFonte: Assembleia Legislativa de São Paulo (Alesp).\nFoto: Unsplash.',
        dataPublicacao: new Date('2026-09-15'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/bienal-livro-sp-2026.webp',
        urlFonte: 'https://www.al.sp.gov.br/noticia/?id=515047',
    },
    // 15
    {
        titulo: 'Escritores destacam a importância dos professores na formação de leitores',
        resumo: 'A Prefeitura de São Paulo levou mais de 50 mil alunos à Bienal do Livro, cada um com R$ 100 para comprar livros, e promoveu encontros entre escritores e professores.',
        conteudo: 'A Secretaria Municipal de Educação de São Paulo levou mais de 50 mil estudantes da rede municipal à 28ª Bienal Internacional do Livro, nos dias 4, 8, 9, 10 e 11 de setembro de 2026.\nCada estudante recebeu um vale de R$ 100 para comprar livros na feira. Para levar todos os alunos, a secretaria disponibilizou mais de 800 ônibus. As escolas também fizeram atividades pedagógicas antes e depois da visita.\nDurante a Bienal, escritores participaram de encontros com professores da rede, incluindo os que trabalham nas Salas de Leitura das escolas. Estiveram presentes os autores Jessé Andarilho, Sergio Vaz e Marcelino Freire.\nNos encontros, os escritores destacaram o papel dos educadores na apresentação de obras literárias e no desenvolvimento do gosto pela leitura. Marcelino Freire lembrou de uma professora da escola pública como uma das pessoas que marcaram sua trajetória.\nA iniciativa reforçou a importância das bibliotecas escolares e dos projetos de leitura na educação, especialmente para estudantes que não têm livros em casa.\nO dado conversa com a pesquisa Retratos da Leitura: 46% dos leitores brasileiros dizem que o interesse pela literatura veio de indicações da escola ou de professores.\nFonte: Secretaria Municipal de Educação de São Paulo.\nFoto: Unsplash.',
        dataPublicacao: new Date('2026-09-10'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/formacao-de-leitores.webp',
        urlFonte: 'https://educacao.sme.prefeitura.sp.gov.br/noticias/escritores-destacam-papel-dos-professores-na-formacao-de-leitores/',
    },
    // 16 (nova)
    {
        titulo: 'Primeira fase da Fuvest 2027 cobra todas as obras escritas por mulheres',
        resumo: 'A primeira fase da Fuvest 2027, aplicada em 1º de novembro, teve 80 questões e cobrou as nove leituras obrigatórias, todas de autoras brasileiras, portuguesas e moçambicanas.',
        conteudo: 'A primeira fase do vestibular da Fuvest 2027, que seleciona estudantes para a Universidade de São Paulo (USP), foi aplicada em 1º de novembro de 2026. A prova teve 80 questões de múltipla escolha e cinco horas de duração.\nO número de questões foi reduzido em relação aos anos anteriores, quando a primeira fase tinha 90 perguntas.\nUm dos destaques foi a literatura: a prova cobrou as nove obras da lista de leituras obrigatórias, todas escritas por mulheres. A lista reúne autoras brasileiras, portuguesas e moçambicanas.\nEntre os livros que apareceram na prova estão "Opúsculo Humanitário", de Nísia Floresta, "A Paixão Segundo G.H.", de Clarice Lispector, e "Balada de Amor ao Vento", da moçambicana Paulina Chiziane.\nA lista completa também inclui "Nebulosas", de Narcisa Amália, "Memórias de Martha", de Julia Lopes de Almeida, "Caminho de Pedras", de Rachel de Queiroz, "Geografia", de Sophia de Mello Breyner Andresen, "Canção para Ninar Menino Grande", de Conceição Evaristo, e "A Visão das Plantas", de Djaimilia Pereira de Almeida.\nOs candidatos aprovados fazem a segunda fase nos dias 6 e 7 de dezembro de 2026. Para quem vai prestar a Fuvest nos próximos anos, a dica é ler as obras com antecedência e prestar atenção ao contexto histórico de cada autora.\nFonte: Quero Bolsa.\nFoto: Cecília Bastos/USP Imagens.',
        dataPublicacao: new Date('2026-11-01'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/fuvest-2027-autoras.webp',
        urlFonte: 'https://querobolsa.com.br/revista/fuvest-2027-obras-obrigatorias-primeira-fase',
    },
    // 17 (nova)
    {
        titulo: 'Professor de Parintins vence olimpíada nacional para professores de Português',
        resumo: 'O professor Claudisson, de uma escola estadual de Parintins (AM), venceu na Região Norte a categoria Biografia da Olimpíada para Professores de Língua Portuguesa.',
        conteudo: 'O professor Claudisson, da Escola Estadual Caetano Mendonça, em Parintins, no Amazonas, venceu na Região Norte a categoria Biografia da 8ª Olimpíada para Professores de Língua Portuguesa (OPLP). Parintins fica a 369 quilômetros de Manaus.\nA olimpíada é realizada pelo Ministério da Educação (MEC), com apoio da Universidade Federal do Piauí (UFPI), por meio do seu Centro de Educação Aberta e a Distância (Cead).\nNa competição, os professores trabalham com seus alunos a produção de textos. Em 2026, o tema foi "O lugar onde vivo". O texto final de uma estudante da turma do professor garantiu a vitória.\nTreze professores de 11 escolas estaduais do Amazonas se classificaram para a etapa nacional. O resultado foi divulgado pelo MEC em 18 de novembro.\nA premiação será em 15 de dezembro, na sede do MEC, em Brasília. Os vencedores recebem uma placa e um material impresso das Trilhas Pedagógicas, além de uma missão pedagógica internacional a um país da Comunidade dos Países de Língua Portuguesa (CPLP).\nA conquista mostra que o trabalho com escrita em sala de aula pode ganhar reconhecimento nacional, mesmo em cidades distantes dos grandes centros.\nFonte: Segundo a Segundo.\nFoto: Divulgação (rosto borrado).',
        dataPublicacao: new Date('2026-11-28'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/olimpiada-professores.webp',
        urlFonte: 'https://segundoasegundo.com.br/2026/11/professor-de-parintins-vence-olimpiada-nacional-de-portugues/',
    },
    // 18 (nova)
    {
        titulo: 'Professora e aluna de Rondônia são premiadas com crônica em olimpíada nacional',
        resumo: 'Uma professora de Castanheiras (RO) e sua aluna do 7º ano venceram na categoria Crônica da Olimpíada para Professores de Língua Portuguesa, que voltou a ser realizada em 2026.',
        conteudo: 'A professora Girlene, de Castanheiras, em Rondônia, venceu na categoria Crônica da Olimpíada para Professores de Língua Portuguesa, representando a Região Norte. Uma aluna do 7º ano da Escola Municipal de Ensino Fundamental Vasco da Gama também foi premiada junto com ela.\nA edição de 2026 marcou a volta da olimpíada, que estava suspensa desde 2021. Ao todo, foram 7.178 inscrições de professores da rede pública dos 26 estados brasileiros.\nForam escolhidos 20 vencedores, cinco em cada uma das quatro categorias: Poema, Crônica, Biografia e Artigo de Opinião. O resultado oficial foi divulgado pelo Ministério da Educação em 18 de novembro.\nA cerimônia de premiação será em 15 de dezembro de 2026, na sede do MEC, em Brasília. Os medalhistas de ouro terão direito a uma missão pedagógica internacional, prevista para 2027.\nA crônica é um gênero curto, geralmente inspirado em fatos do dia a dia, que mistura observação e reflexão. É um dos gêneros que mais aparecem nas provas de Linguagens do Enem e dos vestibulares.\nFonte: Extra de Rondônia.\nFoto: Extra de Rondônia (rostos e nome borrados).',
        dataPublicacao: new Date('2026-11-29'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/cronica-castanheiras.webp',
        urlFonte: 'https://extraderondonia.com.br/2026/11/29/professora-e-estudante-de-castanheiras-ro-conquistam-premio-nacional-na-olimpiada-de-lingua-portuguesa/',
    },
    // 19 (nova)
    {
        titulo: 'Adélia Prado e José Eduardo Agualusa estão entre os finalistas do Prêmio Oceanos',
        resumo: 'O Prêmio Oceanos 2026 anunciou 12 finalistas de Angola, Brasil, Moçambique e Portugal, escolhidos entre 3.086 inscrições. Os vencedores serão conhecidos em 11 de dezembro.',
        conteudo: 'O Prêmio Oceanos 2026, um dos mais importantes da literatura em língua portuguesa, anunciou seus 12 finalistas: seis na categoria prosa e seis na categoria poesia.\nOs finalistas foram escolhidos entre 3.086 inscrições, de autores de 13 nacionalidades. Na lista final, há escritores de Angola, do Brasil, de Moçambique e de Portugal.\nEntre os nomes mais conhecidos estão a poeta mineira Adélia Prado, finalista com "O jardim das oliveiras", e o escritor angolano José Eduardo Agualusa, que concorre na prosa com o romance "Tudo sobre Deus".\nO anúncio aconteceu na noite de 28 de outubro, num evento em São Paulo, no Teatro YouTube, em parceria com a Estante Virtual.\nOs vencedores das duas categorias serão anunciados em 11 de dezembro, no teatro do Itaú Cultural, em São Paulo. Cada vencedor recebe R$ 150 mil.\nPrêmios como o Oceanos ajudam a aproximar os leitores brasileiros de autores de outros países que falam português, algo que também aparece cada vez mais nas listas de leitura dos vestibulares.\nFonte: PublishNews.\nFoto: PublishNews (rostos borrados).',
        dataPublicacao: new Date('2026-10-29'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/premio-oceanos.webp',
        urlFonte: 'https://www.publishnews.com.br/materias/2026/10/29/adelia-prado-e-jose-eduardo-agualusa-entre-os-finalistas-do-premio-oceanos-2026/',
    },
    // 20 (nova)
    {
        titulo: 'Feira do Livro de Porto Alegre reúne lançamentos e sessões de autógrafos gratuitas',
        resumo: 'A 72ª Feira do Livro de Porto Alegre ocupou a Praça da Alfândega até 15 de novembro, com entrada gratuita e lançamentos de autores como Assis Brasil e Hamilton Vaz Pereira.',
        conteudo: 'A 72ª Feira do Livro de Porto Alegre aconteceu de 30 de outubro a 15 de novembro de 2026, na Praça da Alfândega, no centro da capital gaúcha. A entrada foi gratuita, das 10h às 20h.\nO tema desta edição foi "Essência que faz histórias", e a patrona da feira foi a escritora Heloisa Pires Lima.\nA programação teve muitos lançamentos. O dramaturgo Hamilton Vaz Pereira lançou "De letra: livro de folhas soltas", sua primeira obra de ficção. Maria Helena Weber apresentou o romance "Entre marés".\nO escritor Assis Brasil celebrou os 50 anos do romance "Um quarto de légua em quadro", e o senador Paulo Paim autografou o livro "Política com Alma", com distribuição gratuita de exemplares.\nSegundo os organizadores, a expectativa era receber mais de 1,5 milhão de visitantes ao longo dos 17 dias. A feira é considerada um dos maiores eventos literários a céu aberto da América Latina.\nFeiras de livros gratuitas e em espaços públicos são importantes para aproximar a leitura de quem normalmente não frequenta livrarias.\nFonte: Brasil de Fato.\nFoto: Carla Reginato/CRL (rostos borrados).',
        dataPublicacao: new Date('2026-11-06'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/feira-livro-porto-alegre.webp',
        urlFonte: 'https://www.brasildefato.com.br/2026/11/06/feira-do-livro-de-porto-alegre-reune-diversidade-de-lancamentos-com-obras-de-hamilton-vaz-pereira-assis-brasil-e-paulo-paim/',
    },
    // 21 (nova)
    {
        titulo: 'Unicamp 2027: primeira fase cobra seis obras e tem a menor abstenção em 16 anos',
        resumo: 'A primeira fase do vestibular da Unicamp foi aplicada em 18 de outubro, em 39 cidades, com 72 questões. A literatura cobrou obras de Machado de Assis, Conceição Evaristo e Chimamanda Ngozi Adichie.',
        conteudo: 'A primeira fase do vestibular da Unicamp 2027 foi aplicada em 18 de outubro de 2026, em 39 cidades brasileiras. A prova teve 72 questões de múltipla escolha e cinco horas de duração.\nSegundo a Comvest, comissão responsável pelo vestibular, a abstenção foi de 6,38%, a menor dos últimos 16 anos. No ano anterior, o índice tinha sido de 6,45%.\nNa literatura, seis das nove obras obrigatórias apareceram na prova, com autores como Machado de Assis, Lima Barreto, José Paulo Paes, Conceição Evaristo, a nigeriana Chimamanda Ngozi Adichie e o colombiano Gabriel García Márquez.\nA prova também abordou temas atuais, como desinformação, inteligência artificial, a política indigenista durante a ditadura e a cultura indígena.\nA lista de convocados para a segunda fase foi divulgada em 23 de novembro, e as provas da segunda etapa estão marcadas para 29 e 30 de novembro de 2026.\nAssim como no Enem, a interpretação de textos e o conhecimento das obras obrigatórias fazem muita diferença na nota final.\nFonte: Quero Bolsa.\nFoto: Quero Bolsa.',
        dataPublicacao: new Date('2026-10-18'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/unicamp-2027.webp',
        urlFonte: 'https://querobolsa.com.br/revista/unicamp-2027-o-que-caiu-na-prova-da-1a-fase',
    },
    // 22 (nova)
    {
        titulo: 'Prêmio LeYa tem recorde de inscritos, mas júri decide não escolher vencedor',
        resumo: 'O júri do Prêmio LeYa 2026, de 50 mil euros, decidiu por unanimidade não premiar nenhum dos 1.684 romances inscritos. O Brasil teve o maior número de candidatos.',
        conteudo: 'O júri do Prêmio LeYa 2026 decidiu, por unanimidade, não premiar nenhum dos 1.684 textos inscritos nesta edição, mesmo com o número recorde de participantes.\nO prêmio, criado em 2008 pelo grupo editorial LeYa, oferece 50 mil euros a um romance inédito escrito em língua portuguesa. Esta é a quarta vez que a premiação fica sem vencedor. Isso já tinha acontecido em 2010, 2016 e 2019.\nO Brasil foi o país com mais candidatos, 1.032, seguido de Portugal, com 548.\nO júri foi formado por Manuel Alegre, José Carlos Seabra Pereira, Isabel Lucas, Lourenço do Rosário, Ana Paula Tavares e Josélia Aguiar.\nNo ano passado, o vencedor foi o romance "A sombra das árvores no inverno", de Carla Pais.\nA decisão gerou debate sobre os critérios de qualidade na literatura e mostra que, num prêmio desse tamanho, o júri prefere não premiar a escolher uma obra que não considera à altura.\nFonte: Estado de Minas.\nFoto: Agência Brasil (rosto borrado).',
        dataPublicacao: new Date('2026-11-27'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/premio-leya.webp',
        urlFonte: 'https://www.em.com.br/cultura/2026/11/7545510-premio-de-literatura-bate-recorde-de-inscritos-mas-nao-escolhe-vencedor-por-falta-de-qualidade-nos-textos.html',
    },
    // 23 (nova)
    {
        titulo: 'Olimpíada de Português reúne mais de 1 milhão de estudantes em 2026',
        resumo: 'A 4ª Olimpíada de Português teve mais de 1 milhão de participantes, um crescimento de cerca de 40% em relação ao ano anterior. Os resultados saíram em novembro.',
        conteudo: 'A 4ª edição da Olimpíada de Português (OP 2026) reuniu mais de 1 milhão de estudantes de todo o Brasil, segundo a organização. O número representa um crescimento de aproximadamente 40% em relação ao ano anterior.\nOs resultados foram divulgados em 4 de novembro de 2026 no site oficial da competição.\nA olimpíada é aberta a estudantes de escolas públicas e privadas e tem duas modalidades: a OP, para os anos finais do Ensino Fundamental (6º ao 9º ano) e o Ensino Médio, e a OP bê-á-bá, para os anos iniciais do Fundamental.\nSomando todas as edições, a organização informa mais de 1,5 milhão de alunos participantes e mais de 7 mil escolas, em todos os estados do país.\nA competição é organizada pelo Instituto Philotimia. As provas avaliam leitura, interpretação de textos e conhecimentos da língua portuguesa.\nOlimpíadas do conhecimento são uma boa forma de treinar para o Enem e os vestibulares, porque trabalham as mesmas habilidades de leitura e interpretação.\nFonte: Olimpíada de Português.\nFoto: ilustração da Olimpíada de Português.',
        dataPublicacao: new Date('2026-11-04'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/olimpiada-portugues-estudantes.webp',
        urlFonte: 'https://olimpiadadeportugues.org/',
    },
    // 24 (nova)
    {
        titulo: 'Inep divulga o gabarito oficial do Enem 2026; notas saem em janeiro',
        resumo: 'O gabarito oficial dos dois dias do Enem 2026 foi publicado em 18 de novembro. Uma questão foi anulada, e o resultado individual sai em 18 de janeiro de 2027.',
        conteudo: 'O Inep divulgou na quarta-feira, 18 de novembro, o gabarito oficial do Enem 2026. Diferente de 2025, os gabaritos do primeiro e do segundo dia de prova foram publicados ao mesmo tempo.\nAo todo, a prova teve 180 questões objetivas. Para conferir as respostas, o participante precisa saber a cor do seu caderno de questões. Os gabaritos e os cadernos em PDF estão disponíveis na página de Provas e Gabaritos do Inep.\nUma questão, a de número 153 do caderno amarelo, foi anulada por erro de elaboração.\nO resultado individual será divulgado em 18 de janeiro de 2027, na Página do Participante, com acesso pela conta Gov.br. As notas podem ser usadas no Sisu, no Prouni e no Fies.\nÉ importante lembrar que a nota não é apenas o número de acertos. O Enem usa a Teoria de Resposta ao Item (TRI), que leva em conta a dificuldade de cada questão e a coerência das respostas do candidato.\nPor isso, duas pessoas com o mesmo número de acertos podem ter notas diferentes. Quem acerta as questões fáceis e erra as difíceis costuma ter uma nota maior do que quem faz o contrário.\nFonte: Quero Bolsa.\nFoto: Quero Bolsa.',
        dataPublicacao: new Date('2026-11-18'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/gabarito-enem-2026.webp',
        urlFonte: 'https://querobolsa.com.br/revista/gabarito-oficial-do-enem-2026-divulgado',
    },
    // 25 (nova)
    {
        titulo: 'Prêmio São Paulo de Literatura anuncia os 20 finalistas de 2026',
        resumo: 'O Prêmio São Paulo de Literatura divulgou os finalistas da 19ª edição, com nomes como Eliana Alves Cruz, Milton Hatoum e Cristovão Tezza. Cada vencedor leva R$ 200 mil.',
        conteudo: 'O Governo de São Paulo, por meio da Secretaria da Cultura, Economia e Indústria Criativas, divulgou os 20 finalistas da 19ª edição do Prêmio São Paulo de Literatura.\nOs finalistas estão divididos em duas categorias, com dez livros cada: Melhor Romance do Ano de 2025 e Melhor Romance de Estreia de 2025.\nEntre os finalistas da categoria principal estão "Meridiana", de Eliana Alves Cruz, que já venceu a categoria Romance Literário do Prêmio Jabuti 2026, "Visita ao pai", de Cristovão Tezza, e "Dança de enganos", de Milton Hatoum.\nCada vencedor receberá R$ 200 mil, um dos maiores valores entre os prêmios literários do Brasil. A cerimônia será em 15 de dezembro, na Biblioteca Parque Villa-Lobos, em São Paulo.\nCriado em 2008, o prêmio reconhece romances publicados no ano anterior e tem uma categoria especial para autores estreantes, o que ajuda a revelar novos nomes da literatura brasileira.\nFonte: Prêmio São Paulo de Literatura.\nFoto: Prêmio São Paulo de Literatura.',
        dataPublicacao: new Date('2026-11-17'),
        urlImagem: 'https://raw.githubusercontent.com/ferrnd/portal-lingua-portuguesa/main/public/noticias/premio-sao-paulo-literatura.webp',
        urlFonte: 'https://www.premiosaopaulodeliteratura.org.br/noticia/premio-sao-paulo-de-literatura-2026-divulga-finalistas-da-19-edicao',
    },
];

const videos = [
    // Vídeo 1
    {
        titulo: '10 Curiosidades sobre a Língua Portuguesa',
        descricao: 'Dez curiosidades sobre a língua portuguesa, da origem comum com o galego às vogais nasais, ao infinitivo pessoal e aos mais de 270 milhões de falantes no mundo.',
        youtubeId: 'sNAl1krkVJI',
    },
    // Vídeo 2
    {
        titulo: 'Os 10 erros mais comuns na Língua Portuguesa [Prof. Noslen]',
        descricao: 'O Professor Noslen explica dez erros comuns, como "onde" e "aonde", "haja" e "aja", crase antes de dias da semana e o uso impessoal de "fazer" e "haver".',
        youtubeId: 'tTfkk4-40No',
    },
    // Vídeo 3
    {
        titulo: 'As 10 palavras que quase todo mundo pronuncia errado',
        descricao: 'A professora Lara Brenner corrige a pronúncia de dez palavras ditas de forma errada no dia a dia, como "subsídio", "asterisco", "reivindicar", "gratuito" e "sobrancelha".',
        youtubeId: 'AnF6CMvreoI',
    },
    // Vídeo 4
    {
        titulo: 'Como o LATIM evoluiu para o PORTUGUÊS? | História da Língua Portuguesa',
        descricao: 'Como o latim vulgar, falado pelo povo, deu origem ao galego-português e depois ao português, com exemplos de palavras que mudaram ao longo do tempo, como "pluvia", que virou "chuva".',
        youtubeId: 'CB0gqy-OcMA',
    },
    // Vídeo 5
    {
        titulo: 'AS 10 PALAVRAS MAIS DIFÍCEIS DO PORTUGUÊS',
        descricao: 'O professor Pablo Jamilk ensina a pronunciar dez das palavras mais longas e difíceis do português, como "otorrinolaringologista" e "anticonstitucionalissimamente", dividindo-as em partes.',
        youtubeId: 'f1yv2vJxZrg',
    },
    // Vídeo 6
    {
        titulo: 'Uso da Vírgula! Com Prof. Noslen!',
        descricao: 'O Professor Noslen mostra que a vírgula não marca a respiração, apresenta as principais regras de uso e os casos em que ela nunca deve aparecer, como entre o sujeito e o verbo.',
        youtubeId: '-uUtlvKifiY',
    },
    // Vídeo 7
    {
        titulo: 'COORDENAÇÃO e SUBORDINAÇÃO: Aula COMPLETA de PERÍODO COMPOSTO',
        descricao: 'O Professor Noslen explica o período composto e a diferença entre orações coordenadas, que são independentes, e subordinadas, que dependem uma da outra, com exercícios resolvidos.',
        youtubeId: 'QYP0G1sBOz8',
    },
    // Vídeo 8
    {
        titulo: 'ACENTUAÇÃO: OXÍTONAS, PAROXÍTONAS e PROPAROXÍTONAS || Português do Zero',
        descricao: 'As regras de acentuação gráfica a partir da sílaba tônica: oxítonas, paroxítonas, proparoxítonas, monossílabos tônicos, ditongos abertos e hiatos.',
        youtubeId: 'vmKggNWVvtU',
    },
    // Vídeo 9
    {
        titulo: 'Concordância Verbal - Gramática - Português - ENEM',
        descricao: 'Videoaula do MundoEdu que explica as principais regras de concordância verbal, com exemplos voltados para o ENEM.',
        youtubeId: 'IX2deQt5GBc',
    },
    // Vídeo 10
    {
        titulo: 'Método INFALÍVEL pra saber QUANDO usar a CRASE | Professor Noslen',
        descricao: 'O Professor Noslen ensina quando usar a crase: locuções femininas, as palavras "casa" e "terra", nomes de cidades com o truque do "volto da" e os casos em que ela é opcional.',
        youtubeId: 'aS-ZDEQTK5M',
    },
    // Vídeo 11
    {
        titulo: 'COMO AUMENTAR RÁPIDO SEU VOCABULÁRIO com 1 exercício simples (e usar no dia a dia)',
        descricao: 'Lara Brenner ensina um exercício em três passos para aumentar o vocabulário: procurar a palavra nova no dicionário, criar uma frase com ela e usá-la na primeira oportunidade.',
        youtubeId: 'VtMGkOjebxw',
    },
    // Vídeo 12
    {
        titulo: 'A Influência do Árabe no Português',
        descricao: 'A influência do árabe no português, herança da presença moura na Península Ibérica, em palavras como "algodão", "açúcar", "azeite" e "almofada".',
        youtubeId: 'AAqc1rBniD0',
    },
    // Vídeo 13
    {
        titulo: 'Qual é o som da letra H?',
        descricao: 'A letra H nem sempre é muda: o vídeo explica quando ela não tem som, quando aparece em palavras estrangeiras e como forma os dígrafos "ch", "nh" e "lh".',
        youtubeId: 'EgSIWzrUeps',
    },
    // Vídeo 14
    {
        titulo: 'Por que o plural de “pão” é “pães” e de “grão” é “grãos”? Professor Noslen',
        descricao: 'O Professor Noslen explica por que não existe uma regra única para o plural das palavras terminadas em "-ão" e mostra palavras com mais de um plural aceito, como "anão".',
        youtubeId: 'q-hnLRqG_jk',
    },
    // Vídeo 15
    {
        titulo: '15 palavras que parecem erradas, mas estão certas',
        descricao: 'Lara Brenner apresenta 15 palavras que parecem erradas mas estão certas, como "recorde", "disenteria", "rubrica", "gratuito" e "cateter", explicando a forma correta de cada uma.',
        youtubeId: 'ddj8KbfpwZo',
    },
    // Vídeo 16
    {
        titulo: 'Uso básico da crase [Professor Noslen]',
        descricao: 'O Professor Noslen explica de forma curta e direta o que é a crase: a junção da preposição "a" com o artigo "a", e como descobrir quando ela aparece.',
        youtubeId: 'vyYgeAPb9nE',
    },
];

const questoes = [
    // Questão 1
    {
        enunciado: 'Leia o trecho: "O ônibus lotado seguia devagar, e a cidade, indiferente, engolia seus passageiros como quem não sente o gosto do que come." As figuras de linguagem predominantes nesse trecho são, respectivamente:',
        alternativas: [
            'personificação e comparação.',
            'metáfora e antítese.',
            'hipérbole e eufemismo.',
            'ironia e paradoxo.',
            'metonímia e pleonasmo.',
        ],
        respostaCorreta: 'A',
        explicacao: 'Atribuir à cidade ações e sentimentos humanos (ser indiferente, engolir) é personificação (prosopopeia). A expressão "como quem não sente o gosto do que come" introduz um termo comparativo explícito ("como"), caracterizando uma comparação.',
    },
    // Questão 2
    {
        enunciado: '(UERJ - 2016/1) “Todo abacate é verde. O incrível Hulk é verde. O incrível Hulk é um abacate.”\n\nTodo argumento pode se tornar um sofisma: um raciocínio errado ou inadequado que nos leva a conclusões falsas ou improcedentes.\n\nO último parágrafo do texto é um exemplo de sofisma, considerando que, da constatação de que todo abacate é verde, não se pode deduzir que só os abacates têm cor verde.\n\nEsse é o tipo de sofisma que adota o seguinte procedimento:',
        alternativas: [
            'enumeração incorreta',
            'generalização indevida',
            'representação imprecisa',
            'exemplificação inconsistente',
            'inversão indevida da relação lógica',
        ],
        respostaCorreta: 'B',
        explicacao: 'No caso de generalização indevida, chega-se a uma conclusão geral precipitada a partir de uma situação particular, cuja amostra analisada é muito pequena não sendo possível sustentar uma generalização.\n\nNo exemplo acima ocorreu isso, o que gerou um erro de lógica, uma vez que a generalização criada não pode ser utilizada em todos os casos possíveis.',
    },
    // Questão 3
    {
        enunciado: 'Assinale a alternativa em que a regência verbal está de acordo com a norma-padrão.',
        alternativas: [
            'Assisti ao filme que você recomendou.',
            'Prefiro mais estudar de manhã do que à noite.',
            'Ele namora com a minha prima há dois anos.',
            'Esqueci do caderno na sala de aula.',
            'Obedeça o regulamento da escola.',
        ],
        respostaCorreta: 'A',
        explicacao: 'No sentido de "ver", o verbo assistir pede a preposição "a" (assistir a algo). Nas outras: "preferir" não aceita "mais" nem "do que" (prefiro uma coisa a outra); "namorar" não pede preposição (namorar alguém); "esquecer" sem pronome não pede "de" (esqueci o caderno); e "obedecer" pede a preposição "a" (obedeça ao regulamento).',
    },
    // Questão 4
    {
        enunciado: '(UEA - 2017) Leia o trecho de Quincas Borba, de Machado de Assis:\n\nE enquanto uma chora, outra ri; é a lei do mundo, meu rico senhor; é a perfeição universal. Tudo chorando seria monótono, tudo rindo cansativo; mas uma boa distribuição de lágrimas e polcas1, soluços e sarabandas2, acaba por trazer à alma do mundo a variedade necessária, e faz-se o equilíbrio da vida.\n\n(Quincas Borba, 1992.)\n\n1 polca: tipo de dança.\n\n2 sarabanda: tipo de dança.\n\nDe acordo com o narrador,',
        alternativas: [
            'os erros do passado não afetam o presente.',
            'a existência é marcada por antagonismos.',
            'a sabedoria está em perseguir a felicidade.',
            'cada instante vivido deve ser festejado.',
            'os momentos felizes são mais raros que os tristes.',
        ],
        respostaCorreta: 'D',
        explicacao: 'A partir da leitura do trecho de Quincas Borba, fica claro que a vida é marcada por diferentes antagonismos ou oposições (chora e ri), e isso é o que denota seu equilíbrio.',
    },
    // Questão 5
    {
        enunciado: 'Assinale a alternativa em que a vírgula está empregada de acordo com a norma-padrão.',
        alternativas: [
            'Os alunos que estudaram, foram aprovados, os outros, não.',
            'Quando chegou a noite a cidade, finalmente, silenciou.',
            'O professor explicou, que a prova seria adiada.',
            'Maria, e João, saíram cedo da escola.',
            'Machado de Assis, autor de "Dom Casmurro", é considerado o maior nome do Realismo brasileiro.',
        ],
        respostaCorreta: 'E',
        explicacao: 'A expressão "autor de Dom Casmurro" é um aposto explicativo e deve vir isolada por vírgulas. Nas demais alternativas há erros: vírgula entre verbo e complemento (C), vírgula separando sujeito composto ligado por "e" (D), ausência de vírgula após a oração adverbial deslocada (B) e pontuação inadequada (A).',
    },
    // Questão 6
    {
        enunciado: '(Enem - 2013)\n\nAdolescentes: mais altos, gordos e preguiçosos\n\nA oferta de produtos industrializados e a falta de tempo têm sua parcela de responsabilidade no aumento da silhueta dos jovens. “Os nossos hábitos alimentares, de modo geral, mudaram muito”, observa Vivian Ellinger, presidente da Sociedade Brasileira de Endocrinologia e Metabologia (SBEM), no Rio de Janeiro. Pesquisas mostram que, aqui no Brasil, estamos exagerando no sal e no açúcar, além de tomar pouco leite e comer menos frutas e feijão.\n\nOutro pecado, velho conhecido de quem exibe excesso de gordura por causa da gula, surge como marca da nova geração: a preguiça. “Cem por cento das meninas que participam do Programa não praticavam nenhum esporte”, revela a psicóloga Cristina Freire, que monitora o desenvolvimento emocional das voluntárias.\n\nVocê provavelmente já sabe quais são as consequências de uma rotina sedentária e cheia de gordura. “E não é novidade que os obesos têm uma sobrevida menor”, acredita Claudia Cozer, endocrinologista da Associação Brasileira para o Estudo da Obesidade e da Síndrome Metabólica. Mas, se há cinco anos os estudos projetavam um futuro sombrio para os jovens, no cenário atual as doenças que viriam na velhice já são parte da rotina deles. “Os adolescentes já estão sofrendo com hipertensão e diabete”, exemplifica Claudia.\n\nDESGUALDO, P. Revista Saúde. Disponível em: http://saude.abril.com.br. Acesso em: 28 jul. 2012 (adaptado).\n\nSobre a relação entre os hábitos da população adolescente e as suas condições de saúde, as informações apresentadas no texto indicam que',
        alternativas: [
            'a falta de atividade física somada a uma alimentação nutricionalmente desequilibrada constituem fatores relacionados ao aparecimento de doenças crônicas entre os adolescentes.',
            'a diminuição do consumo de alimentos fontes de carboidratos combinada com um maior consumo de alimentos ricos em proteínas contribuíram para o aumento da obesidade entre os adolescentes.',
            'a maior participação dos alimentos industrializados e gordurosos na dieta da população adolescente tem tornado escasso o consumo de sais e açúcares, o que prejudica o equilíbrio metabólico.',
            'a ocorrência de casos de hipertensão e diabetes entre os adolescentes advém das condições de alimentação, enquanto que na população adulta os fatores hereditários são preponderantes.',
            'a prática regular de atividade física é um importante fator de controle da diabetes entre a população adolescente, por provocar um constante aumento da pressão arterial sistólica.',
        ],
        respostaCorreta: 'A',
        explicacao: 'Com a leitura do texto, fica claro entender que a intenção da autora é alertar para os hábitos pouco ou nada saudáveis dos jovens da atualidade.\n\nDestacam-se o consumo dos alimentos pobres em nutrientes e a falta de práticas diárias de exercícios físicos, o que levam ao sedentarismo e, consequentemente, ao surgimento de doenças crônicas.',
    },
    // Questão 7
    {
        enunciado: 'Assinale a alternativa em que o uso da crase está CORRETO.',
        alternativas: [
            'Fui à pé até a escola.',
            'Entreguei o trabalho à ela ontem.',
            'O curso começará à partir de segunda-feira.',
            'Referiu-se à moça que estava na porta.',
            'Não obedeço à ordens injustas.',
        ],
        respostaCorreta: 'D',
        explicacao: 'O verbo "referir-se" exige a preposição "a" e o substantivo "moça" admite o artigo "a", resultando em "à". Nas demais: não há crase antes de palavra masculina (à pé), antes de pronome pessoal (à ela), em locuções com verbo (à partir) nem antes de palavra no plural sem artigo (à ordens).',
    },
    // Questão 8
    {
        enunciado: '(Enem - 2012) “Ele era o inimigo do rei”, nas palavras de seu biógrafo, Lira Neto. Ou, ainda, “um romancista que colecionava desafetos, azucrinava D. Pedro II e acabou inventando o Brasil”. Assim era José de Alencar (1829-1877), o conhecido autor de O guarani e Iracema, tido como o pai do romance no Brasil.\n\nAlém de criar clássicos da literatura brasileira com temas nativistas, indianistas e históricos, ele foi também folhetinista, diretor de jornal, autor de peças de teatro, advogado, deputado federal e até ministro da Justiça. Para ajudar na descoberta das múltiplas facetas desse personagem do século XIX, parte de seu acervo inédito será digitalizada.\n\nHistória Viva, n.° 99, 2011.\n\nCom base no texto, que trata do papel do escritor José de Alencar e da futura digitalização de sua obra, depreende-se que',
        alternativas: [
            'a digitalização dos textos é importante para que os leitores possam compreender seus romances.',
            'o conhecido autor de O guarani e Iracema foi importante porque deixou uma vasta obra literária com temática atemporal.',
            'a divulgação das obras de José de Alencar, por meio da digitalização, demonstra sua importância para a história do Brasil Imperial.',
            'a digitalização dos textos de José de Alencar terá importante papel na preservação da memória linguística e da identidade nacional.',
            'o grande romancista José de Alencar é importante porque se destacou por sua temática indianista',
        ],
        respostaCorreta: 'D',
        explicacao: 'A importância de José de Alencar (1829-1877) não se limita somente ao Brasil Imperial (1822-1889). Escritor multifacetado, ele atuou como jornalista, crítico, advogado, dramaturgo e político, sendo uma das figuras mais importantes da literatura romântica nacional.\n\nPor esse motivo, a digitalização de suas obras, sem dúvida, fortalecerá a preservação da memória linguística e da identidade nacional, tornando público seus escritos.',
    },
    // Questão 9
    {
        enunciado: 'Leia a fala de um personagem:\n"Nóis vai na feira amanhã cedo, que é dia de compra."\nSobre essa fala, é correto afirmar que ela:',
        alternativas: [
            'apresenta erros que impedem a compreensão da mensagem.',
            'representa uma forma de falar inferior às demais variedades do português.',
            'deve ser corrigida em qualquer situação de comunicação.',
            'é típica da língua escrita formal.',
            'é uma variedade linguística legítima, adequada a situações informais, embora se afaste da norma-padrão.',
        ],
        respostaCorreta: 'E',
        explicacao: 'Todas as variedades da língua são legítimas e cumprem sua função de comunicação. A fala se afasta da norma-padrão (que seria "Nós vamos à feira"), mas a mensagem é compreendida. O que importa é a adequação: em situações formais, como uma redação, usa-se a norma-padrão; em uma conversa informal, essa forma de falar é aceitável.',
    },
    // Questão 10
    {
        enunciado: '(Fatec - 2013) Leia o texto a seguir.\n\nO labirinto dos manuais\n\nHá alguns meses troquei meu celular. Um modelo lindo, pequeno, prático. Segundo a vendedora, era capaz de tudo e mais um pouco. Fotografava, fazia vídeos, recebia e-mails e até servia para telefonar. Abri o manual, entusiasmado. “Agora eu aprendo”, decidi, folheando as 49 páginas. Já na primeira, tentei executar as funções. Duas horas depois, eu estava prestes a roer o aparelho. O manual tentava prever todas as possibilidades. Virou um labirinto de instruções!\n\nNa semana seguinte, tentei baixar o som da campainha. Só aumentava. Buscava o vibracall, não achava. Era só alguém me chamar e todo mundo em torno saía correndo, pensando que era o alarme de incêndio! Quem me salvou foi um motorista de táxi.\n\n— Manual só confunde – disse didaticamente. – Dá uma de curioso.\n\nInsisti e finalmente descobri que estava no vibracall há meses! O único problema é que agora não consigo botar a campainha de volta!\n\nAtualmente, estou de computador novo. Fiz o que toda pessoa minuciosa faria. Comprei um livro. Na capa, a promessa: “Rápido e fácil” – um guia prático, simples e colorido! Resolvi: “Vou seguir cada instrução, página por página. Do que adianta ter um supercomputador se não sei usá-lo?”. Quando cheguei à página 20, minha cabeça latejava. O livro tem 342! Cada vez que olho, dá vontade de chorar! Não seria melhor gastar o tempo relendo Guerra e Paz*?\n\nTudo foi criado para simplificar. Mas até o microndas ficou difícil. A não ser que eu queira fazer pipoca, que possui sua tecla própria. Mas não posso me alimentar só de pipoca! Ainda se emagrecesse... E o fax com secretária eletrônica? O anterior era simples. Eu apertava um botão e apagava as mensagens. O atual exige que eu toque em um, depois em outro para confirmar, e de novo no primeiro! Outro dia, a luzinha estava piscando. Tentei ouvir a mensagem. A secretária disparou todas as mensagens, desde o início do ano!\n\nEu sei que para a garotada que está aí tudo parece muito simples. Mas o mundo é para todos, não é? Talvez alguém dê aulas para entender manuais! Ou o jeito seria aprender só aquilo de que tenho realmente necessidade, e não usar todas as funções. É o que a maioria das pessoas acaba fazendo!\n\n(Walcyr Carrasco, Veja SP, 19.09.2007. Adaptado)\n\n* Livro do escritor russo Liev Tolstói. Com mais de mil páginas e centenas de personagens, é considerada uma das maiores obras da história da literatura.\n\nPelos comentários feitos pelo narrador, pode-se concluir corretamente que',
        alternativas: [
            'a leitura de obras-primas da literatura é atividade mais produtiva do que utilizar celulares e computadores.',
            'os manuais cujas diversas instruções os usuários não conseguem compreender e pôr em prática são improdutivos.',
            'a vendedora foi convincente, pois o narrador comprou o celular, embora duvidasse das qualidades prometidas pelo aparelho.',
            'o manual sobre computadores, ao contrário de outros do gênero, cumpria a promessa assumida nos dizeres impressos na capa.',
            'os jovens deveriam ensinar computação aos mais velhos, pois, dessa forma, estes últimos entenderiam as funções básicas do equipamento.',
        ],
        respostaCorreta: 'B',
        explicacao: 'Segundo o texto, os manuais de instruções dos aparelhos mais confundem do que ajudam e, por isso, são indicados como “labirintos” onde as pessoas se perdem.',
    },
    // Questão 11
    {
        enunciado: 'Em "Vidas Secas", de Graciliano Ramos, a cachorra Baleia ocupa um lugar central no enredo. A cena de sua morte é considerada uma das mais marcantes do romance porque:',
        alternativas: [
            'revela, por meio de um narrador onisciente, a capacidade do animal de refletir de forma articulada sobre a morte, o que contrasta com a incapacidade verbal dos personagens humanos.',
            'simboliza o triunfo da natureza sobre a civilização, já que a morte de Baleia marca o fim da seca e o início de uma fase próspera para a família.',
            'representa o rompimento definitivo entre Fabiano e Sinhá Vitória, que passam a culpar um ao outro pela necessidade de sacrificar o animal.',
            'humaniza o animal ao dar-lhe sonhos e esperanças, o que o aproxima da condição dos retirantes e evidencia a desumanização a que a família é submetida.',
            'expressa o otimismo do autor em relação ao sertão, pois Baleia, mesmo ferida, consegue guiar a família até uma região fértil.',
        ],
        respostaCorreta: 'D',
        explicacao: 'Em Vidas Secas, Baleia sonha com preás e com um mundo cheio deles antes de morrer, e é a personagem com a vida interior mais rica. Os humanos, por sua vez, são "animalizados" pela miséria e quase não conseguem se comunicar. A inversão entre humanização do bicho e animalização das pessoas é o grande recurso crítico do romance.',
    },
    // Questão 12
    {
        enunciado: '(PUC-SP)\n\n(...) Da garrafa estilhaçada, no ladrilho já sereno escorre uma coisa espessa que é leite, sangue... não sei. Por entre objetos confusos, mal redimidos da noite, duas cores se procuram, suavemente se tocam, amorosamente se enlaçam, formando um terceiro tom a que chamamos aurora.\n\n(Carlos Drummond de Andrade)\n\nNo fragmento anterior, Carlos Drummond de Andrade constrói, poeticamente, a aurora. O que permite visualizar este momento do dia corresponde:',
        alternativas: [
            'a objetos confusos mal redimido da noite.',
            'à garrafa estilhaçada e ao ladrilho sereno.',
            'à aproximação suave de dois corpos.',
            'ao enlace amoroso de duas cores.',
            'ao fluir espesso do sangue sobre o ladrilho.',
        ],
        respostaCorreta: 'D',
        explicacao: 'Com a leitura do trecho acima, compreendemos que a descrição feita pelo escritor é a respeito da aurora, ou seja, o momento do nascer do sol em que observamos uma mistura de cores com a saída da noite e chegada do dia.',
    },
    // Questão 13
    {
        enunciado: 'Em qual alternativa a concordância verbal está de acordo com a norma-padrão?',
        alternativas: [
            'Fazem dois anos que me formei no ensino médio.',
            'Devem existir soluções para esse problema.',
            'Haviam muitos candidatos na fila do vestibular.',
            'Bateu três horas quando o professor chegou.',
            'Os Estados Unidos é um país de grande extensão territorial.',
        ],
        respostaCorreta: 'B',
        explicacao: 'Em locução verbal, o verbo auxiliar concorda com o sujeito: o verbo "existir" é pessoal e seu sujeito é "soluções" (plural), logo "devem existir". Nas demais: "faz dois anos" e "havia muitos" (verbos impessoais ficam no singular), "bateram três horas" (o verbo concorda com o número de horas) e "Os Estados Unidos são" (nome próprio plural com artigo).',
    },
    // Questão 14
    {
        enunciado: '(Unesp - 2011)\n\nO fim do marketing\n\nA empresa vende ao consumidor\n\n— com a web não é mais assim\n\nCom a internet se tornando onipresente, os Quatro Ps do marketing — produto, praça, preço e promoção — não funcionam mais. O paradigma era simples e unidirecional: as empresas vendem aos consumidores. Nós criamos produtos; fixamos preços; definimos os locais onde vendê-los; e fazemos anúncios. Nós controlamos a mensagem. A internet transforma todas essas atividades.\n\n(...)\n\nOs produtos agora são customizados em massa, envolvem serviços e são marcados pelo conhecimento e os gostos dos consumidores. Por meio de comunidades online, os consumidores hoje participam do desenvolvimento do produto. Produtos estão se tornando experiências. Estão mortas as velhas concepções industriais na definição e marketing de produtos.\n\n(...)\n\nGraças às vendas online e à nova dinâmica do mercado, os preços fixados pelo fornecedor estão sendo cada vez mais desafiados. Hoje questionamos até o conceito de “preço”, à medida que os consumidores ganham acesso a ferramentas que lhes permitem determinar quanto querem pagar. Os consumidores vão oferecer vários preços por um produto, dependendo de condições específicas. Compradores e vendedores trocam mais informações e o preço se torna fluido. Os mercados, e não as empresas, decidem sobre os preços de produtos e serviços.\n\n(...)\n\nA empresa moderna compete em dois mundos: um físico (a praça, ou marketplace) e um mundo digital de informação (o espaço mercadológico, ou marketspace). As empresas não devem preocupar-se com a criação de um web site vistoso, mas sim de uma grande comunidade online e com o capital de relacionamento. Corações, e não olhos, são o que conta. Dentro de uma década, a maioria dos produtos será vendida no espaço mercadológico. Uma nova fronteira de comércio é a marketface — a interface entre o marketplace e o marketspace.\n\n(...)\n\nPublicidade, promoção, relações públicas etc. exploram “mensagens” unidirecionais, de um-para-muitos e de tamanho único, dirigidas a consumidores sem rosto e sem poder. As comunidades online perturbam drasticamente esse modelo. Os consumidores com frequência têm acesso a informações sobre os produtos, e o poder passa para o lado deles. São eles que controlam as regras do mercado, não você. Eles escolhem o meio e a mensagem. Em vez de receber mensagens enviadas por profissionais de relações públicas, eles criam a “opinião pública” online.\n\nOs marqueteiros estão perdendo o controle, e isso é muito bom.\n\n(Don Tapscott. O fim do marketing. INFO, São Paulo, Editora Abril, janeiro 2011, p. 22.)\n\nA leitura atenta deste instigante artigo de Don Tapscott revela que o tema central de sua mensagem é:',
        alternativas: [
            'O advento do comércio via internet subverteu as teorias tradicionais de marketing',
            'O comércio via internet confirma todas as teorias de publicidade e marketing vigentes.',
            'A aplicação dos princípios tradicionais de marketing se tornou vital para o sucesso do comércio online.',
            'O comércio realizado em lojas físicas é ainda preferível ao realizado online.',
            'A lei da oferta e da procura não influencia de nenhum modo o comércio via internet',
        ],
        respostaCorreta: 'A',
        explicacao: 'A partir da leitura do texto, podemos compreender que a internet foi uma das maiores influenciadoras nas mudanças de comportamento dos consumidores.\n\nCom isso, as teorias associadas ao marketing, antes consideradas modernas, hoje em dia se tornaram obsoletas com o aumento de consumidores on-line.',
    },
    // Questão 15
    {
        enunciado: 'Assinale a alternativa em que a colocação do pronome oblíquo átono segue a norma-padrão.',
        alternativas: [
            'Me empresta o seu livro?',
            'Não esqueça-se de trazer o documento.',
            'Ninguém contou-me a novidade.',
            'Sempre o encontro na biblioteca.',
            'Te avisarei quando o resultado sair.',
        ],
        respostaCorreta: 'D',
        explicacao: 'Advérbios como "sempre" atraem o pronome para antes do verbo (próclise), então "Sempre o encontro" está correto. Nas outras: a norma-padrão não permite começar a frase com pronome oblíquo ("Me empresta", "Te avisarei"), e palavras negativas como "não" e "ninguém" também exigem a próclise ("Não se esqueça", "Ninguém me contou").',
    },
    // Questão 16
    {
        enunciado: '(Fuvest - 2013) A essência da teoria democrática é a supressão de qualquer imposição de classe, fundada no postulado ou na crença de que os conflitos e problemas humanos – econômicos, políticos, ou sociais – são solucionáveis pela educação, isto é, pela cooperação voluntária, mobilizada pela opinião pública esclarecida. Está claro que essa opinião pública terá de ser formada à luz dos melhores conhecimentos existentes e, assim, a pesquisa científica nos campos das ciências naturais e das chamadas ciências sociais deverá se fazer a mais ampla, a mais vigorosa, a mais livre, e a difusão desses conhecimentos, a mais completa, a mais imparcial e em termos que os tornem acessíveis a todos.\n\n(Anísio Teixeira, Educação é um direito. Adaptado.)\n\nNo trecho “chamadas ciências sociais”, o emprego do termo “chamadas” indica que o autor',
        alternativas: [
            'vê, nas “ciências sociais”, uma panaceia, não uma análise crítica da sociedade.',
            'considera utópicos os objetivos dessas ciências.',
            'prefere a denominação “teoria social” à denominação “ciências sociais”.',
            'discorda dos pressupostos teóricos dessas ciências.',
            'utiliza com reserva a denominação “ciências sociais”.',
        ],
        respostaCorreta: 'E',
        explicacao: 'Ao utilizar a palavra “chamadas” antes de “ciências sociais”, o autor do texto evita a generalização do termo, utilizando-o com reserva.',
    },
    // Questão 17
    {
        enunciado: 'A Semana de Arte Moderna de 1922 é um marco do Modernismo brasileiro. Entre as principais propostas da chamada "primeira fase" do movimento, destaca-se:',
        alternativas: [
            'a valorização rigorosa da métrica e da rima, como forma de preservar a tradição parnasiana.',
            'o retorno ao espiritualismo e ao subjetivismo exacerbado típicos do Romantismo.',
            'a ruptura com os padrões estéticos tradicionais, o uso do verso livre e a valorização de uma linguagem mais próxima da fala brasileira.',
            'a imitação dos modelos clássicos europeus como caminho para elevar a literatura nacional.',
            'a defesa de uma literatura exclusivamente voltada para a denúncia da seca no Nordeste.',
        ],
        respostaCorreta: 'C',
        explicacao: 'A primeira fase modernista (1922-1930) foi marcada pelo espírito de ruptura, pela liberdade formal (verso livre, ausência de rima obrigatória), pelo humor e pela busca de uma identidade nacional, inclusive na linguagem. A denúncia social do Nordeste é característica da segunda fase (Romance de 30).',
    },
    // Questão 18
    {
        enunciado: 'Em "A vida não é útil", Ailton Krenak relata a preocupação de povos indígenas diante da expansão da sociedade dos homens brancos sobre seus territórios e modos de vida. Segundo o autor, os pajés alertam para os riscos de uma visão de mundo que ameaça a existência de outros povos e formas de compreender a natureza.\n\nA preocupação apresentada no texto está relacionada:',
        alternativas: [
            'à defesa do desenvolvimento econômico como principal caminho para preservar as culturas indígenas.',
            'à necessidade de substituir os conhecimentos tradicionais pelos conhecimentos científicos.',
            'à diferença de perspectivas na relação entre ser humano e natureza, valorizando um conhecimento não predatório.',
            'à rejeição de qualquer contato entre os povos indígenas e as sociedades urbanizadas.',
            'à valorização da exploração dos recursos naturais como forma de integração cultural.',
        ],
        respostaCorreta: 'C',
        explicacao: 'A questão aborda o contraste entre diferentes formas de compreender a natureza. A perspectiva indígena apresentada por Ailton Krenak valoriza uma relação de respeito e\nequilíbrio com o ambiente, em oposição à exploração predatória dos recursos naturais.',
    },
    // Questão 19
    {
        enunciado: 'Na frase "Estudou bastante para a prova; no entanto, não conseguiu a nota que esperava.", a expressão "no entanto" estabelece entre as orações uma relação de:',
        alternativas: [
            'causa.',
            'conclusão.',
            'oposição.',
            'adição.',
            'finalidade.',
        ],
        respostaCorreta: 'C',
        explicacao: '"No entanto" é uma conjunção adversativa, como "mas", "porém" e "contudo". Ela liga ideias que se opõem: era de esperar que quem estudou bastante tirasse uma boa nota, mas o resultado foi o contrário.',
    },
    // Questão 20
    {
        enunciado: '(Vunesp - 2014)\n\nA vida dá voltas\n\nSou um tipo meio fatalista. Acho que a vida dá voltas. Um amigo meu, Luís, casou-se com Cláudia, uma mulher egoísta. Ele era filho único, de mãe separada e sem pensão. Durante algum tempo, a mãe de Luís foi sustentada pelo próprio tio, um solteirão. Quando este faleceu, começaram as brigas domésticas: Cláudia não admitia que Luís desse dinheiro à mãe. Ele era um rapaz de classe média. Por algum tempo, arrumou trabalhos extras para ajudar a idosa.\n\nConvencido pela esposa, ele mudou-se para longe. Visitava a mãe uma vez por ano. Para se livrar da questão financeira, Luís convenceu a mãe a vender o apartamento. Durante alguns anos, ela viveu desse dinheiro. Muitas vezes, lamentava a falta do filho, mas o que fazer? Luís, sempre tão ocupado, viajando pelo mundo todo, não tinha tempo disponível. Na casa da mãe, faltou até o essencial. E ela faleceu sozinha.\n\nO tempo passou. Hoje, Luís, antes um profissional disputado, está desempregado. Foi obrigado a se instalar com a família na casa dos sogros, onde é atormentado diariamente. A filha de Luís e Cláudia cresceu e saiu de casa. Quer seguir seu próprio rumo!\n\nLuís não tem renda, nem bens. Está quase se divorciando. Ficou fora do mercado de trabalho. O que vai acontecer? A filha cuidará dele? Tenho dúvidas, porque ele não a ensinou com seu próprio exemplo.\n\nA vida é um eterno ciclo afetivo. Em uma época todos nós somos filhos. Em outra, tornamo-nos pais: é a nossa vez de cuidar de quem cuidou de nós.\n\n(Walcyr Carrasco. http://vejasp.abril.com.br. Acesso em 30.12.2013. Adaptado)\n\nConsiderando o último parágrafo do texto, pode-se afirmar que a relação entre pais e filhos deve ser baseada',
        alternativas: [
            'no medo.',
            'na persistência.',
            'na expectativa.',
            'na esperança.',
            'na troca.',
        ],
        respostaCorreta: 'E',
        explicacao: 'Considerando o último parágrafo do texto, o autor deixa claro que a vida é um ciclo, onde um dia nossos pais são os cuidadores e, no outro, somos nós que assumimos esse papel. Assim, temos expressa a ideia de retribuição, de troca.',
    },
    // Questão 21
    {
        enunciado: 'Em "Os meninos que acabaram de chegar foram recebidos pela diretora", a oração destacada em "que acabaram de chegar" classifica-se como:',
        alternativas: [
            'oração subordinada substantiva objetiva direta.',
            'oração subordinada adjetiva restritiva.',
            'oração subordinada adverbial temporal.',
            'oração subordinada adjetiva explicativa.',
            'oração coordenada sindética explicativa.',
        ],
        respostaCorreta: 'B',
        explicacao: 'O "que" é pronome relativo e retoma "meninos", funcionando como adjetivo desse substantivo. Como a oração restringe o sentido do antecedente (apenas os meninos que acabaram de chegar, e não todos), não vem separada por vírgulas e é restritiva.',
    },
    // Questão 22
    {
        enunciado: '(FCC-2013)\n\nesta vida é uma viagem\n\npena eu estar\n\nsó de passagem\n\n(Paulo Leminski, La vie em close. 5a ed. S.Paulo: Brasiliense, 2000, p.134)\n\nNo poema de apenas três versos, o poeta lamenta-se',
        alternativas: [
            'da fugacidade da vida.',
            'demonstra preferir a vida espiritual à terrena.',
            'revolta-se contra o seu destino.',
            'sugere que a vida não tem sentido.',
            'abomina a agitação da vida.',
        ],
        respostaCorreta: 'A',
        explicacao: 'A partir da leitura do poema, podemos compreender que o autor aborda sobre a efemeridade da vida, ou seja, sua qualidade de ser fugaz e que acaba com rapidez para todos, tal qual uma viagem.',
    },
    // Questão 23
    {
        enunciado: 'Em "Memórias Póstumas de Brás Cubas", de Machado de Assis, o narrador é um defunto-autor que relata sua vida depois de morto. Essa escolha narrativa contribui para a obra porque:',
        alternativas: [
            'permite ao narrador adotar um tom sentimental e idealizado, típico do Romantismo.',
            'garante a neutralidade e a objetividade absolutas, características do Naturalismo científico.',
            'reforça o caráter heroico do protagonista, que supera a própria morte por meio da literatura.',
            'permite ao leitor acompanhar a narrativa em ordem cronológica rigorosa, do nascimento à morte.',
            'libera o narrador dos compromissos sociais, possibilitando uma análise irônica, cínica e distanciada da sociedade e de si mesmo.',
        ],
        respostaCorreta: 'E',
        explicacao: 'Brás Cubas, já morto, não tem mais nada a perder e pode expor sem pudor as hipocrisias, vaidades e interesses da elite carioca do século XIX. O romance rompe com a linearidade, usa digressões e dialoga diretamente com o leitor, marcas do Realismo machadiano.',
    },
    // Questão 24
    {
        enunciado: 'O conceito de cultura pode envolver os valores de uma comunidade, as manifestações artísticas e os bens produzidos e compartilhados por diferentes grupos sociais.\n\nCom a expansão da tecnologia digital, surgiram novas formas de circulação e comercialização desses bens. Entretanto, diferentes sociedades possuem tradições e entendimentos próprios sobre conceitos como cópia, originalidade e propriedade coletiva.\n\nCom base nessas ideias, a defesa de uma cultura livre dependeria:',
        alternativas: [
            'da concentração da produção cultural nas instituições responsáveis pelos direitos autorais.',
            'da valorização exclusiva das manifestações culturais produzidas no Ocidente.',
            'da eliminação das tecnologias digitais dos processos de compartilhamento cultural.',
            'da consideração das experiências e dos valores de diferentes culturas.',
            'da transformação de todas as manifestações culturais em produtos comerciais.',
        ],
        respostaCorreta: 'D',
        explicacao: 'O texto destaca que as noções de cultura, propriedade e compartilhamento variam entre as sociedades. Portanto, defender uma cultura livre exige reconhecer e respeitar diferentes experiências e valores culturais.',
    },
    // Questão 25
    {
        enunciado: 'Considere o poema "No meio do caminho", de Carlos Drummond de Andrade, em que a expressão "tinha uma pedra no meio do caminho" é repetida diversas vezes. Esse recurso, somado à linguagem simples e prosaica, produz principalmente o efeito de:',
        alternativas: [
            'enfatizar a obsessão do eu lírico com um obstáculo que se fixa na memória e se torna marcante, quebrando a expectativa do leitor por um lirismo tradicional.',
            'descrever de forma objetiva um fato corriqueiro, sem qualquer valor simbólico.',
            'demonstrar o domínio das formas fixas, como o soneto, por meio de um padrão rígido de rimas.',
            'criar um tom épico, exaltando a superação de dificuldades pelo herói.',
            'reproduzir o estilo parnasiano, caracterizado pelo vocabulário rebuscado.',
        ],
        respostaCorreta: 'A',
        explicacao: 'A repetição insistente cria efeito de ruminação, de um acontecimento que não sai da mente. A linguagem coloquial e a ausência de rebuscamento são marcas do Modernismo e provocaram escândalo na época da publicação, justamente por romperem com o "poético" convencional.',
    },
];

async function main() {
    console.log('🌱 Resetando tabelas noticia, video e questao...');

    // Remove todos os registros
    await prisma.$executeRaw`TRUNCATE TABLE noticia, video, questao RESTART IDENTITY`;

    console.log('📦 Inserindo novos registros...');

    const preenchidas = noticias.filter((noticia) => noticia.titulo);

    await prisma.noticia.createMany({
        data: preenchidas.map((noticia) => ({ ...noticia, urlFonte: noticia.urlFonte || null })),
    });

    const videosPreenchidos = videos.filter((video) => video.titulo);

    await prisma.video.createMany({ data: videosPreenchidos });

    const questoesPreenchidas = questoes.filter((questao) => questao.enunciado);

    await prisma.questao.createMany({ data: questoesPreenchidas });

    console.log(`✅ Seed concluído! ${preenchidas.length} notícias, ${videosPreenchidos.length} vídeos e ${questoesPreenchidas.length} questões inseridos.`);
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
