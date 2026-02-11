function carregarDados() {
    // Define a função carregarDados.
    // Essa função será chamada quando o usuário clicar no botão da página.

    fetch("/api/equipamentos")
    // Realiza uma requisição HTTP para a rota /api/equipamentos.
    // Esse endereço aponta para a API Flask que está rodando no backend.
    // Por padrão, o método usado pelo fetch é GET.

    .then(response => response.json())
    // O método then recebe a resposta da requisição HTTP.
    // A função response.json() converte a resposta recebida
    // para o formato JSON, que pode ser manipulado pelo JavaScript.

    .then(dados => {
        // Quando a promise é resolvida, os dados já convertidos para JSON
        // são armazenados na variável dados.
        // A variável dados passa a conter uma lista de objetos
        // enviados pela API Flask.

        const lista = document.getElementById("lista");
        // Busca no HTML o elemento que possui o id "lista".
        // Esse elemento é uma lista (<ul>) onde os dados serão exibidos.

        lista.innerHTML = "";
        // Limpa todo o conteúdo existente dentro da lista.
        // Isso evita que os dados sejam duplicados
        // caso o botão seja clicado mais de uma vez.

        dados.forEach(item => {
            // Percorre cada item presente na lista de dados recebida da API.
            // A variável item representa um objeto individual do JSON.

            const li = document.createElement("li");
            // Cria dinamicamente um novo elemento <li> (item de lista).

            li.textContent = item.id + " - " + item.nome;
            // Define o texto que será exibido dentro do <li>.
            // Aqui são usados os campos id e nome do objeto JSON.

            lista.appendChild(li);
            // Adiciona o elemento <li> criado dentro da lista <ul> do HTML.
        });
    });
}
