# Checklist de Submissão - Chrome Web Store

## ✅ Pré-Requisitos
- [x] Conta de desenvolvedor Google criada
- [x] Taxa de $5 paga

## 📁 Arquivos para o Pacote ZIP

### Incluir no ZIP:
- [x] manifest.json
- [x] background.js
- [x] content.js
- [x] popup.html
- [x] popup.js
- [x] popup.css
- [x] styles.css
- [x] _locales/pt_BR/messages.json
- [x] _locales/en/messages.json
- [x] icons/icon16.png
- [x] icons/icon48.png
- [x] icons/icon128.png

### NÃO Incluir no ZIP:
- [ ] README.md
- [ ] PRIVACY_POLICY.md
- [ ] STORE_DESCRIPTION_PT.md
- [ ] STORE_DESCRIPTION_EN.md
- [ ] store-assets/ (se existir)
- [ ] .git/ (se existir)
- [ ] node_modules/ (se existir)

## 📋 Informações Necessárias para Submissão

### Informações Básicas:
- **Nome da Extensão:** WhatsApp Privacy BredCompany
- **Versão:** 2.0.0
- **Idiomas:** Português (BR) e English

### Descrição Curta (PT-BR):
```
Proteja sua privacidade no WhatsApp Web com desfoque inteligente. Revele conteúdo ao passar o mouse.
```

### Descrição Curta (EN):
```
Protect your WhatsApp Web privacy with smart blur. Reveal content on hover.
```

### Categoria Sugerida:
- Produtividade
- Ferramentas

### Política de Privacidade:
**IMPORTANTE:** A política de privacidade precisa estar em uma URL pública!

Opções:
1. Criar GitHub Pages neste repositório
2. Usar GitHub raw link (menos profissional)
3. Hospedar em site próprio

Link temporário (usando raw):
```
https://raw.githubusercontent.com/[usuario]/[repositorio]/main/PRIVACY_POLICY.md
```

### Screenshots Necessários:
Você precisará criar 3-5 screenshots (1280x800 ou 640x400 pixels):
1. Interface do popup da extensão
2. WhatsApp Web com blur ativado
3. Demonstração do hover reveal
4. Diferentes níveis de intensidade
5. Modo emergência (opcional)

## 🎯 Passos para Criar o ZIP

Execute no terminal (PowerShell):
```powershell
# Navegar até o diretório da extensão
cd "C:\Users\Anderson\Documents\extensão WA Web Plus FEITO COM IA"

# Criar ZIP apenas com os arquivos necessários
Compress-Archive -Path manifest.json,background.js,content.js,popup.html,popup.js,popup.css,styles.css,_locales,icons -DestinationPath whatsapp-privacy-v2.0.0.zip -Force
```

## 📸 Criando Screenshots

1. Abra o WhatsApp Web
2. Ative a extensão
3. Use Windows + Shift + S para capturar telas
4. Salve em formato PNG
5. Redimensione para 1280x800 ou 640x400 se necessário

### Screenshots Sugeridos:
1. **Popup Interface** - Captura do popup com todos os controles visíveis
2. **Blur in Action** - WhatsApp com mensagens e fotos desfocadas
3. **Hover Reveal** - Mouse sobre elemento mostrando revelação
4. **Settings** - Diferentes intensidades de blur

## 🚀 Checklist Final Antes de Submeter

### Validação Técnica:
- [ ] Testar extensão em modo desenvolvedor
- [ ] Verificar todas as funcionalidades (blur messages, names, photos)
- [ ] Testar mudança de idiomas (PT-BR ↔ EN)
- [ ] Confirmar que não há erros no console
- [ ] Validar que o ZIP contém todos os arquivos

### Documentação:
- [x] Política de privacidade criada
- [ ] Política de privacidade hospedada em URL pública
- [x] Descrições PT-BR e EN prontas
- [x] Nome e branding corretos

### Assets Visuais:
- [ ] 3-5 screenshots criados
- [ ] Screenshots em formato PNG
- [ ] Dimensões corretas (1280x800 ou 640x400)
- [ ] Ícones validados (16x16, 48x48, 128x128)

### Informações da Listing:
- [ ] Categoria selecionada
- [ ] Descrição curta (max 132 caracteres)
- [ ] Descrição detalhada
- [ ] URL da política de privacidade

## ⚠️ Pontos de Atenção

1. **Política de Privacidade:** Deve estar acessível publicamente ANTES de submeter
2. **Screenshots:** São obrigatórios, mínimo de 1, recomendado 3-5
3. **Nome "WhatsApp":** Pode haver restrições - estar preparado para mudar se necessário
4. **Tempo de Revisão:** 1-3 dias úteis (pode levar mais)
5. **Possíveis Rejeições:** Estar preparado para ajustar com base no feedback

## 📧 Email de Contato

**ATUALIZAR** em PRIVACY_POLICY.md antes de hospedar:
- Substituir `[your-email@example.com]` por email real
- Substituir `[repository-url]` por URL do repositório

## 🎉 Após Aprovação

- [ ] Testar instalação via Chrome Web Store
- [ ] Atualizar README.md com link da Store
- [ ] Adicionar badge da Chrome Web Store
- [ ] Compartilhar com usuários!
