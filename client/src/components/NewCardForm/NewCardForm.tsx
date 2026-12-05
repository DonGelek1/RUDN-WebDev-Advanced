import styles from './NewCardForm.module.css'

export default function NewCardForm() {
  return (
    <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
      <input className={styles.input} placeholder="Название карточки" aria-label="Название карточки" />
      <button className={styles.button} type="submit">Добавить</button>
    </form>
  )
}
