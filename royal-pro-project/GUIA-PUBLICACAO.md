# 🚀 GUIA DE PUBLICAÇÃO — ROYAL PRO AGENCY
### Sem precisar saber programar. Siga passo a passo.

---

## O QUE VOCÊ VAI PRECISAR

- Um computador (Windows ou Mac)
- Conexão com internet
- Cerca de 45 minutos
- Custo total: R$ 0,00 (tudo gratuito)

---

## VISÃO GERAL DO QUE VAI ACONTECER

```
Seu computador  →  GitHub (guarda o código)  →  Vercel (publica o site)
                                                        ↕
                                              Supabase (banco de dados)
```

Depois de publicado:
- **Você** acessa de qualquer lugar pelo celular ou computador
- **Seu sócio** acessa de qualquer lugar do mundo
- **Dados compartilhados** em tempo real entre vocês dois

---

## PARTE 1 — INSTALAR O NODE.JS (5 minutos)

O Node.js é um programa que transforma nosso código em site.

**Passo 1:** Acesse **nodejs.org**

**Passo 2:** Clique no botão verde grande escrito **"LTS"** (versão recomendada)

**Passo 3:** Baixe e instale normalmente (Next, Next, Finish)

**Passo 4:** Para verificar se funcionou:
- Windows: Aperte `Windows + R`, digite `cmd`, aperte Enter
- Mac: Abra o "Terminal" (busque no Spotlight)
- Digite: `node --version`
- Deve aparecer algo como: `v20.11.0` ✅

---

## PARTE 2 — CRIAR CONTA NO GITHUB (5 minutos)

O GitHub é onde o código do site fica guardado na nuvem.

**Passo 1:** Acesse **github.com**

**Passo 2:** Clique em **"Sign up"**

**Passo 3:** Crie sua conta com seu e-mail
- Anote seu usuário e senha

**Passo 4:** Confirme o e-mail que chegou na sua caixa

---

## PARTE 3 — COLOCAR O PROJETO NO GITHUB (10 minutos)

**Passo 1:** Baixe e instale o **GitHub Desktop** em **desktop.github.com**
- É um programa visual, sem precisar digitar comandos

**Passo 2:** Abra o GitHub Desktop e faça login com sua conta

**Passo 3:** Clique em **"Add an Existing Repository from your Hard Drive"**
- Clique em **"Choose..."**
- Navegue até a pasta **royal-pro-project** (que você baixou)
- Clique em **"Select Folder"**

**Passo 4:** Clique em **"create a repository"** (link azul que vai aparecer)
- Name: `royal-pro-agency`
- Clique em **"Create Repository"**

**Passo 5:** Clique em **"Publish repository"** (botão azul no topo)
- Desmarque "Keep this code private" se quiser (pode deixar privado)
- Clique em **"Publish Repository"**

✅ Seu código agora está no GitHub!

---

## PARTE 4 — CRIAR CONTA NO VERCEL (5 minutos)

O Vercel publica o site na internet gratuitamente.

**Passo 1:** Acesse **vercel.com**

**Passo 2:** Clique em **"Sign Up"**

**Passo 3:** Clique em **"Continue with GitHub"**
- Autorize o Vercel a acessar seu GitHub

✅ Conta criada!

---

## PARTE 5 — PUBLICAR O SITE NO VERCEL (5 minutos)

**Passo 1:** No Vercel, clique em **"Add New Project"**

**Passo 2:** Você verá o repositório `royal-pro-agency` na lista
- Clique em **"Import"**

**Passo 3:** Na tela de configuração:
- Framework Preset: selecione **Vite**
- Deixe todo o resto como está

**Passo 4:** Clique em **"Deploy"**

**Aguarde 2-3 minutos...** 🎉

**Passo 5:** O Vercel vai mostrar uma tela de confetti com o link do seu site!
- O link será algo como: `royal-pro-agency.vercel.app`
- Clique nele para ver seu site no ar!

✅ **SEU SITE ESTÁ PUBLICADO!**

---

## PARTE 6 — CRIAR BANCO DE DADOS NO SUPABASE (10 minutos)

Agora vamos conectar o banco de dados para os dados ficarem salvos na nuvem.

**Passo 1:** Acesse **supabase.com**

**Passo 2:** Clique em **"Start your project"**

**Passo 3:** Faça login com sua conta do GitHub

**Passo 4:** Clique em **"New Project"**
- Organization: seu nome de usuário
- Project name: `royal-pro-agency`
- Database Password: crie uma senha forte (ANOTE essa senha!)
- Region: **South America (São Paulo)**
- Clique em **"Create new project"**

**Aguarde 2 minutos enquanto o banco é criado...**

**Passo 5:** Quando terminar, clique em **"Project Settings"** (ícone de engrenagem no menu lateral)

**Passo 6:** Clique em **"API"**

