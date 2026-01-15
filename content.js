// WhatsApp Privacy - Professional Grade v2.0
// Com logging detalhado e seletores robustos

console.log('🟢 WhatsApp Privacy v2.0 - Professional Grade');

let config = {
  toggleAll: true,
  blurIntensity: 10,
  blurMessages: true,
  blurMessagePreviews: true,
  blurNames: true,
  blurProfilePics: true,
  blurMedia: true,
  blurMediaGallery: true,
  blurEntire: false
};

// Sistema de Seletores Múltiplos (fallback automático)
const SELECTORS = {
  messages: [
    // APENAS mensagens dentro da área de chat (#main)
    '#main div[data-id] span.selectable-text',
    '#main .message-in span.selectable-text',
    '#main .message-out span.selectable-text',
    '#main span.copyable-text span',
    // Genérico mas específico do main
    '#main span.selectable-text'
  ],

  previews: [
    // Prévias na lista = spans SEM atributo [title] (segunda linha da conversa)
    '#pane-side div[role="listitem"] span[dir]:not([title])',
    'div[role="listitem"] span._ak72:not([title])',
    'div[role="listitem"] span[class*="matched"]:not([title])',
    // Estrutura específica: segunda linha dentro do item
    'div[role="listitem"] > div > div > div:nth-child(2) span:not([title])',
    // Qualquer span na lista que não seja título e não seja selectable-text
    '#pane-side span[dir]:not([title]):not(.selectable-text)'
  ],

  profilePics: [
    // Lista lateral - TODAS as imagens
    '#pane-side img',
    // Alternativa: área de conversas
    'div[id*="pane"] img',
    // Header do chat
    'header img',
    // Genérico em divs de lista
    'div[role="listitem"] img',
    // Containers de célula
    'div[data-testid="cell-frame-container"] img'
  ],

  names: [
    // Nomes na lista = spans COM atributo [title] (primeira linha da conversa)
    '#pane-side div[role="listitem"] span[title]',
    '#pane-side span[dir="auto"][title]',
    'div[data-testid="cell-frame-title"] span[title]',
    // Header do chat - nome do contato/grupo
    'header span[title]',
    'header div[data-testid="conversation-info-header"] span[title]'
  ],

  media: [
    // Imagens blob
    'img[src^="blob:"]',
    // Imagens https
    '#main img[src^="https://"][crossorigin]',
    // Videos
    '#main video',
    // Containers de mídia
    'div[data-testid="image-thumb"]',
    'div[data-testid="video-thumb"]'
  ],

  mediaGallery: [
    'div[data-testid="media-gallery-viewer"] img',
    'div[data-testid="media-gallery"] img',
    'span[data-testid="media-gallery"] img'
  ]
};

// Carregar config
chrome.storage.sync.get(config, (data) => {
  config = { ...config, ...data };
  console.log('📋 Config carregada:', config);
  updateBlurIntensity();
});

// Escutar mudanças do popup
chrome.runtime.onMessage.addListener((req, sender, resp) => {
  if (req.action === 'updateSettings') {
    config = req.settings;
    console.log('🔄 Config atualizada:', config);
    updateBlurIntensity();
    resp({ success: true });
  }
  return true;
});

// Atualizar CSS variable de intensidade
function updateBlurIntensity() {
  document.documentElement.style.setProperty('--blur-px', config.blurIntensity + 'px');
  console.log(`🎚️ Intensidade: ${config.blurIntensity}px`);
}

// Função para encontrar elementos usando múltiplos seletores
function findElements(selectorArray) {
  const found = new Set();
  let successfulSelector = null;

  for (const selector of selectorArray) {
    try {
      const elements = document.querySelectorAll(selector);
      if (elements.length > 0) {
        elements.forEach(el => found.add(el));
        if (!successfulSelector) successfulSelector = selector;
      }
    } catch (e) {
      // Ignorar seletores inválidos
    }
  }

  return {
    elements: Array.from(found),
    selector: successfulSelector
  };
}

