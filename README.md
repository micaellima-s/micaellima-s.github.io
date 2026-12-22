<p align="center">
  <img src="img/banner.png" alt="Caderneta de Campo – caderneta digital para geologia sedimentar" width="100%">
</p>

<p align="center">
  <a href="https://micaellima-s.github.io"><img alt="Abrir o app" src="https://img.shields.io/badge/▶_Abrir_o_app-micaellima--s.github.io-1f6b4a?style=for-the-badge"></a>
  <a href="https://github.com/micaellima-s/micaellima-s.github.io/releases/latest/download/Caderneta-de-Campo.apk"><img alt="Baixar APK" src="https://img.shields.io/badge/Android-Baixar_APK-3ddc84?style=for-the-badge&logo=android&logoColor=white"></a>
</p>

<p align="center">
  <img alt="versão" src="https://img.shields.io/badge/versão-1.8.5-1f3a2e">
  <img alt="offline" src="https://img.shields.io/badge/funciona-100%25_offline-e9c46a">
  <img alt="PWA" src="https://img.shields.io/badge/PWA-instalável-5a0fc8">
  <img alt="plataformas" src="https://img.shields.io/badge/Android_·_iPhone_·_PC-navegador-7fb3d5">
  <img alt="sem cadastro" src="https://img.shields.io/badge/sem_cadastro-dados_só_no_aparelho-8a6a4a">
</p>

**Caderneta de Campo** é um aplicativo para descrever afloramentos de **rochas sedimentares** direto no campo, pelo celular, **sem precisar de internet**.
Ele substitui a caderneta de papel e as fichas dos **Apêndices 3, 7 e 8**: cada ponto já sai com GPS, camadas, medidas estruturais, fotos e perfil,
e no fim do dia tudo vira tabela para o ArcGIS/QGIS, relatório em PDF e pacote SIG.

> 📍 Funciona no **Android, iPhone e PC**, pelo navegador — e pode ser instalado na tela inicial como um app.

---

## 📲 Como usar

