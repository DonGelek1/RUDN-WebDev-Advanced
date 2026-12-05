import styles from './BoardCard.module.css'

type Props = {
  title: string
}

export default function BoardCard({ title }: Props) {
  return <article className={styles.card}>{title}</article>
}
