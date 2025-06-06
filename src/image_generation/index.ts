import { writeFileSync, createReadStream } from 'fs';
import OpenAI from 'openai'

const openai = new OpenAI();

async function generateFreeImage() {
    const response = await openai.images.generate({
        prompt: 'A photo of a cat on a mat',
        model: 'dall-e-2',
        // style: 'vivid', // only supported by dalle-3
        size: '512x512',
        // quality: 'standard', // only supported by dall-e-3
        n: 1
    })

    console.log(response)
}

async function generateFreeLocalImage() {
    const response = await openai.images.generate({
        prompt: 'A photo of a cat on a mat',
        model: 'dall-e-2',
        // style: 'vivid', // only supported by dalle-3
        size: '512x512',
        // quality: 'standard', // only supported by dall-e-3
        n: 1,
        response_format: 'b64_json'
    });

    if (response && response.data && response.data[0] && response.data[0].b64_json) {
        const rawImage = response.data[0].b64_json

        writeFileSync('./cat.png', Buffer.from(rawImage, 'base64'));
    }
    console.log(response)
}

async function generateImageVariations() {
    const response = await openai.images.createVariation({
        image: createReadStream('./src/image_generation/images/cat.png'),
        model: 'dall-e-2',
        response_format: 'b64_json',
        n: 1
    });

    if (response && response.data && response.data[0] && response.data[0].b64_json) {
        const rawImage = response.data[0].b64_json

        writeFileSync('./src/image_generation/images/catVariation.png', Buffer.from(rawImage, 'base64'));
    }
    console.log(response)
}

async function editImage() {
    const response = await openai.images.edit({
        image: createReadStream('./src/image_generation/images/cat.png'),
        mask: createReadStream('./src/image_generation/images/cat.png'),
        model: 'dall-e-2',
        prompt: "add a bow on the ca\t's head",
        response_format: 'b64_json',
        n: 1
    });

    if (response && response.data && response.data[0] && response.data[0].b64_json) {
        const rawImage = response.data[0].b64_json

        writeFileSync('./src/image_generation/images/catEdited.png', Buffer.from(rawImage, 'base64'));
    }
    console.log(response)
}

// generateFreeImage()
// generateFreeLocalImage()
// generateImageVariations()
editImage()
