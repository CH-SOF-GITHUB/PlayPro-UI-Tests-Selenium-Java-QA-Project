import {FullConfig} from "playwright/test";

/**
 * Créez un fichier global-setup.ts à la racine de votre dossier Playwright (à côté de playwright.config.ts)
 */

async function globalSetup(config: FullConfig) {
    console.log('🚀 [Global Setup] Début de toute la campagne de tests Playwright');
    // Exemples d'usage : nettoyer un dossier, vérifier que le serveur est en ligne, générer un token...
}

export default globalSetup;