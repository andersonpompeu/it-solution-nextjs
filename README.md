# IT Solution NextJS Template

Um template moderno e responsivo para empresas de tecnologia e soluções de TI, desenvolvido com Next.js.

## 🚀 Características

- **Next.js 14+** - Framework React moderno
- **Design Responsivo** - Funciona perfeitamente em todos os dispositivos
- **Seção de Profissionais** - Exibição de equipe com perfis detalhados
- **Interface Moderna** - Design limpo e profissional
- **Componentes Reutilizáveis** - Arquitetura modular
- **CSS Customizado** - Estilos otimizados e responsivos

## 📦 Instalação e Execução

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🛠️ Scripts Disponíveis

- `npm run dev` - Executa o projeto em modo de desenvolvimento
- `npm run build` - Cria a versão de produção
- `npm run start` - Executa a versão de produção
- `npm run lint` - Executa o linter

## 📁 Estrutura do Projeto

```
├── components/           # Componentes React reutilizáveis
│   ├── common/          # Componentes comuns (Header, Footer, etc.)
│   ├── pages/           # Componentes específicos de páginas
│   └── professionals/   # Componentes da seção de profissionais
├── data/                # Dados estáticos e configurações
├── pages/               # Páginas do Next.js
├── public/              # Arquivos estáticos
│   ├── assets/         # CSS, imagens, fontes
│   └── ...
└── styles/              # Estilos globais
```

## 🎨 Personalização

### Modificando os Profissionais

Edite o arquivo `data/professionals-data.jsx` para adicionar ou modificar os profissionais:

```javascript
export const professionalsData = [
  {
    id: 1,
    name: "Seu Nome",
    profession: "Sua Profissão",
    image: "/assets/img/team/team-1.jpg",
    // ... outros campos
  }
];
```

## 🚀 Deploy no GitHub

**IMPORTANTE:** Para fazer o deploy deste projeto no GitHub, siga estes passos:

1. **Crie um novo repositório no GitHub:**
   - Acesse [github.com](https://github.com)
   - Clique em "New repository"
   - Nome sugerido: `it-solution-nextjs`
   - Deixe como público ou privado conforme preferir
   - **NÃO** inicialize com README, .gitignore ou licença

2. **O projeto já está configurado localmente com Git:**
   - Repositório Git inicializado ✅
   - Arquivos commitados ✅
   - Branch main configurado ✅
   - Remote origin configurado ✅

3. **Após criar o repositório no GitHub, execute:**
   ```bash
   git push -u origin main
   ```

### Deploy em Plataformas

#### Vercel (Recomendado)
1. Conecte seu repositório GitHub ao Vercel
2. Deploy automático a cada push

#### Netlify
1. Conecte seu repositório ao Netlify
2. Configure o comando de build: `npm run build`

## 📝 Licença

Este projeto está sob a licença MIT.

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

---

**Desenvolvido com ❤️ usando Next.js**
