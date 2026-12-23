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
        </>
    )
}