// WhatsApp Privacy BredCompany - Popup Logic with i18n

const DEFAULTS = {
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

// Aplicar traduções
function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const message = chrome.i18n.getMessage(key);

        if (message) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = message;
            } else {
                element.textContent = message;
            }
        }
    });

    // Atualizar título da página
    document.title = chrome.i18n.getMessage('popupTitle') || 'WhatsApp Privacy';

    console.log('🌐 Idioma aplicado:', chrome.i18n.getUILanguage());
}

document.addEventListener('DOMContentLoaded', async () => {
    // Aplicar traduções primeiro
    applyTranslations();

    // Tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(tab.dataset.tab).classList.add('active');
        });
    });

    // Load settings
    const settings = await chrome.storage.sync.get(DEFAULTS);

    // Blur Intensity Slider
    const intensitySlider = document.getElementById('blurIntensity');
    const blurValue = document.getElementById('blurValue');

    intensitySlider.value = settings.blurIntensity;
    blurValue.textContent = settings.blurIntensity + 'px';

    intensitySlider.addEventListener('input', async (e) => {
        const value = e.target.value;
        blurValue.textContent = value + 'px';
        await chrome.storage.sync.set({ blurIntensity: parseInt(value) });
        notifyContentScript();
    });

    // Toggle All
    const toggleAll = document.getElementById('toggleAll');
    toggleAll.checked = settings.toggleAll;

    toggleAll.addEventListener('change', async (e) => {
        const enabled = e.target.checked;

        // Ativar/desativar todos os toggles individuais
        document.querySelectorAll('.item:not(.master):not(.intensity) input[type="checkbox"]').forEach(toggle => {
            toggle.checked = enabled;
        });

        // Salvar tudo
        const newSettings = {
            toggleAll: enabled,
            blurMessages: enabled,
            blurMessagePreviews: enabled,
            blurNames: enabled,
            blurProfilePics: enabled,
            blurMedia: enabled,
            blurMediaGallery: enabled
        };

        await chrome.storage.sync.set(newSettings);
        notifyContentScript();
    });

    // Individual toggles
    const toggles = {
        blurMessages: document.getElementById('blurMessages'),
        blurMessagePreviews: document.getElementById('blurMessagePreviews'),
        blurNames: document.getElementById('blurNames'),
        blurProfilePics: document.getElementById('blurProfilePics'),
        blurMedia: document.getElementById('blurMedia'),
        blurMediaGallery: document.getElementById('blurMediaGallery'),
        blurEntire: document.getElementById('blurEntire')
    };

    // Set initial states
    Object.keys(toggles).forEach(key => {
        if (toggles[key]) {
            toggles[key].checked = settings[key];

            toggles[key].addEventListener('change', async (e) => {
                await chrome.storage.sync.set({ [key]: e.target.checked });
                notifyContentScript();
            });
        }
    });
});

async function notifyContentScript() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (tab?.url?.includes('whatsapp.com')) {
            const settings = await chrome.storage.sync.get(DEFAULTS);
            await chrome.tabs.sendMessage(tab.id, {
                action: 'updateSettings',
                settings: settings
            });
        }
    } catch (err) {
        console.log('Could not notify content script:', err);
    }
}
