import { useBoardFiltersStore } from '../../store/boardFilters'
import styles from './BoardHeader.module.css'

export default function BoardHeader() {
  const hideDone = useBoardFiltersStore((state) => state.hideDone)
  const toggleHideDone = useBoardFiltersStore((state) => state.toggleHideDone)

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Доска задач</h1>
      <button type="button" onClick={toggleHideDone} aria-pressed={hideDone}>
        {hideDone ? 'Показать все' : 'Скрыть выполненные'}
      </button>
    </header>
  )
}
