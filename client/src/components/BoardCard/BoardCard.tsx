import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCard, setCardDone } from '../../api/cards'
import type { Card } from '../../types/card'
import styles from './BoardCard.module.css'

type Props = {
  card: Card
}

export default function BoardCard({ card }: Props) {
  const queryClient = useQueryClient()
  const remove = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cards'] }),
  })

  const mark = useMutation({
    mutationFn: (isDone: boolean) => setCardDone(card.id, isDone),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cards'] }),
  })
  const busy = remove.isPending || mark.isPending

  return (
    <article className={styles.card}>
      <label>
        <input
          type="checkbox"
          checked={card.isDone}
          disabled={busy}
          onChange={event => mark.mutate(event.currentTarget.checked)}
        />
        <span className={card.isDone ? styles.done : undefined}>{card.title}</span>
      </label>
      <button
        type="button"
        disabled={busy}
        onClick={() => remove.mutate(card.id)}
        aria-label={`Удалить: ${card.title}`}
      >
        Удалить
      </button>
      {mark.isError && <span role="alert">Не удалось изменить отметку</span>}
      {remove.isError && <span role="alert">Не удалось удалить карточку</span>}
    </article>
  )
}