**Passo 7:** Você vai ver dois valores importantes. **COPIE e SALVE os dois:**
```
Project URL: https://xxxxxxxxxxx.supabase.co
anon public key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## PARTE 7 — CONECTAR SUPABASE AO VERCEL (5 minutos)

**Passo 1:** Volte ao **Vercel** e abra seu projeto `royal-pro-agency`

**Passo 2:** Clique em **"Settings"** (menu superior)

**Passo 3:** Clique em **"Environment Variables"** no menu lateral

**Passo 4:** Adicione as duas variáveis (clique em "Add" para cada uma):

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Cole o Project URL do Supabase |
| `VITE_SUPABASE_ANON_KEY` | Cole a anon public key do Supabase |

**Passo 5:** Clique em **"Save"**

**Passo 6:** Vá em **"Deployments"** e clique em **"Redeploy"** no último deploy

---

## PARTE 8 — CRIAR AS TABELAS DO BANCO (5 minutos)

**Passo 1:** No Supabase, clique em **"SQL Editor"** no menu lateral (ícone de banco de dados)

**Passo 2:** Clique em **"New query"**

**Passo 3:** Cole o código abaixo e clique em **"Run"**:

```sql
-- Tabela de Jogadores
create table jogadores (
  id uuid default gen_random_uuid() primary key,
  nome text, nascimento text, idade text, nacionalidade text,
  posicao text, clube text, contrato text, telefone text,
  whatsapp text, email text, instagram text, video text,
  status text default 'Jogador Ativo', notas text,
  created_at timestamp default now()
);

-- Tabela de Prospectos
create table prospectos (
  id uuid default gen_random_uuid() primary key,
  nome text, idade text, nacionalidade text, posicao text,
  clube text, contato text, indicado_por text, interesse text,
  proxima_acao text, video text, status text default 'Novo Prospecto',
  notas text, created_at timestamp default now()
);

-- Tabela de Contatos de Clubes (CRM)
create table crm_contatos (
  id uuid default gen_random_uuid() primary key,
  nome text, clube text, pais text, liga text, cargo text,
  telefone text, whatsapp text, email text, instagram text,
  relacionamento text default 'Frio', ultimo_contato text,
  proximo_follow_up text, necessidades text,
  status text default 'Novo Contato', notas text,
  created_at timestamp default now()
);

-- Tabela de Atividades
create table atividades (
  id uuid default gen_random_uuid() primary key,
  data text, tipo text, contato text, clube text,
  feito_por text, notas text, proxima_acao text,
  created_at timestamp default now()
);

-- Tabela de Follow-ups
create table follow_ups (
  id uuid default gen_random_uuid() primary key,
  contato text, clube text, motivo text, vencimento text,
  notas text, status text default 'Pendente', tipo text,
  created_at timestamp default now()
);

-- Permitir acesso público (por enquanto)
alter table jogadores enable row level security;
alter table prospectos enable row level security;
alter table crm_contatos enable row level security;
alter table atividades enable row level security;
alter table follow_ups enable row level security;

create policy "Acesso total" on jogadores for all using (true);
create policy "Acesso total" on prospectos for all using (true);
create policy "Acesso total" on crm_contatos for all using (true);
create policy "Acesso total" on atividades for all using (true);
create policy "Acesso total" on follow_ups for all using (true);
```

**Passo 4:** Deve aparecer **"Success. No rows returned"** — isso é normal e significa que funcionou! ✅

---

## PARTE 9 — DOMÍNIO PRÓPRIO (OPCIONAL)

Se quiser ter **royalproagency.com** em vez de **royalpro.vercel.app**:

**Opção A — Namecheap (mais barato):**
1. Acesse **namecheap.com**
2. Busque `royalproagency.com`
3. Compre (cerca de R$ 50-70/ano)
4. No Vercel → Settings → Domains → Add domain → royalproagency.com
5. Siga as instruções do Vercel para apontar o domínio

**Opção B — GoDaddy (mais conhecido):**
- Mesmo processo, preço similar

---

## COMO DAR ACESSO AO SEU SÓCIO

**Passo 1:** No Vercel, vá em **Settings → Members**

**Passo 2:** Clique em **"Invite"** e coloque o e-mail do seu sócio

**Passo 3:** Ele recebe um e-mail, aceita o convite e já tem acesso

**Para o sistema interno:**
- Os dois acessam pelo mesmo link do site
- Clicam em "LOGIN"
- Usam as credenciais configuradas

---

## SE PRECISAR DE AJUDA

Se travar em qualquer etapa, volte aqui e diga em qual passo parou. Resolvo com você.

---

## RESUMO FINAL DE CUSTOS

| Serviço | Custo |
|---------|-------|
| GitHub | **Grátis** |
| Vercel (hospedagem) | **Grátis** |
| Supabase (banco de dados) | **Grátis** (até 500MB) |
| Domínio .com (opcional) | ~R$ 60/ano |
| **TOTAL** | **R$ 0** (sem domínio) |

---

*Royal Pro Agency — Guia gerado em maio de 2026*
