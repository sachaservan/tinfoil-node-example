# Tinfoil Example Project

This example demonstrates how to use the TinfoilAgent class from the `tinfoil` package to interact with Tinfoil's AI API.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up your environment variables:
```bash
cp .env.example .env
```

3. Edit `.env` and add your Tinfoil API key:
```
TINFOIL_API_KEY=your_actual_api_key_here
```

## Usage

Run the example:
```bash
npm start
```

## What This Example Demonstrates

The example shows two main usage patterns:

### 1. Simple Text Generation
```javascript
const agent = new TinfoilAgent('gpt-4o-mini');
const response = await agent.generateText('Write a haiku about coding');
console.log(response);
```

### 2. Streaming Text Generation
```javascript
await agent.generateTextStream(
  'Write a short story about a robot learning to paint',
  (chunk) => {
    process.stdout.write(chunk);
  }
);
```

## Available Models

You can initialize TinfoilAgent with any model supported by Tinfoil's API:
- `gpt-4o-mini`
- `gpt-4o`
- `claude-3-5-sonnet-latest`
- And more...

## API Reference

### Constructor
```javascript
new TinfoilAgent(model: string)
```
Creates a new TinfoilAgent instance with the specified model.

### Methods

#### `generateText(prompt: string): Promise<string>`
Generates text based on the provided prompt and returns the complete response.

#### `generateTextStream(prompt: string, onChunk: (chunk: string) => void): Promise<void>`
Generates text in a streaming fashion, calling the `onChunk` callback for each piece of generated text.

## Environment Variables

- `TINFOIL_API_KEY`: Your Tinfoil API key (required)

## License

MIT