// Aplicar blur em elementos
function applyBlur(elements, categoryName) {
  let applied = 0;
  elements.forEach(el => {
    if (!el.classList.contains('wa-blur')) {
      el.classList.add('wa-blur');
      applied++;
    }
  });

  if (applied > 0) {
    console.log(`✅ ${categoryName}: ${applied} elementos borrados (${elements.length} total)`);
  }

  return applied;
}

// Remover blur de elementos
function removeBlur(elements, categoryName) {
  let removed = 0;
  elements.forEach(el => {
    if (el.classList.contains('wa-blur')) {
      el.classList.remove('wa-blur');
      removed++;
    }
  });

  if (removed > 0) {
    console.log(`❌ ${categoryName}: ${removed} elementos desborrados`);
  }
}

// Motor principal
let loopCount = 0;
setInterval(() => {
  loopCount++;

  // Log a cada 10 iterações (4 segundos)
  if (loopCount % 10 === 0) {
    console.log(`🔄 Loop rodando... (#${loopCount})`);
  }

  // MODO EMERGÊNCIA: Blur Everything
  if (config.blurEntire) {
    const app = document.querySelector('#app');
    if (app && !app.classList.contains('wa-blur-all')) {
      app.classList.add('wa-blur-all');
      console.log('🚨 BLUR TOTAL ATIVADO');
    }
    return; // Pular processamento individual
  } else {
    const app = document.querySelector('#app');
    if (app && app.classList.contains('wa-blur-all')) {
      app.classList.remove('wa-blur-all');
      console.log('✅ Blur total desativado');
    }
  }

  // 1. MENSAGENS
  const msgResult = findElements(SELECTORS.messages);
  if (config.blurMessages && msgResult.elements.length > 0) {
    applyBlur(msgResult.elements, '💬 Mensagens');
  } else if (!config.blurMessages) {
    removeBlur(msgResult.elements, '💬 Mensagens');
  }

  // 2. PRÉVIAS
  const previewResult = findElements(SELECTORS.previews);
  if (config.blurMessagePreviews && previewResult.elements.length > 0) {
    // Filtrar spans muito curtos (horários, etc)
    const validPreviews = previewResult.elements.filter(el => {
      return el.textContent && el.textContent.trim().length > 3;
    });
    applyBlur(validPreviews, '📝 Prévias');
  } else if (!config.blurMessagePreviews) {
    removeBlur(previewResult.elements, '📝 Prévias');
  }

  // 3. FOTOS DE PERFIL
  const photoResult = findElements(SELECTORS.profilePics);
  if (config.blurProfilePics && photoResult.elements.length > 0) {
    // Aplicar blur em TODAS as imagens encontradas (sem filtro de tamanho)
    applyBlur(photoResult.elements, '📷 Fotos Perfil');
  } else if (!config.blurProfilePics) {
    removeBlur(photoResult.elements, '📷 Fotos Perfil');
  }

  // 4. NOMES
  const nameResult = findElements(SELECTORS.names);
  if (config.blurNames && nameResult.elements.length > 0) {
    const validNames = nameResult.elements.filter(el => el.textContent.trim());
    applyBlur(validNames, '👤 Nomes');
  } else if (!config.blurNames) {
    removeBlur(nameResult.elements, '👤 Nomes');
  }

  // 5. MÍDIA
  const mediaResult = findElements(SELECTORS.media);
  if (config.blurMedia && mediaResult.elements.length > 0) {
    applyBlur(mediaResult.elements, '🖼️ Mídia');
  } else if (!config.blurMedia) {
    removeBlur(mediaResult.elements, '🖼️ Mídia');
  }

  // 6. GALERIA DE MÍDIA
  const galleryResult = findElements(SELECTORS.mediaGallery);
  if (config.blurMediaGallery && galleryResult.elements.length > 0) {
    applyBlur(galleryResult.elements, '🎞️ Galeria');
  } else if (!config.blurMediaGallery) {
    removeBlur(galleryResult.elements, '🎞️ Galeria');
  }

}, 400);

console.log('✅ Motor principal iniciado');
