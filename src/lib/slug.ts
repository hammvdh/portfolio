/** 'Your folders stay plain files' → 'your-folders-stay-plain-files' */
export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
