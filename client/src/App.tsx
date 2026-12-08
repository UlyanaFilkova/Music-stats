import '@/App.css'
import TrackItem from '@/TrackItem.tsx'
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

    return (
        <main>
            <h1>Music stats</h1>
            <p>App for your music statistics</p>
            <br />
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
