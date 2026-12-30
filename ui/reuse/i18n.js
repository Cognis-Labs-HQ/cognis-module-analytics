import { normalizeTranslationResolver } from "./translation-resolver.js";
import { importReuseModule } from "./resources.js";

export async function extendI18n(baseI18n, stringsBaseUrl) {
    const { extendI18n: extend } = await importReuseModule("i18n.js");
    return normalizeTranslationResolver(await extend(baseI18n, stringsBaseUrl));
}
