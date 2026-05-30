const { NlpManager } = require("node-nlp");

const manager = new NlpManager({ languages: ["en"] });

// greetings
manager.addDocument("en", "hello", "HELLO");
manager.addDocument("en", "hi", "HELLO");
manager.addDocument("en", "hey", "HELLO");

// appointment
manager.addDocument("en", "book appointment", "BOOK_APPOINTMENT");
manager.addDocument("en", "schedule appointment", "BOOK_APPOINTMENT");

// doctor
manager.addDocument("en", "show doctors", "SEARCH_DOCTOR");
manager.addDocument("en", "find doctor", "SEARCH_DOCTOR");

// hospital
manager.addDocument("en", "find hospital", "SEARCH_HOSPITAL");
manager.addDocument("en", "nearby hospital", "SEARCH_HOSPITAL");

const trainModel = async () => {
  await manager.train();
};

trainModel();

const detectIntent = async (message) => {

  const lowerMessage = message.toLowerCase();

  // ✅ Manual keyword check (prevents wrong NLP prediction)
  if (lowerMessage.includes("fever") || lowerMessage.includes("temperature")) {
    return "FEVER";
  }

  const response = await manager.process("en", message);

  console.log("Detected Intent:", response.intent);
  console.log("Confidence Score:", response.score);

  // if confidence low → AI
  if (response.score < 0.8) {
    return "NONE";
  }

  return response.intent;
};

module.exports = {
  detectIntent
};