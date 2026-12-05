import type { Card } from '../../types/card'
import BoardCard from '../BoardCard/BoardCard'
import styles from './BoardColumn.module.css'

type Props = {
  cards: Card[]
}

export default function BoardColumn({ cards }: Props) {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>Задачи</h2>
      <div className={styles.list}>
        {cards[0] && <BoardCard title={cards[0].title} />}
        {cards[1] && <BoardCard title={cards[1].title} />}
      </div>
    </section>
  )
}
