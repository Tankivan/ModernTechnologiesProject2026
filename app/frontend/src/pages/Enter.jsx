import {Link } from 'react-router-dom'
export function EnterForm() {

    return (

        <>
            <Link to="/">Главная </Link>
            <h1> Форма входа в профиль</h1>
            <form id="login">
                <div>
                    <label>Логин</label>
                    <input type="text"></input>
                </div>
                <div>
                    <label>Пароль</label>
                    <input type="text"></input>
                </div>
                <div>
                    <input type="submit" value="Подтвердить"></input>
                </div>
            </form>
        </>
    )
}
