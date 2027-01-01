import {Link } from 'react-router-dom'
export function Blogs() {
    return (
        <>
            <Link to="/">Главная </Link>
            <h1> Страница с списком блогов </h1>
            <h2> Структура блога</h2>
            <h2> Имя пользователя (с фото)</h2>
            <h2> Время поста</h2>
            <h2> Текст поста</h2>
            <h1> Добавление блога </h1>
            <form id="registration">
                <div>
                    <label>Картинка</label>
                    <input type="image"></input>
                </div>
                <div>
                    <label>Текст поста</label>
                    <input type="text"></input>
                </div>
                <div>
                    <input type="submit" value="Подтвердить"></input>
                </div>
            </form>
        </>
    )
}