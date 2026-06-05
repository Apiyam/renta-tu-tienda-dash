/** Indica si la descripción contiene marcado HTML. */
export function isRichDescription(text: string): boolean {
    return /<[a-z][\s\S]*>/i.test(text);
}

/** Texto plano para vistas que no renderizan HTML. */
export function stripHtmlToText(html: string): string {
    if (!html) return '';
    return html
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}
