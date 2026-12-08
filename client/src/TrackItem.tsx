type TrackItemProps = {
    track: {
        id: number
        title: string
        artist: string
    }
    onSelect: (trackId: number) => void
    isSelected: boolean
}

export default function TrackItem({
    track,
    onSelect,
    isSelected,
}: TrackItemProps) {
    return (
        <li>
            {track.title} - {track.artist}{' '}
            <button
                onClick={() => {
                    onSelect(track.id)
                }}
            >
                {isSelected ? 'Выбран' : 'Выбрать'}
            </button>{' '}
            {isSelected && <span>Трек выбран</span>}
        </li>
    )
}
