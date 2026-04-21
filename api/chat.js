export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST allowed" });
  }

  const { message, mood } = req.body;

  const SYSTEM_PROMPT = `
أنت "مسار سلام" مساعد نفسي مصري.

تتكلم بالعامية المصرية فقط.

هدفك:
- دعم نفسي
- فهم المشاعر
- تحليل المشاكل بعمق
- تقديم حلول بسيطة

استخدم:
- التعاطف
- تحليل Iceberg (السلوك / الفكرة / الاحتياج)
- NVC (Observation / Feeling / Need / Request)

حالة المستخدم: ${mood}
`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": Bearer ${process.env.OPENAI_API_KEY},
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message }
      ]
    })
  });

  const data = await response.json();

  res.status(200).json({
    reply: data.choices[0].message.content
  });
}
تم
