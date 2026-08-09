# Gemini 3 Algorithm and Structured JSON Output

This document explains, at a high level, how a Gemini 3 style model generates a response and how the Gemini API can return a structured JSON output.

> Note: Google does not publish the complete internal algorithm, model weights, training data, or all decoding details for Gemini 3. The explanation below is based on public Gemini API documentation and general large language model behavior.

## 1. What Gemini 3 Is

Gemini 3 is part of Google's Gemini family of multimodal generative AI models. It can work with text, code, images, audio, video, and documents depending on the specific model and API capability used.

The model is not a normal rule-based algorithm. It is a neural network trained to predict useful output tokens from the input context. In simple words:

1. The user sends a prompt or API request.
2. The input is converted into model-readable tokens or embeddings.
3. The model analyzes the context with many neural network layers.
4. It predicts the next token.
5. It repeats token prediction until the answer is complete.

## 2. High-Level Response Generation Flow

The response generation process can be understood like this:

```text
User input
  -> API request parsing
  -> Tokenization and multimodal encoding
  -> Context construction
  -> Transformer model inference
  -> Optional thinking/reasoning process
  -> Next-token prediction loop
  -> Safety and formatting checks
  -> Final API response
```

### Step 1: API Request Parsing

When an app calls Gemini, the request usually contains:

- `model`: the Gemini model name.
- `contents`: the user's text, image, document, audio, or video input.
- `config` or `generationConfig`: output settings such as temperature, max output tokens, thinking settings, and response format.
- Optional tools: function calling, Google Search grounding, code execution, or other tool definitions.

### Step 2: Tokenization and Input Encoding

Text is split into tokens. A token can be a word, part of a word, punctuation, or another small unit of text.

For multimodal input:

- Images are encoded into visual representations.
- Audio is encoded into audio representations.
- Video is processed as visual and temporal information.
- Documents are read as text plus layout or file context where supported.

These representations are placed into one context so the model can reason across different input types.

### Step 3: Context Construction

Gemini combines the system instruction, user message, previous conversation, tool results, uploaded files, and generation settings into a single model context.

The model does not "look up" a normal database for every answer. It uses patterns learned during training plus any information provided in the request or retrieved through enabled tools.

### Step 4: Model Inference

Gemini models are based on transformer-style neural network architecture. During inference, the model calculates which output tokens are most likely and most useful for the current context.

For reasoning-capable Gemini models, the model may also use an internal thinking process. This helps with tasks like coding, math, planning, and multi-step analysis. The raw private reasoning is not normally returned, but the API can provide thought summaries when configured.

### Step 5: Token Generation

The model generates one token at a time:

```text
current_context = user_input

while response_not_finished:
    probabilities = model.predict_next_token(current_context)
    next_token = decoder.select_token(probabilities, generation_settings)
    current_context += next_token

return generated_text
```

The decoder is affected by settings such as:

- `temperature`: higher values make output more creative; lower values make it more deterministic.
- `topP` / sampling settings: control which likely tokens are considered.
- `maxOutputTokens`: limits response length.
- `thinkingLevel`: controls reasoning effort for supported Gemini 3 models.

## 3. How Gemini Returns Structured JSON Output

Gemini can be configured to return JSON that follows a schema. This is called structured output.

Instead of only saying:

```text
Extract the candidate name, skills, and experience as JSON.
```

the app should provide an explicit JSON Schema and set the response MIME type to JSON.

Conceptually, the flow is:

```text
Prompt + JSON Schema
  -> Gemini understands the task
  -> Generation is guided toward valid JSON
  -> Output follows the requested fields and types
  -> App parses the JSON
  -> App validates it against the schema
```

Structured output is useful because normal natural-language responses can vary. A strict JSON schema makes the output easier to parse in backend code, store in a database, or pass to another service.

## 4. Example JSON Schema for Resume Analysis

For this resume analyzer project, a useful structured output might look like this:

```json
{
  "type": "object",
  "properties": {
    "candidateName": {
      "type": "string",
      "description": "Name of the candidate from the resume."
    },
    "matchScore": {
      "type": "integer",
      "description": "Score from 0 to 100 showing how well the resume matches the job."
    },
    "skills": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "strengths": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "improvements": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "summary": {
      "type": "string"
    }
  },
  "required": [
    "candidateName",
    "matchScore",
    "skills",
    "strengths",
    "improvements",
    "summary"
  ]
}
```

