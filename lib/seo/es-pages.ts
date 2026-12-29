import { getAllContentPages } from "@/lib/content-pages/getContentPage";
import { siteConfig } from "@/lib/utils/constants";

// 西语拉美核心页(content/es/*.md → /es/<slug>)。
//
// 对应英文区域页 /markets/caribbean-latin-america。
// 每页使用带地区的代码(es-419 / es-MX / es-CO / es-PE / es-CL，写在 front-matter 的 hreflang)，
// 英文页与西语页组成一组完整的 hreflang 互指集群，x-default 指向英文页。
// 这些页面均为完整原生西语翻译，正常 index。

/** 某个英文页路径对应的西语 hreflang 集群；没有西语页时返回 null。 */
export function esHreflangCluster(enPath: string): Record<string, string> | null {
  const base = siteConfig.siteUrl;
  const es = getAllContentPages("es").filter((p) => p.hreflangEn === enPath && p.hreflang);
  if (es.length === 0) return null;
  return {
    en: `${base}${enPath}`,
    ...Object.fromEntries(es.map((p) => [p.hreflang as string, `${base}${p.url}`])),
    "x-default": `${base}${enPath}`
  };
}
