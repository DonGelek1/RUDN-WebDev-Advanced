import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteCard } from '../../api/cards'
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

  return (
    <article className={styles.card}>
      <span className={card.isDone ? styles.done : undefined}>{card.title}</span>
      <button
        type="button"
        disabled={remove.isPending}
        onClick={() => remove.mutate(card.id)}
        aria-label={`Удалить: ${card.title}`}
      >
        Удалить
      </button>
      {remove.isError && <span role="alert">Не удалось удалить карточку</span>}
    </article>
  )
}
