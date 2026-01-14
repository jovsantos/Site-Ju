# 💜 Site Presente de Aniversário

Repositório do projeto é um site romântico e interativo desenvolvido como presente de aniversário.  
O objetivo é criar um cantinho digital com cartinha, timeline, joguinhos e surpresas especiais, acessado pelo celular via QR Code ou computador.

---

## 📸 Demonstração

> 🔗 **Site em produção:** https://mundo-ju-jo.vercel.app/index.html  
> 📦 **Repositório:** https://github.com/jovsantos/Site-Ju

---

## 🎯 Objetivo do Projeto

Este projeto foi pensado para:

- Reunir **momentos marcantes** do relacionamento em um só lugar.
- Criar uma experiência **interativa**, e não apenas um texto estático.
- Ser fácil de acessar por qualquer pessoa (basta escanear o QR Code).
- Servir também como aprendizado em **HTML, CSS e JavaScript** e deploy na **Vercel**.

---

## 🧱 Estrutura do Projeto


Site-Ju/
└── html/                 # Diretório raiz usado na Vercel
    ├── index.html        # Página inicial (cartinha + envelope + player)
    ├── timeline.html     # Linha do tempo com fotos e contador de tempo
    ├── quiz.html         # Quiz, jogo da memória e vales de mimos
    ├── flor.html         # Tela da tulipa/surpresa

    ├── css/              # Estilos separados por página
    │   ├── index.css
    │   ├── timeline.css
    │   ├── quiz.css
    │   └── flor.css

    ├── js/               # Scripts de interações
    │   ├── index.js
    │   ├── timeline.js
    │   ├── quiz.js
    │   └── flor.js

    ├── img/              # Imagens, fotos do casal, ícones, etc.
    └── audio/            # Músicas e efeitos sonoros (ex: envelope.mp3)

*O diretório html/foi configurado como Root Directory do projeto no Vercel.*

## 🌟 Funcionalidades
###  💌 Cartinha Interativa ( index.html)

* Animação de envelope que abre para revelar a mensagem.

* Player de música com playlist e controle de volume.

* Botão para ir para “nosso mundo” (demais páginas do site).

### 🕒 Linha do Tempo ( timeline.html)

* O contador mostra quanto tempo o casal está junto (anos, meses, dias, horas etc.).

* Linha do tempo com eventos marcantes e fotos reais .

* Seção de bodas , mostrando marcos futuros do relacionamento.

### 🎲 Quiz, Memória & Mimos ( quiz.html)

* Quiz com perguntas sobre a história do casal.

* Jogo da memória com fotos, contagem de esforço e melhor registro.

* Sessão de “Vales & Mimos” , com carrinhos clicáveis ​​que revelam recompensas.

### 🌷 Tulipa Surpresa ( flor.html)

* Animação de uma tulipa com corações flutuando.

* Reprodutor de música integrado.

* Navegação lateral para voltar às outras partes do site.

## 🛠️ Tecnologias Utilizadas
| Tecnologia | Descrição |
| :--- | :--- |
|
| **![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)** | Estilos, Responsividade e Animações. |
|![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white) |  Implantar e hospedagem do site estático.  |
| **![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)** | Estrutura das páginas. |
| **![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)** | Lógica do player, Quiz, Memória, Contador e Interações. |
| **![Visual Studio Code](https://img.shields.io/badge/Visual%20Studio%20Code-0078d7.svg?style=for-the-badge&logo=visual-studio-code&logoColor=white)** | Ambiente de Desenvolvimento Integrado (IDE) principal para compilar e executar os projetos. |

## 🚀 Como Executar o Projeto Localmente
1. **Clone o Repositório**

   ```bash
   git clone https://github.com/jovsantos/Site-Ju.git
   ```
   ```bash
   cd Site-Ju/html
   ```
2. **Abrir no navegador**

* Clique duas vezes em index.html, ou

* Use um servidor local (ex: extensão Live Server no VS Code).

## ☁️ Implante na Vercel
**Configuração usada:**

* Plataforma: Vercel

* Tipo de projeto: Site estático

* Diretório raiz: html/

**Fluxo de deploy:**

1. Alterações são feitas em arquivos dentro de html/.

2. É feito git adde para o diretor da filial git commit. git push

3. A Vercel cria automaticamente um novo deploy e atualiza https://mundo-ju-jo.vercel.app/index.html.

## 📌 Possiveis Melhorias Futuras
* Adicione favicon e ícone personalizados. 

* Criar imagem de visualização (Open Graph) para compartilhamento em redes sociais.

* Incluir novas fases no quiz e mais eventos na timeline.

* Adaptar para outros tipos de dados especiais (aniversário de namoro, casamento etc.).

### ✍️ Autor
---
**👤 João Vitor dos Santos Ferreira**

[![GitHub Badge](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/jovsantos)
[![LinkedIn Badge](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jo%C3%A3o-vitor-dos-santos-ferreira-b87566374/)

Projeto desenvolvido por João como presente de aniversário.
Mais que um código, é um registro de memórias e de muito carinho.💜