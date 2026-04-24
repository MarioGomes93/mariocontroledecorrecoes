# 📝 Acompanhamento de Correções

Sistema simples para acompanhamento de correções de atividades - 11 matérias com 7 atividades cada.

## ✨ Funcionalidades

- ✅ Marca as atividades corrigidas com um simples clique
- 📊 Visualiza o progresso em tempo real
- 💾 Salva automaticamente no navegador (sem perder dados)
- 📱 Responsivo (funciona em PC, tablet e celular)
- 📊 Exporta dados em CSV

## 🚀 Como Usar Localmente

1. Abra o arquivo `index.html` no navegador
2. Clique nos checkboxes para marcar as atividades como corrigidas
3. Os dados são salvos automaticamente

## 🌐 Deploy no Azure (Gratuito)

### Pré-requisitos:
- Conta Azure (gratuita)
- Git instalado
- Conta GitHub

### Passos:

1. **Crie um repositório GitHub:**
   - Acesse https://github.com/new
   - Crie um novo repositório (ex: `acompanhamento-correcoes`)
   - Clone na sua máquina e copie os arquivos do projeto

2. **Faça o push para o GitHub:**
```bash
git add .
git commit -m "Aplicação de acompanhamento de correções"
git push origin main
```

3. **Deploy no Azure Static Web App:**
   - Acesse https://portal.azure.com
   - Procure por "Static Web Apps"
   - Clique em "Criar"
   - Conecte sua conta GitHub
   - Selecione o repositório
   - Aceite os valores padrão
   - Clique em "Criar"

4. **Pronto! 🎉**
   - O Azure criará automaticamente uma URL pública
   - Exemplo: `https://seu-app.azurestaticapps.net`

### Custo:
- **Totalmente gratuito** (100% do Azure Free Tier)
- Inclui HTTPS automático
- Domínio .azurestaticapps.net

## 📂 Estrutura de Arquivos

```
.
├── index.html              # Arquivo principal
├── styles.css              # Estilos da aplicação
├── app.js                  # Lógica da aplicação
├── staticwebapp.config.json # Configuração Azure
└── README.md               # Este arquivo
```

## 🛠️ Customizações

Para editar o nome das matérias, abra `app.js` e modifique o array `subjects`:

```javascript
const subjects = [
    { name: 'Sua Matéria', year: '2º ano', activities: 7 },
    // ... mais matérias
];
```

## 💡 Dicas

- Os dados são salvos no navegador (localStorage)
- Não será perdido se fechar a aba
- Será perdido se limpar o cache do navegador
- Use a função "Exportar" para fazer backup

## 📞 Suporte

Se tiver problemas:
1. Limpe o cache do navegador
2. Tente em outro navegador
3. Verifique se JavaScript está habilitado

---

**Desenvolvido para controle de correções de atividades escolares**
