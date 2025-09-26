export async function geminiApiCall(prompt, callback, setIsLoading) {
  setIsLoading(true);
  try {
    const payload = { contents: [{ parts: [{ text: prompt }] }] };
    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text || "Erro ao gerar conteúdo.";
    callback(text);
  } catch (error) {
    console.error("Erro na API Gemini:", error);
  } finally {
    setIsLoading(false);
  }
}
