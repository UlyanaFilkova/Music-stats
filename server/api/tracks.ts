import { yandexFetch } from '@/api/client.js'

export async function fetchTracks(trackIds: string[]): Promise<unknown> {
    return await yandexFetch(`/tracks?trackIds=${encodeURIComponent(trackIds.join(','))}`)
}