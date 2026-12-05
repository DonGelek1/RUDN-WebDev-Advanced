import { useQuery } from '@tanstack/react-query'
import { useBoardFiltersStore } from './store/boardFilters'
import { fetchCards } from './api/cards'
import BoardHeader from './components/BoardHeader/BoardHeader'
import BoardColumn from './components/BoardColumn/BoardColumn'
import NewCardForm from './components/NewCardForm/NewCardForm'
import styles from './App.module.css'

export default function App() {
  const hideDone = useBoardFiltersStore((state) => state.hideDone)
  const { data: cards = [], isLoading, isError } = useQuery({
    queryKey: ['cards', hideDone],
    queryFn: () => fetchCards(hideDone),
  })

  return (
    <main className={styles.board}>
      <BoardHeader />
      <NewCardForm />
      {isLoading && <p>Загрузка…</p>}
      {isError && <p role="alert">Не удалось загрузить карточки</p>}
      {!isLoading && !isError && <BoardColumn cards={cards} />}
    </main>
  )
}
