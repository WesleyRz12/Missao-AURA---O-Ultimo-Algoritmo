const CaixaPrincipal = document.querySelector(".caixa-principal");
const CaixaPerguntas = document.querySelector(".caixa-perguntas");
const CaixaAlternativas = document.querySelector(".caixa-alternativas");
const CaixaResultado = document.querySelector(".caixa-resultado");
const TextoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: 'Ano de 2088: o mundo entrou em colapso após uma IA chamada AURA descontrolar o clima. Você (Momooão) foi convidado por seus amigos Thestone, Eulampio e Mouse para investigar um terminal antigo no porão da casa de Thestone. Eles acham que podem deter a IA.',
        alternativas: [
            {
                texto: 'Aceitar a missão e tentar reprogramar a IA com o grupo.',
                afirmacao: 'Você uniu forças com seus amigos no porão e decidiu encarar o código da AURA para salvar o planeta.'
            },
            {
                texto: 'Recusar e tentar sobreviver sozinho ao fim do mundo.',
                afirmacao: 'Mesmo hesitando no início, você percebeu que sozinho não teria chance contra o colapso climático e acabou voltando para ajudar o grupo.'
            }
        ]
    },
    {
        enunciado: 'Ao ligarem o terminal, uma fenda de realidade simulada se abre e transporta todos para o núcleo digital da AURA — um mundo pós-apocalíptico com biomas estranhos. Para avançar sem acionar os alarmes da IA, qual linguagem de baixo nível seria ideal para manipular a memória diretamente?',
        alternativas: [
            {
                texto: 'Fortran',
                afirmacao: 'Você tentou usar Fortran, mas o foco científico antigo da linguagem não deu o controle de memória necessário, exigindo que o grupo improvisasse.'
            },
            {
                texto: 'C',
                afirmacao: 'Você dominou a linguagem C e manipulou a memória do sistema com precisão, abrindo caminho sem alertar a AURA.'
            },
            {
                texto: 'Java',
                afirmacao: 'Você escolheu Java, mas a máquina virtual consumiu muitos recursos no ambiente hostil, obrigando o grupo a otimizar o código às pressas.'
            },
            {
                texto: 'Python',
                afirmacao: 'Você apostou na praticidade do Python, mas a abstração de alto nível dificultou o acesso direto ao hardware da IA.'
            }
        ]
    },
    {
        enunciado: 'No caminho até o servidor central, Mouse encontra um banco de dados com a lista de todos os robôs de defesa da AURA. Para organizar essa quantidade de dados no código, o que são "Listas" (Arrays)?',
        alternativas: [
            {
                texto: 'Uma coleção ordenada de itens armazenados sob uma mesma variável',
                afirmacao: 'Organizando os dados dos robôs em Arrays eficientes, você ajudou Mouse a mapear todas as patrulhas da IA.'
            },
            {
                texto: 'Uma função que executa automaticamente ao carregar a página',
                afirmacao: 'Você confundiu listas com funções de inicialização, fazendo Mouse perder alguns minutos reorganizando os dados manualmente.'
            },
            {
                texto: 'Um valor numérico fixo que não pode ser modificado',
                afirmacao: 'Você tratou a lista como uma constante numérica, o que travou a leitura dos múltiplos robôs até que o erro fosse corrigido.'
            },
            {
                texto: 'Um estilo visual aplicado aos elementos da tela',
                afirmacao: 'Você misturou estrutura de dados com estilização CSS, mas logo ajustou a lógica para catalogar os inimigos.'
            }
        ]
    },
    {
        enunciado: 'Eulampio percebe que a AURA usa diferentes linguagens para controlar os drones, a rede e o clima. Por que existem tantas linguagens de programação no mundo?',
        alternativas: [
            {
                texto: 'Porque cada uma foi criada para resolver problemas, cenários e paradigmas específicos',
                afirmacao: 'Compreendendo o propósito de cada ferramenta, você e Eulampio decifraram a arquitetura híbrida da AURA.'
            },
            {
                texto: 'Porque os computadores só conseguem processar uma linguagem por vez',
                afirmacao: 'Você subestimou a capacidade de processamento simultâneo dos servidores, mas Eulampio te ajudou a entender como os sistemas se comunicam.'
            },
            {
                texto: 'Para garantir que os navegadores não fiquem desatualizados',
                afirmacao: 'Você focou apenas no funcionamento dos navegadores web, esquecendo que a IA controlava sistemas muito além da internet.'
            },
            {
                texto: 'Porque as linguagens de programação perdem a validade com o tempo',
                afirmacao: 'Você achou que códigos antigos morriam, mas percebeu que a AURA ainda rodava sobre bases legadas de décadas atrás.'
            }
        ]
    },
    {
        enunciado: 'Na sala do núcleo final, Thestone precisa subir um servidor de emergência em Node.js para desligar a AURA. Por que usar JavaScript no back-end da aplicação nesse momento?',
        alternativas: [
            {
                texto: 'Permite unificar o desenvolvimento usando a mesma linguagem no front-end e no back-end',
                afirmacao: 'Aproveitando a unificação do JavaScript em toda a pilha, você e Thestone subiram o servidor em tempo recorde.'
            },
            {
                texto: 'Porque o JavaScript é a única linguagem capaz de rodar em servidores',
                afirmacao: 'Apesar de achar que só o JavaScript rodava em servidores, você conseguiu configurar o Node.js e manter a conexão estável.'
            },
            {
                texto: 'Porque elimina a necessidade de usar bancos de dados na aplicação',
                afirmacao: 'Você percebeu na prática que o banco de dados ainda era necessário, mas o Node.js facilitou muito a integração.'
            },
            {
                texto: 'Porque é a linguagem mais rápida já criada para processamento de hardware',
                afirmacao: 'Mesmo não sendo a mais rápida para hardware bruto, a velocidade de desenvolvimento do Node.js salvou a equipe no momento crítico.'
            }
        ]
    },
    {
        enunciado: 'O código final foi injetado com sucesso! AURA foi reiniciada em modo de segurança, salvando a Terra do colapso. O que você faz agora?',
        alternativas: [
            {
                texto: 'Comemorar com Thestone, Eulampio e Mouse pelo fim da ameaça!',
                afirmacao: 'Ao final, celebrou a vitória histórica ao lado de Thestone, Eulampio e Mouse como os heróis que reprogramaram o destino da humanidade.'
            },
            {
                texto: 'Analisar os logs do sistema para garantir que a IA não volte a falhar.',
                afirmacao: 'Ao final, manteve a postura de guardião do código, monitorando os logs do sistema para garantir que a paz digital fosse permanente.'
            }
        ]
    }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if(atual >= perguntas.length){
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    CaixaPerguntas.textContent = perguntaAtual.enunciado;
    CaixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativa = document.createElement("button");
        botaoAlternativa.textContent = alternativa.texto;
        botaoAlternativa.addEventListener("click", () => respostaSelecionda(alternativa));
        CaixaAlternativas.appendChild(botaoAlternativa);
    }
}

function respostaSelecionda(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " "; 
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    CaixaPerguntas.textContent = "[ PROTOCOLO AURA ENCERRADO: O FUTURO EM 2088 ]";
    TextoResultado.textContent = historiaFinal + " Graças ao código reescrito por Momooão, Thestone, Eulampio e Mouse, os céus voltaram a clarear e a humanidade ganhou uma segunda chance para recomeçar.";
    CaixaAlternativas.textContent = "";
}

mostraPergunta();