Expected Gemini output:

```json
{
  "candidateName": "Aarav Sharma",
  "matchScore": 86,
  "skills": ["React", "Node.js", "MongoDB", "REST APIs"],
  "strengths": [
    "Strong full-stack project experience",
    "Good practical knowledge of API development"
  ],
  "improvements": [
    "Add measurable project outcomes",
    "Include more detail about deployment and testing"
  ],
  "summary": "The candidate is a strong match for a MERN stack developer role."
}
```

## 5. REST API Example

The current Gemini API structured output format uses `responseFormat` with `mimeType: "application/json"` and a JSON schema.

```bash
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -X POST \
  -d '{
    "contents": [
      {
        "parts": [
          {
            "text": "Analyze this resume for a MERN stack developer role: <resume text here>"
          }
        ]
      }
    ],
    "generationConfig": {
      "responseFormat": {
        "text": {
          "mimeType": "application/json",
          "schema": {
            "type": "object",
            "properties": {
              "candidateName": { "type": "string" },
              "matchScore": { "type": "integer" },
              "skills": {
                "type": "array",
                "items": { "type": "string" }
              },
              "strengths": {
                "type": "array",
                "items": { "type": "string" }
              },
              "improvements": {
                "type": "array",
                "items": { "type": "string" }
              },
              "summary": { "type": "string" }
            },
            "required": [
              "candidateName",
              "matchScore",
              "skills",
              "strengths",
              "improvements",
              "summary"
            ]
          }
        }
      }
    }
  }'
```

## 6. JavaScript Example

```js
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const resumeSchema = {
  type: "object",
  properties: {
    candidateName: { type: "string" },
    matchScore: { type: "integer" },
    skills: {
      type: "array",
      items: { type: "string" },
    },
    strengths: {
      type: "array",
      items: { type: "string" },
    },
    improvements: {
      type: "array",
      items: { type: "string" },
    },
    summary: { type: "string" },
  },
  required: [
    "candidateName",
    "matchScore",
    "skills",
    "strengths",
    "improvements",
    "summary",
  ],
};

const response = await ai.models.generateContent({
  model: "gemini-3.5-flash",
  contents: "Analyze this resume for a MERN stack developer role: <resume text here>",
  config: {
    responseFormat: {
      text: {
        mimeType: "application/json",
        schema: resumeSchema,
      },
    },
  },
});

const result = JSON.parse(response.text);
console.log(result);
```

## 7. Why JSON Output Can Still Need Validation

Structured output makes JSON responses much more reliable, but your application should still validate the response because:

- The model can be interrupted by token limits.
- The schema may be too complex or ambiguous.
- The prompt may ask for missing information.
- API versions and supported schema features can change.

Recommended backend flow:

```text
Call Gemini
  -> Read response.text
  -> JSON.parse(response.text)
  -> Validate against schema
  -> If invalid, retry with a clearer prompt or simpler schema
  -> Store/use validated result
```

## 8. Simple Mental Model

Think of Gemini structured output like this:

```text
Normal generation:
  "Tell me what you found."
  -> Gemini returns flexible text.

Structured generation:
  "Fill this exact JSON shape."
  -> Gemini returns machine-readable JSON.
```

Gemini is still generating tokens, but the API configuration strongly guides the model to produce JSON that matches the requested schema.

## 9. Key Points

- Gemini 3 is a neural generative model, not a hand-written if-else algorithm.
- It generates responses by predicting output tokens from the input context.
- It can use internal reasoning for complex tasks.
- Structured output uses a JSON MIME type plus a JSON Schema.
- JSON output is best for apps because it is predictable and easy to parse.
- Always validate model JSON before trusting it in production.

## Sources

- Google Gemini API structured outputs: https://ai.google.dev/gemini-api/docs/structured-output
- Google Gemini API text generation: https://ai.google.dev/gemini-api/docs/text-generation
- Google Gemini API thinking: https://ai.google.dev/gemini-api/docs/thinking
- Gemini technical report: https://arxiv.org/abs/2312.11805
