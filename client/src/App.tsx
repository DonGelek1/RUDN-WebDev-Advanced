import BoardHeader from './components/BoardHeader/BoardHeader'
import BoardColumn from './components/BoardColumn/BoardColumn'
import NewCardForm from './components/NewCardForm/NewCardForm'
import styles from './App.module.css'
import type { Card } from './types/card'

const cards: Card[] = [
  { id: '1', title: 'Выбрать тему презентации', isDone: true },
  { id: '2', title: 'Собрать примеры для доклада', isDone: false },
  { id: '3', title: 'Проверить слайды перед парой', isDone: false },
]

export default function App() {
  return (
    <main className={styles.board}>
      <BoardHeader />
      <NewCardForm />
      <BoardColumn cards={cards} />
    </main>
  )
}
