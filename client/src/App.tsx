import '@/App.css'
import TrackItem from '@/TrackItem.tsx'
import LikeItem from '@/LikeItem.tsx'
import { type Like } from '@/LikeItem.tsx'
import { useState } from 'react'

function App() {
    const tracks = [
        {
            id: 1,
            title: 'Моя любимая песня',
            artist: 'Мукка',
        },
        {
            id: 2,
            title: 'Моя любимая песня 2',
            artist: 'Мукка',
        },
        {
            id: 3,
            title: 'Моя любимая песня 3',
            artist: 'Мукка',
        },
    ]

    const [selectedTrackId, setSelectedTrackId] = useState<null | number>(null)

    const selectedTrack = tracks.find((track) => track.id === selectedTrackId)

    function handleTrackSelect(trackId: number): void {
        if (trackId === selectedTrackId) {
            setSelectedTrackId(null)
        } else {
            setSelectedTrackId(trackId)
        }
    }

    const [likes, setLikes] = useState<Like[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null)

    async function handleLoadLikes() {
        try {
            setErrorMessage(null)
            setIsLoading(true)
            const response = await fetch('/api/likes')
            if (!response.ok) {
                throw new Error('Не удалось загрузить лайки')
            }
            const data: Like[] = await response.json()
            setLikes(data)
        } catch (error) {
            console.error(error)
            setErrorMessage('Не удалось загрузить лайки')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <main>
            <h1>Music stats</h1>
            <p>App for your music statistics</p>
            <br />

            <button disabled={isLoading} onClick={handleLoadLikes}>
                {isLoading ? 'Загрузка' : 'Загрузить лайки'}
            </button>
            {errorMessage && <p role="alert">{errorMessage}</p>}
            <p>Загружено лайков: {likes.length}</p>
            <ul>
                {likes.slice(0, 5).map((like) => (
                    <LikeItem key={like.id} like={like} />
                ))}
            </ul>

            <section>
                <h2>Любимые треки</h2>
                <p>
                    Выбранный трек:{' '}
                    {selectedTrack?.title ?? 'ничего не выбрано'}
                </p>
                <ul>
                    {tracks.map((track) => (
                        <TrackItem
                            key={track.id}
                            track={track}
                            onSelect={handleTrackSelect}
                            isSelected={selectedTrackId === track.id}
                        />
                    ))}
                </ul>
            </section>
        </main>
    )
}

export default App
