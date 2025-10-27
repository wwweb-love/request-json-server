import { useEffect, useState } from "react"

export const UseGetTodos = (isRefresh) => {
    const [isLoading, setIsLoading] = useState(true)
    const [todos, setTodos] = useState([])


    useEffect(() => {
        fetch('http://localhost:3005/todos')
            .then(rawResponse => rawResponse.json())
            .then(responses => {
                setTodos(responses)
            })
            .finally(() => setIsLoading(false))
    }, [isRefresh])

    return {
        todos,
        setTodos,
        isLoading,
    }
}