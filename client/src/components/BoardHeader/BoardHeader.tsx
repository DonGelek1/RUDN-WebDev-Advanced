import styles from './BoardHeader.module.css'

export default function BoardHeader() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Доска задач</h1>
    </header>
  )
}
