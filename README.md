# Numbers — Sorteador de números

Aplicação web para sortear números inteiros com ou sem repetição. Desenvolvi o Numbers durante a formação Full-Stack da Rocketseat para praticar JavaScript, da validação do formulário à exibição animada dos resultados.

## Como usar

1. Em **Números**, informe quantos valores quer sortear, de 1 a 999.
2. Em **De** e **Até**, escolha os limites do intervalo, de 0 a 999. Os dois extremos participam do sorteio.
3. Mantenha **Não repetir número** marcado para obter valores únicos na rodada.
4. Clique em **Sortear** para ver os resultados. Para começar outra rodada, clique em **Sortear novamente**.

Por exemplo, ao sortear **3 números de 5 a 7** sem repetição, um resultado possível é `7, 5, 6`. Para sortear 4 números nesse mesmo intervalo, é preciso permitir repetições. Se o pedido for impossível, o formulário explica o que aconteceu.

## Como executar localmente

O projeto usa apenas HTML, CSS e JavaScript. Basta baixar o [ZIP do projeto](https://github.com/Liamrosado/Sorteador-de-n-meros/archive/refs/heads/master.zip), extrair a pasta e abrir o arquivo `index.html` no navegador.

Se preferir usar Git, clone o repositório e abra o mesmo arquivo na pasta criada.

```bash
git clone https://github.com/Liamrosado/Sorteador-de-n-meros.git
```

## Como funciona

- **[HTML](index.html)** — O formulário define os limites dos campos e reserva espaços para mensagens de erro e resultados.
- **[JavaScript](script.js)** — A aplicação valida o pedido, sorteia os números e cria um elemento para cada resultado. O contador avança apenas nas rodadas válidas e reinicia ao recarregar a página.
- **[CSS](style.css)** — O layout se adapta ao tamanho da tela. Os números aparecem em sequência, com animações desativadas quando o usuário prefere movimento reduzido.

## Aprendizados

### Como garantir a quantidade de números únicos?

Uma tentativa pode gerar um número que já saiu. Por isso, usei o tamanho do array como condição do `while`. Quando a repetição está desativada, o método `includes()` identifica duplicatas antes de adicionar um valor.

Antes de iniciar o laço, comparo a quantidade solicitada com `maximo - minimo + 1`. Essa verificação evita que o sorteio continue indefinidamente tentando encontrar um número único que já não existe no intervalo.

### Como revelar muitos números sem uma espera longa?

Com um intervalo fixo de 1,5 segundo, revelar 100 números levaria 2 minutos e meio. Para encurtar essa espera, calculei o intervalo entre os inícios das animações em JavaScript.

```js
const intervaloAnimacao = Math.min(1.5, 5 / listaCompleta.length)
```

O JavaScript passa o intervalo ao CSS pela propriedade `--intervalo` e define o `--indice` de cada número. O CSS multiplica esses valores para calcular o atraso de cada animação. Com 100 números, a última animação termina em cerca de 6,45 segundos.

---

Desenvolvido por [@Liamrosado](https://github.com/Liamrosado).
