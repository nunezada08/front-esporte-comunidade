# ArenaPulse — Front-end (Esporte e Comunidade)

Interface web do projeto **Esporte e Comunidade**, desenvolvido como projeto final do curso. O sistema conecta atletas e organizadores: o atleta encontra partidas, se inscreve (com fila de espera), faz check-in e reserva quadras; o organizador cadastra modalidades e espaços, acompanha participantes e confirma presenças.

- **Sistema publicado:** https://esporte-comunidade-front.onrender.com
- **API (back-end):** https://esporte-comunidade-api.onrender.com — repositório: https://github.com/Thales971/Projeto-Esporte-e-comunidade-backs
- **Manual do usuário:** [docs/manual/MANUAL.md](docs/manual/MANUAL.md) (PDF na mesma pasta)

> O site roda na hospedagem gratuita do Render: o primeiro acesso após um período parado pode levar de 30 a 60 segundos.

## Tecnologias

- React 19 + Vite
- Tailwind CSS 4
- react-router-dom (rotas), zod (validação), react-icons e lucide-react (ícones)
- Leaflet / react-leaflet (mapa com OpenStreetMap)
- Comunicação com a API via `fetch` (sem bibliotecas HTTP extras)

## Como rodar

Pré-requisitos: Node.js 20 ou superior e a API acessível (a de produção ou uma local).

```bash
# 1. instalar as dependências
npm install

# 2. configurar a URL da API
cp .env.example .env
# edite o .env se necessário:
# VITE_API_URL=https://esporte-comunidade-api.onrender.com/api

# 3. iniciar em modo de desenvolvimento
npm run dev
```

Outros comandos: `npm run build` (gera a pasta `dist`) e `npm run lint`.

Para usar uma API local, defina `VITE_API_URL=http://localhost:3001/api` (veja o README do back-end).

## Contas de demonstração

| Perfil | E-mail | Telefone | Senha |
|---|---|---|---|
| Atleta | atleta@teste.com | 11999990001 | 123456 |
| Organizador | organizador@teste.com | 11999990002 | 123456 |

O login aceita **e-mail ou telefone** (com ou sem máscara).

## Páginas

| Rota | Perfil | Descrição |
|---|---|---|
| `/` | Público | Página inicial com vídeo de fundo (toca sozinho) e próximas partidas, sem login |
| `/entrar` | Público | Login (e-mail ou telefone) e criação de conta (`/entrar?modo=criar`) |
| `/atleta/atividades` | Atleta | Minhas atividades: partidas inscritas, fila de espera (com opção de sair), partidas concluídas, avaliação e minhas reservas de quadra (com cancelamento) |
| `/atleta/explorar` | Atleta | Explorar: partidas em cartões com busca e filtros (bairro, vagas, data e modalidade), inscrição, fila de espera e cancelamento |
| `/atleta/quadra` | Atleta | Detalhe da partida: vagas, regras, mapa e participantes |
| `/atleta/espacos` | Atleta | Espaços e quadras: busca e reserva de horários |
| `/atleta/comunidades` | Atleta | Comunidade: partidas, organizadores bem avaliados e avaliações |
| `/atleta/perfil` | Atleta | Perfil e foto |
| `/organizador/esportes` | Organizador | Modalidades esportivas e cadastro de modalidades (criar, editar, excluir) |
| `/organizador/eventos` | Organizador | Meus eventos: criar, editar, cancelar (avisa os inscritos) e excluir; minhas reservas de quadra (com cancelamento) |
| `/organizador/espacos` | Organizador | Espaços, quadras, reservas e cadastro de locais (criar, editar, excluir) |
| `/organizador/participantes` | Organizador | Participantes, lista de espera e check-in |
| `/organizador/perfil` | Organizador | Perfil e foto |

Em todas as telas o sino do cabeçalho mostra as **notificações** (inscrição confirmada, promoção da fila, evento cancelado) e permite marcar todas como lidas. Endereços inexistentes mostram uma página 404.

**Modo claro e escuro:** botão lua/sol no cabeçalho, na página inicial e no login. Sem escolha salva, segue o tema do sistema; a escolha fica no `localStorage`. As cores escuras ficam num bloco único do `src/index.css` (classe `dark` no `<html>`).

**Responsividade:** sem rolagem lateral de 360 a 1440 px; em tela de toque, botões e campos têm pelo menos 44 px.

## Estrutura

```
src/
  pages/        telas (Atleta, Organizador, Login)
  components/   componentes compartilhados (cabeçalho, rodapé etc.)
  services/     acesso à API (api.js, authService.js, esporteService.js)
docs/manual/    manual do usuário com capturas de tela
```

## Equipe

Projeto da **equipe Pugiles** (turma 2TDS2, professor Eduardo Cesar Correia): Thales, Vitor Boehm, Vitor Nunes, Lucas Tavares, Henrico e Kaike.
