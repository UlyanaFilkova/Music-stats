import { yandexFetch } from '@/api/client.js'
import { type YandexTrack } from '@/api/types.js'

export async function fetchTracks(trackIds: string[]): Promise<YandexTrack[]> {
    return (await yandexFetch(
        `/tracks?trackIds=${encodeURIComponent(trackIds.join(','))}`,
    )) as YandexTrack[]
}