| Aparelho | Como instalar |
|---|---|
| **Android (APK)** | Baixe o [**Caderneta-de-Campo.apk**](https://github.com/micaellima-s/micaellima-s.github.io/releases/latest/download/Caderneta-de-Campo.apk), toque no arquivo e permita *instalar apps desta fonte*. |
| **Android (Chrome)** | Abra **[micaellima-s.github.io](https://micaellima-s.github.io)** → menu ⋮ → **Instalar app**. |
| **iPhone / iPad** | Abra no **Safari** → botão **Compartilhar** → **Adicionar à Tela de Início**. |
| **PC** | Abra **[micaellima-s.github.io](https://micaellima-s.github.io)** no Chrome ou Edge (dá para instalar pelo ícone na barra de endereço). |

> [!IMPORTANT]
> Abra o app **uma vez com internet** antes de ir para o campo. A partir daí ele fica guardado no aparelho e abre **sem sinal**.

<details>
<summary>📷 <b>QR code do app</b> (para slide, pôster ou para mostrar a um colega)</summary>
<p align="center"><img src="img/qr-app.png" alt="QR code para micaellima-s.github.io" width="360"></p>
<p align="center">Baixe a imagem: <a href="img/qr-app.png">img/qr-app.png</a>. O mesmo QR também fica dentro do app, em ⚙ Configurações → Compartilhar o app.</p>
</details>

> 🐞 Achou um problema ou tem uma sugestão? Use **⚙ Configurações → Relatar problema** no app ou abra uma [issue aqui](https://github.com/micaellima-s/micaellima-s.github.io/issues/new).

---

## 🖼 Telas

<p align="center">
  <img src="img/telas.png" alt="Telas do app: lista de pontos, ficha do ponto, camadas e medidas" width="100%">
</p>

## 📊 O que o app gera

<p align="center">
  <img src="img/saidas.png" alt="Perfil composto do dia, mapa do dia e estereograma" width="100%">
</p>

---

## ✨ Funcionalidades

### 📝 Descrição do afloramento
- Ficha completa do **Apêndice 3**: informações gerais, tipo de ponto (afloramento *in situ*, bloco rolado, solo, ponto de controle), tipo de afloramento, dimensões e observações.
- **Uma ficha por camada** (camada 1 = base), com as seções 1.1 a 1.13 e explicação (ⓘ) de cada item.
- Sugestão de classificação de arenitos (**Pettijohn**) a partir das porcentagens.
- Sugestões ao digitar (formação, membro, fácies, cor, equipe…) e aviso de nomes escritos de jeitos diferentes, com **🔤 Padronizar nomes**.
- **⟳ Repetir último ponto**, **copiar camadas** de outro ponto e **prefixo por equipe** (ex.: C01, C02…).

### 📍 GPS, bússola e fotos
- **GPS** do celular preenche X, Y, zona, datum e altitude, com **média de várias leituras**.
- **🧭 Bússola** para medir planos e linhas, com correção da **declinação magnética** e **modo rápido** (20–30 medidas seguidas).
- **📷 Fotos** por ponto e por camada, com ponto, data, coordenadas e direção da câmera gravados na imagem.
- **🛰 Trilha GPS** do caminhamento do dia (grava com o app aberto e a tela ligada; com a tela apagada ela para, e o app avisa).

### 🗺 Mapas offline
- Coloque a **carta topográfica** ou o **mapa geológico** e veja onde você está, **sem internet**.
- Aceita **GeoPDF** (vetorial ou com imagem — QGIS, ArcGIS, GDAL, TerraGo), **GeoTIFF**, **KMZ/KML** e **JPG/PNG** com arquivo de mundo.
- **📐 Georreferencie** scan, foto ou print da carta marcando cruzamentos da grade (com correção de perspectiva para foto tirada de lado).
- Datum **SIRGAS 2000/WGS84, SAD69 e Córrego Alegre**, com conversão para o GPS.
- **🎯 Pontos planejados** (importa KML/KMZ, GPX ou CSV) e **🧭 Ir até**: seta, distância, rumo e aviso de chegada.
- **📏 Régua**: distância, área e perímetro; trace **contatos, falhas e lineamentos** no mapa.

### 📊 Resultados
- **Perfil estratigráfico** do ponto e **perfil composto do dia** (lado a lado, pela altitude ou empilhado), com o nome de cada rocha na legenda.
- **Mapa do dia** e **estereograma** (Schmidt, hemisfério inferior).
- **📄 Relatório do dia em PDF** e **resumo da campanha** por dia e por unidade.
- Tabelas dos **Apêndices 7 e 8** em **CSV ou Excel (.xlsx)**, prontas para o ArcGIS.
- **Pacote SIG** (.zip): shapefiles em UTM (pontos, medidas, trilha, linhas, pontos planejados), **GeoJSON** e **GPX**.

### 🛡 Segurança dos dados
- Tudo fica **salvo no próprio aparelho**, na hora — sem conta, sem servidor.
- **Backup com um toque** e lembrete de backup; **importar backup** com prévia do que é novo, igual ou repetido.
- **🗑 Lixeira** por 30 dias com **↶ Desfazer**.
- O app pede ao navegador para **não apagar os dados** quando falta espaço e avisa quando o armazenamento está acabando.
- **☀ Modo sol** (alto contraste para usar no sol) e **modo escuro**.
- **🧪 Pontos de teste** para experimentar o app antes de ir a campo.

---

## 💾 Do celular para o computador

1. No celular: **⚙ Configurações → Backup completo** — gera um arquivo `.json` com os pontos, camadas, medidas e trilhas (e as fotos, se você quiser).
2. Envie o arquivo para o PC (WhatsApp, Drive, e-mail ou cabo).
3. No PC, abra **[micaellima-s.github.io](https://micaellima-s.github.io)** → **⚙ Configurações → Importar backup**.
4. Pronto: veja os pontos na tela grande e exporte tabelas, perfis, relatório e o pacote SIG.

> [!NOTE]
> Os dados **não saem do aparelho** sozinhos — nada é enviado para a internet. Faça backups com frequência:
> se o app for desinstalado ou os dados do navegador forem apagados, só o backup recupera os pontos.

---

## 🔒 Privacidade

O app não tem cadastro, anúncios nem rastreamento. Pontos, fotos e mapas ficam **somente no armazenamento do seu aparelho**.
A internet só é usada para abrir o app pela primeira vez e para receber atualizações.

## 🛠 Como funciona por dentro

- Um único arquivo `index.html` em **HTML, CSS e JavaScript puros**, sem bibliotecas externas
  (o leitor de PDF — [pdf.js](https://mozilla.github.io/pdf.js/) — vai embutido para abrir GeoPDF offline).
- **PWA**: `manifest.webmanifest` + `sw.js` (service worker) guardam o app no aparelho para uso offline.
- Dados em `localStorage` e `IndexedDB` (fotos e mapas).
- O APK Android é gerado com o [PWABuilder](https://www.pwabuilder.com) (Trusted Web Activity) e abre este mesmo site.

## 📋 Notas de versão

As novidades de cada versão aparecem dentro do app, em **⚙ Configurações → Sobre** (e num aviso na tela inicial logo depois de cada atualização).
Versão atual: **1.8.5**.

---

## 👤 Sobre o projeto

Desenvolvido por **Micael Lima** como projeto de **Iniciação Científica** em geologia sedimentar.

- 🎓 **Curso:** Geologia
- 🏛 **Instituição:** Universidade Federal do Oeste da Bahia (**UFOB**)
- 📚 **Orientação:** Marcelo Lima Pinto
- 🤝 **Coorientação:** Elainy do Socorro Farias Martins
- 🔬 **Grupo de pesquisa:** São Francisco

Sugestões e problemas: abra uma [*issue*](https://github.com/micaellima-s/micaellima-s.github.io/issues).
