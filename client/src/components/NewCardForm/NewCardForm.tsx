import { useState, type FormEvent } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCard } from '../../api/cards'
import styles from './NewCardForm.module.css'

export default function NewCardForm() {
  const [title, setTitle] = useState('')
  const queryClient = useQueryClient()
  const create = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      setTitle('')
      return queryClient.invalidateQueries({ queryKey: ['cards'] })
    },
  })

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = title.trim()
    if (!value || create.isPending) return
    create.mutate(value)
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <input
        className={styles.input}
        aria-label="Название карточки"
        placeholder="Название карточки"
        value={title}
        disabled={create.isPending}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button className={styles.button} type="submit" disabled={!title.trim() || create.isPending}>
        Добавить
      </button>
      {create.isError && <span role="alert">Не удалось добавить карточку</span>}
    </form>
  )
}
