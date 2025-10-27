import { useEffect, useState } from "react"
import styles from "./App.module.css"
import { UsePostAddTodos, UseGetTodos, UseDeleteTodos, UseEditTodos } from "./hooks/index"

function App() {

  const [isRefresh, setIsRefresh] = useState(false)
  const [inputValue, setInputValue] = useState("")
  // const [searchTerm, setSearchTerm] = useState("")
  const refresh = () => setIsRefresh(!isRefresh)

  const { clickAddTodos } = UsePostAddTodos()
  const { clickDeleteTodos } = UseDeleteTodos()
  const { clickEditTodos } = UseEditTodos()

  const onChange = (val) => {
    setInputValue(val)
  }

  const { todos, setTodos, isLoading } = UseGetTodos(isRefresh)


  return <div className={styles.todos}>
    {isLoading && <div className={styles.loading}></div>}

    <div className={styles.headTodos}>
      <div className={styles.headTodosTitle}>Список дел</div>
      <button className={styles.btn} onClick={() => clickAddTodos(refresh)}>➕</button>
      <button className={styles.btn} disabled={todos.length == 0 && "disabled"} onClick={() => clickAddTodos(refresh)}>Сортировать</button>

    </div>

    <div className={styles.inpSearchBlock}>
      <input className={styles.inpSearch} type="text" name="" id="" value={inputValue} onChange={({ target }) => onChange(target.value)} />
    </div>


    {!isLoading && todos.map(({ id, name, completed }) => {
      return <div className={styles.todosItem} key={id}>
        <p className={styles.title}>{name}</p>
        <p className={completed ? styles.checkYes : styles.checkNo}></p>

        <div className={styles.btnBlockCRUD}>
          <button className={styles.btn} onClick={() => clickEditTodos(refresh, id)}>✏️</button>
          <button className={styles.btn} onClick={() => clickDeleteTodos(refresh, id)}>🗑️</button>
        </div>
      </div>
    })
    }
  </div>
}

export default App
