import BoardCard from '../BoardCard/BoardCard'
import styles from './BoardColumn.module.css'

export default function BoardColumn() {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>Задачи</h2>
      <div className={styles.list}>
        <BoardCard title="Выбрать тему презентации" />
        <BoardCard title="Собрать примеры для доклада" />
      </div>
    </section>
  )
}
