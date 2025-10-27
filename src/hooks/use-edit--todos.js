

export const UseEditTodos = () => {

    const clickEditTodos = (refresh, id) => {

        const descriptionUser = prompt('Введите новый заголовок задания')
        const completedUser = prompt('Статус Выполнен/Не выполнен') == "Выполнен" ? true : false 

        
        fetch(`http://localhost:3005/todos/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json;charset=utf-8" },
            body: JSON.stringify({
                name: descriptionUser,
                completed: completedUser
            })
        }).then((rawResponse) => rawResponse.json()).then((response) => refresh())
    }

    return {
        clickEditTodos
    }
}