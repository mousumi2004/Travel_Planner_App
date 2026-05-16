import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export const sendChatMessage = async (message, tripData) => {
  try {

    const prompt = `
You are an intelligent travel assistant.

Trip Details:
Destination: ${tripData?.userSelection?.location}
Days: ${tripData?.userSelection?.noOfDays}
Budget: ${tripData?.userSelection?.budget}
Travelers: ${tripData?.userSelection?.traveler}

User Question:
${message}

Give helpful travel advice related to this trip.
Keep answers short and friendly.
`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    return chatCompletion.choices[0].message.content;

  } catch (error) {
    console.error("Groq AI Error:", error);
    return "AI assistant failed to respond.";
  }
};