import 'dotenv/config'
import { saveToFile } from '@/storage/fileStorage.js'
import { fetchTracks } from '@/api/tracks.js'

async function testTrack() {
    try {
        const data = await fetchTracks(['130709682', '103034943'])
        await saveToFile('data/tracks.json', data)
    } catch (error) {
        console.error(error)
    }
}

testTrack()
