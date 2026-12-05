import BoardHeader from './components/BoardHeader/BoardHeader'
import BoardColumn from './components/BoardColumn/BoardColumn'
import NewCardForm from './components/NewCardForm/NewCardForm'
import styles from './App.module.css'

export default function App() {
  return (
    <main className={styles.board}>
      <BoardHeader />
      <NewCardForm />
      <BoardColumn />
    </main>
  )
}
