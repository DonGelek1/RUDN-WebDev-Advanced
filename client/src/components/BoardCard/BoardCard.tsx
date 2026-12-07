import styles from './BoardCard.module.css'

type Props = {
  title: string
  isDone: boolean
}

export default function BoardCard({ title, isDone }: Props) {
  return (
    <article className={styles.card}>
      <span className={isDone ? styles.done : undefined}>{title}</span>
    </article>
  )
}
