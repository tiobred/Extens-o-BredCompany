// WA Web Plus - Background Service Worker

// Inicializar configurações padrão na instalação
chrome.runtime.onInstalled.addListener(async (details) => {
    if (details.reason === 'install') {
        // Configurações padrão
        await chrome.storage.sync.set({
            isEnabled: true,
            blurLevel: 'medium'
        });

        console.log('WA Web Plus installed with default settings');
    } else if (details.reason === 'update') {
        console.log('WA Web Plus updated to version', chrome.runtime.getManifest().version);
    }
});

// Gerenciar mensagens entre popup e content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getSettings') {
        chrome.storage.sync.get(['isEnabled', 'blurLevel'], (data) => {
            sendResponse(data);
        });
        return true; // Indica resposta assíncrona
    }
});

// Monitorar mudanças no storage
chrome.storage.onChanged.addListener((changes, namespace) => {
    if (namespace === 'sync') {
        console.log('Settings changed:', changes);
    }
});

// Adicionar ícone de ação na barra de ferramentas
chrome.action.onClicked.addListener((tab) => {
    // O popup já é configurado no manifest, este é um fallback
    if (tab.url && tab.url.includes('web.whatsapp.com')) {
        console.log('Extension active on WhatsApp Web');
    }
});
