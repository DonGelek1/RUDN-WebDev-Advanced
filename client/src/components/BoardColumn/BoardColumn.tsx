import type { Card } from '../../types/card'
import BoardCard from '../BoardCard/BoardCard'
import styles from './BoardColumn.module.css'
import { useBoardFiltersStore } from '../../store/boardFilters'

type Props = {
  cards: Card[]
}

export default function BoardColumn({ cards }: Props) {
  const hideDone = useBoardFiltersStore((state) => state.hideDone)
  const visibleCards = hideDone ? cards.filter((card) => !card.isDone) : cards

  return (
    <section className={styles.column}>
      <h2 className={styles.title}>Задачи</h2>
      <div className={styles.list}>
        {visibleCards.map((card) => (
          <BoardCard key={card.id} title={card.title} isDone={card.isDone} />
        ))}
      </div>
    </section>
  )
}
