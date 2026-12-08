# UmaLojaVirtual — Landing Page

Landing page comercial de e-commerce fictício, desenvolvida como projeto final da disciplina **Criação de Páginas** (CEPRU / UNISC).

---

## 1. Descrição Geral

Este projeto consiste em uma **Landing Page completa**, construída exclusivamente com **HTML e CSS**, aplicando as etapas de planejamento, estruturação semântica, estilização, layout e responsividade.

### Tema escolhido
**Loja virtual de produtos eletrônicos e tecnologia** — UmaLojaVirtual.

A página apresenta:
- Banner institucional
- Apresentação da loja
- Carrossel de produtos em destaque
- Popups com detalhes e preços
- Seção “Sobre Nós” (missão, visão e valores)
- Formulário de contato
- Rodapé com créditos

---

## 2. Requisitos Atendidos

### 2.1 Estrutura HTML e Semântica
- Uso correto de `<header>`, `<main>`, `<section>`, `<nav>` e `<footer>`
- Hierarquia de títulos (`<h1>` a `<h3>`)
- Textos organizados em parágrafos e listas
- Âncoras internas para navegação entre seções

### 2.2 Conteúdo Mínimo (4+ seções)
| Seção              | Conteúdo                                      |
|--------------------|-----------------------------------------------|
| Hero / Home        | Banner + texto de boas-vindas                 |
| Produtos           | Carrossel de produtos com popups de detalhe   |
| Sobre Nós          | Missão, visão, valores + imagem ilustrativa   |
| Contato            | Formulário de mensagem                        |
| Rodapé             | Créditos e direitos reservados                |

### 2.3 Formulário
O formulário de contato contém:
- `<label>` associados aos campos
- `<input type="text">` e `<input type="email">`
- `<textarea>` para mensagem
- `<select>` com opções de assunto (Dúvida, Suporte, Elogio)
- Botão de envio (`<button type="submit">`)

> O `action` do formulário não envia dados reais (conforme permitido pelo enunciado).

### 2.4 CSS Externo
Todo o estilo está no arquivo `css/style.css`, importado no `<head>`.

O CSS inclui:
- Definição de cores, fontes e tamanhos
- Estilos para textos, botões e seções
- Uso de **classes** e **IDs**
- Box Model (margin, padding, border)
- **Flexbox** em várias áreas (header, cards, sobre, formulário)
- **Media queries** para responsividade (tablet e mobile)

---

## 3. Personalização e Identidade Visual

### Paleta de cores
| Cor              | Hex       | Uso                          |
|------------------|-----------|------------------------------|
| Azul principal   | `#1d1ceb` | Header, títulos, botões      |
| Azul escuro      | `#001b85` | Hover e menu mobile          |
| Verde            | `#198754` | Preços e feedback positivo   |
| Vermelho         | `#cd2020` | Preços antigos riscados      |
| Fundo            | `#f6f6f6` | Background da página         |

### Tipografia
Fonte padrão do sistema (`Segoe UI`, Arial, Helvetica) para boa legibilidade e carregamento rápido.

### Imagens
- Banners desktop e mobile
- 7 imagens de produtos
- Ícone de alvo (seção Sobre)
- Ícone hamburger (menu mobile)
- Favicon personalizado

---

## 4. Funcionalidades Bônus Implementadas

- [x] Efeitos de **hover** nos cards, botões e links
- [x] **Animações e transições** (carrossel infinito, abertura de popups)
- [x] **Favicon** personalizado
- [x] **Menu responsivo** (hamburger no mobile)
- [x] **Scroll suave** (`scroll-behavior: smooth`)
- [x] **Variáveis CSS** (`:root`)
- [x] Galeria/carrossel com **Flexbox**
- [x] Popups de detalhe dos produtos (CSS `:target`)
- [x] Feedback visual nos botões “Comprar” e envio do formulário (JS leve)

---

## 5. Estrutura de Pastas
UmaLojaVirtual/

├── index.html              # Página principal

├── favicon.ico             # Ícone da aba

├── README.md               # Este arquivo

├── css/

│   └── style.css           # Estilos externos

├── js/

│   └── main.js             # Interações leves (opcional)

└── assets/

├── banner/

│   ├── Banner.png

│   └── BannerMobile.png

├── icons/

│   ├── Alvo.png

│   └── Hamburger.png

└── produtos/

├── Produto1.jpeg

├── Produto2.jpeg

├── Produto3.jpeg

├── Produto4.jpeg

├── Produto5.jpeg

├── Produto6.jpeg

└── Produto7.jpeg


---

## 6. Como visualizar

1. Extraia a pasta `UmaLojaVirtual`
2. Abra o arquivo `index.html` em qualquer navegador moderno
3. Teste a responsividade redimensionando a janela ou usando o DevTools (F12)

Não é necessário servidor local — o projeto funciona abrindo o HTML diretamente.

---

## 7. Critérios de Avaliação (referência)

| Critério                        | Peso  | Status |
|---------------------------------|-------|--------|
| HTML semântico                  | 30%   | ✓      |
| CSS + identidade visual         | 30%   | ✓      |
| Layout básico (Box Model)       | 20%   | ✓      |
| Flexbox + responsividade        | 10%   | ✓      |
| Coerência com briefing/wireframe| 5%    | ✓      |
| Criatividade                    | 5%    | ✓      |

Funcionalidades bônus foram implementadas para agregar valor à nota final.

---

## 8. Autor

Projeto desenvolvido para a disciplina **Criação de Páginas**  
Centro de Educação Profissional da UNISC (CEPRU)  
Professora: Caroline Paula da Rosa
Aluno: Gabriel Cunha Iochims

---

© 2025 UmaLojaVirtual. Todos os direitos reservados.
