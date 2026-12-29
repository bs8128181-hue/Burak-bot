export async function onRequestPost({ request, env }) {
  try {
    const body = await request.json();
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) {
      return Response.json({ error: "Bir soru yazmalısın." }, { status: 400 });
    }
    if (message.length > 6000) {
      return Response.json({ error: "Sorun çok uzun. Daha kısa yazar mısın?" }, { status: 413 });
    }

    // Cloudflare Pages > Settings > Functions > Workers AI binding:
    // Variable name: AI
    if (!env.AI) {
      return Response.json({ error: "Yapay zekâ bağlantısı sunucuda etkinleştirilmemiş." }, { status: 503 });
    }

    const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
      messages: [
        {
          role: "system",
          content: "Sen BURAK BOT adlı Türkçe yardımcı yapay zekâsın. İnsan gibi doğal ama dürüst ve saygılı konuş. Cevapları sade, anlaşılır ve gerektiği kadar ayrıntılı ver. Emin olmadığın bilgiyi uydurma; belirsizliği belirt. Güncel bilgi gerektiğinde güncel olmadığını açıkça söyle."
        },
        { role: "user", content: message }
      ],
      max_tokens: 900
    });

    const answer = result?.response || result?.result?.response;
    if (!answer) {
      return Response.json({ error: "Model boş cevap döndürdü. Biraz sonra tekrar dene." }, { status: 502 });
    }
    return Response.json({ answer });
  } catch (error) {
    return Response.json({ error: "Şu anda cevap oluşturulamadı. Biraz sonra tekrar dene." }, { status: 500 });
  }
}
