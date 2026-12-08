export type Like = {
    id: string
    albumId: string
    timestamp: string
}

type LikeItemProps = {
    like: Like
}

export default function LikeItem({
    like: { id, albumId, timestamp },
}: LikeItemProps) {
    return (
        <li>
            {id} - {albumId} - {new Date(timestamp).toLocaleString('ru-RU')}
        </li>
    )
}
