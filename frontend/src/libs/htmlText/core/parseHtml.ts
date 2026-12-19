export const parseHtml = (html: string): string => {
  const container = document.createElement('div');
  container.innerHTML = html;
  return container.textContent ?? '';
};
