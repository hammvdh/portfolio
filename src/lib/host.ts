/** 'https://www.getrequester.com' → 'getrequester.com' */
export const host = (url: string) => new URL(url).host.replace(/^www\./, '');
