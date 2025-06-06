import OpenAI from 'openai'
import { writeFileSync, createReadStream } from 'fs';

const openai = new OpenAI();

async function createTranscription() {
    const response = await openai.audio.transcriptions.create({
        file: createReadStream('./src/audio/audio-files/test-audio.m4a'),
        model: 'whisper-1',
        language: 'en'
    })

    console.log(response)
}

async function textToSpeech() {
    const sampleText = 'Today is a great day!'

    const response = await openai.audio.speech.create({
        input: sampleText,
        voice: 'alloy',
        model: 'tts-1',
        response_format: 'mp3'
    })

    const buffer = Buffer.from(await response.arrayBuffer())
    writeFileSync('./src/audio/audio-files/tts.mp3', buffer)
}

textToSpeech()