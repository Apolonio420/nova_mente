const axios = require('axios');
const OpenAI = require('openai');
require('dotenv').config({ path: '../../.env' });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function runAssistant(assistantId, userPrompt) {
  try {
    console.log("Creando Thread con prompt:", userPrompt);
    const threadResponse = await openai.beta.threads.create({
      messages: [{ role: "user", content: userPrompt }],
    });
    console.log("Thread creado, ID:", threadResponse.id);

    const runResponse = await openai.beta.threads.runs.create(threadResponse.id, { assistant_id: assistantId });
    console.log("Run iniciado, ID:", runResponse.id);

    let runStatus = await openai.beta.threads.runs.retrieve(threadResponse.id, runResponse.id);
    while (runStatus.status !== 'completed') {
      console.log("Esperando a que Run termine, estado actual:", runStatus.status);
      await new Promise(resolve => setTimeout(resolve, 1000));
      runStatus = await openai.beta.threads.runs.retrieve(threadResponse.id, runResponse.id);
    }
    console.log("Run completado, recuperando mensajes...");

    const messages = await openai.beta.threads.messages.list(threadResponse.id);
    console.log("Mensajes recuperados:");

    return messages.data
      .filter(message => message.role === "assistant")
      .map(message => message.content[0].text.value);
  } catch (error) {
    console.error("Error al ejecutar el asistente con el prompt:", error);
    throw error;
  }
}

async function generateImageWithDalle(prompt) {
  const apiKey = process.env.OPENAI_API_KEY;
  const headers = {
    "Authorization": `Bearer ${apiKey}`,
    "Content-Type": 'application/json'
  };

  const body = JSON.stringify({
    prompt: prompt,
    n: 1,
    size: "1024x1024",
    model: "dall-e-3",
    quality: "standard",
    style: "vivid"
  });

  try {
    const response = await fetch("https://api.openai.com/v1/images/generations", { method: "POST", headers: headers, body: body });
    const data = await response.json();

    if (data && data.data && data.data.length > 0 && data.data[0].url) {
      return data.data[0].url;
    } else {
      console.error("Respuesta de DALL-E no contiene los datos esperados:", data);
      throw new Error("Respuesta de DALL-E no contiene los datos esperados");
    }
  } catch (error) {
    console.error("Error al generar imagen con DALL-E:", error);
    throw error;
  }
}

module.exports = {
  runAssistant,
  generateImageWithDalle
};
