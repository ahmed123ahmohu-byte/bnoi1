export const extractCodeBlock = (text: string) => {
  const match = text.match(/```(html|css|javascript|js|tsx|jsx|react)?\n([\s\S]*?)```/i);
  if (!match) return null;
  return {
    lang: (match[1] || "html").toLowerCase(),
    code: match[2]
  };
};
