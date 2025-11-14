🛠️ 1. Backend: trabalho-mario-padaria (Node.js/MySQL)Configuração e ExecuçãoEste projeto utiliza o Docker para gerenciar o banco de dados MySQL.Levantar Containers (MySQL e phpMyAdmin):Bashdocker-compose up -d
O banco estará acessível no serviço mysql (Host) e o phpMyAdmin em http://localhost:8080.O banco de dados criado é minha_base.Instalar Dependências da API:Bashnpm install
Popular o Banco de Dados:Execute o script SQL de dados de teste diretamente no phpMyAdmin ou cliente MySQL. Isso garante que as tabelas de Produtos, Clientes e Funcionarios estejam preenchidas.Iniciar a API Node.js:Bashnpm start 
# ou node index.js, dependendo do seu script no package.json
A API será iniciada em http://localhost:3000.Endpoints PrincipaisFuncionalidadeMétodoRotaObservaçõesRegistrar VendaPOST/api/vendasImplementa a lógica de crédito/fiado.ProdutosGET/api/produtosLista produtos.ClientesGET/api/clientesLista clientes.
