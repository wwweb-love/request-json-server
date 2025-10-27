

export const UseDeleteTodos = () => {

    const clickDeleteTodos = (refresh, id) => {

        fetch(`http://localhost:3005/todos/${id}`, {
            method: "DELETE",
        }).then((rawResponse) => rawResponse.json()).then((response) => refresh())
    }

    return {
        clickDeleteTodos
    }
}