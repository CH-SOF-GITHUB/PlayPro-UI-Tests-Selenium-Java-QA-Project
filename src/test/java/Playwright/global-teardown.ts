import {FullConfig} from "playwright/test";

async function globalTeardown(config: FullConfig) {
    console.log('🏁 [Global Teardown] Fin de toute la campagne de tests Playwright');
    // Exemples d'usage : supprimer des données de test créées, envoyer une notification...
}

export default globalTeardown;