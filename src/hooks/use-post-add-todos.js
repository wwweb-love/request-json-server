

export const UsePostAddTodos = () => {

    const clickAddTodos = (refresh) => {

        const descriptionUser = prompt('Введите заголовок задания')
        const completedUser = prompt('Статус Выполнен/Не выполнен') == "Выполнен" ? true : false 

        fetch('http://localhost:3005/todos', {
            method: "POST",
            headers: { "Content-Type": "application/json;charset=utf-8" },
            body: JSON.stringify({
                name: descriptionUser,
                completed: completedUser
            })
        }).then((rawResponse) => rawResponse.json()).then((response) => refresh())
    }

    return {
        clickAddTodos
    }
}