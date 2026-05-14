## Tarefa

01 Conceituar
Framework front-end: Estrutura de codigo com regras e componentes pre-construidos para criar interfaces.
Diferencas:
Linguagem de Programacao: Vocabulario e regras base. Exemplo: JavaScript.
Biblioteca: Colecao de funcoes que o seu codigo chama quando necessario. Exemplo: React.
Framework: Ambiente completo que dita as regras e chama o seu codigo. Exemplo: Angular.

02 Comparar
Criterios analisados: Curva de aprendizado, Mercado, Ecossistema, Arquitetura e Comunidade.
React: Curva media, Mercado muito alto, Ecossistema gigante, Arquitetura livre, Comunidade enorme.
Angular: Curva alta, Mercado alto, Ecossistema restrito, Arquitetura rigida, Comunidade grande.
Vue.js: Curva baixa, Mercado medio, Ecossistema bom, Arquitetura progressiva, Comunidade media.
Justificativa: Estes criterios focam no que importa para o dia a dia e produtividade da equipe.

03 Analisar
Escolha: React.
Para uma startup com dois desenvolvedores juniores e prazo curto de 3 meses, o React e a melhor escolha. Ele possui o maior ecossistema de componentes prontos disponiveis, o que evita que a equipe perca tempo recriando itens basicos. A comunidade gigante tambem garante que os juniores achem solucoes rapidas na internet para os erros. Angular atrasaria o projeto pela complexidade e o Vue.js tem menos opcoes de bibliotecas prontas.

04 Aplicar
App (guarda o estado da lista de produtos e do carrinho)

NavBar (recebe como prop a quantidade de itens no carrinho)

PaginaHome
-- ListaProdutos (recebe como props a lista e a funcao de adicionar ao carrinho)
--- CardProduto (recebe como props os dados do produto e a funcao de adicionar)

PaginaCarrinho (recebe como props os itens do carrinho e a funcao de remover)

05 Pesquisa
Virtual DOM e uma copia leve da tela (DOM real) mantida na memoria do navegador. Quando algo muda no sistema, o algoritmo de diffing compara a versao nova do Virtual DOM com a antiga. Ele identifica exatamente o que mudou e atualiza apenas essa pequena parte na tela real. Exemplo prático: em uma lista com 100 itens, se voce alterar o texto de apenas 1, o diffing atualiza somente esse item, sem precisar recarregar os outros 99.

