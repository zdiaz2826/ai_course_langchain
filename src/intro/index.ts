import { OpenAI } from 'openai'
import {encoding_for_model} from 'tiktoken'

const openai = new OpenAI()

async function main(){
    const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages:[
            // {
            //     role: 'system',
            //     content: `you respond like a cool bro, and you respond in JSON format, like this:
            //     coolnessLevel: 1-10,
            //     answer: your answer`
            // },
            {
            role: 'user',
            content: 'How tall is mount Everest?'
            }
        ],
        // max_tokens: 100 //  Number of tokens you get back
        // n: 2 // number of responses you want back
        // frequency_penalty: 1.5 // (-2.0 to 2.0) Positive values tell the system to be less repetitive
        // seed: 2343432  // in beta - an id that helps the system identify similar requests so it returns the same response.
    })
    console.log(response.choices)
}

function encodePrompt() {
  const prompt = "How are you today?";
  const encoder = encoding_for_model('gpt-4o');
  const words = encoder.encode(prompt)
  console.log(words)
}

main();
// encodePrompt()