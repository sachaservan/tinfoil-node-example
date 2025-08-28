import { TinfoilAI } from 'tinfoil';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Create a custom TinfoilAgent class that wraps TinfoilAI
class TinfoilAgent {
  constructor(model) {
    this.model = model;
    this.client = new TinfoilAI({
      apiKey: process.env.TINFOIL_API_KEY,
    });
  }

  async generateText(prompt) {
    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0].message.content;
  }

  async generateTextStream(prompt, onChunk) {
    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: [{ role: "user", content: prompt }],
      stream: true,
    });

    for await (const chunk of response) {
      const content = chunk.choices?.[0]?.delta?.content;
      if (content) {
        onChunk(content);
      }
    }
  }
}

// Example usage
async function main() {
  // Initialize the agent with your preferred model
  const agent = new TinfoilAgent('llama3-3-70b');

  // Example 1: Simple text generation
  console.log('\n=== Simple Text Generation ===' );
  const response = await agent.generateText('Write a haiku about coding');
  console.log(response);

  // Example 2: Streaming text generation
  console.log('\n=== Streaming Text Generation ===');
  console.log('Generating story...');
  
  await agent.generateTextStream(
    'Write a short story about a robot learning to paint',
    (chunk) => {
      process.stdout.write(chunk);
    }
  );
  
  console.log('\n\n=== Generation Complete ===');
}

// Run the examples
main().catch(console.error);