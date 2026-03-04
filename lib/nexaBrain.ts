export const generateNexaReply = (name: string, input: string): string => {
  const lower = input.toLowerCase();
  const codeSignal = /```|function|const |class |react|python|html|css|javascript/.test(lower);

  if (codeSignal) {
    return `ممتاز يا ${name || "صديقي"} ✨
خلّيني أعطيك نسخة أفضل وقابلة للتوسّع:
\n\
\`\`\`html
<div class="card">Nexa Future UI</div>
<style>
  .card { padding: 24px; border-radius: 22px; background: rgba(255,255,255,.08); color: #fff; }
</style>
<script>
  console.log('Nexa ready');
</script>
\`\`\`

الفكرة: تصميم زجاجي + أداء جيد + قابلية تطوير. إذا تحب، أحوّلها مباشرةً إلى React component.`;
  }

  if (/hello|hi|مرحبا|هلا/.test(lower)) {
    return `أهلاً يا ${name || "صديقي"} 👋
أنا Nexa — ذكي، سريع، وجاهز نبني شيء عالمي معًا.`;
  }

  return `فهمت عليك يا ${name || "مبدع"} 💡
اقتراحي: نبدأ بخطة قصيرة (MVP) ثم نرفع الجودة خطوة خطوة.
1) تحديد الهدف
2) بناء نسخة أولى
3) تحسين الأداء وتجربة المستخدم

إذا تحب، أعطيك roadmap مفصّل الآن.`;
};
