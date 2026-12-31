import {Link } from 'react-router-dom'
export function RegistrationForm() {

    return (

        <>
            <Link to="/">Главная </Link>
            <h1> Форма Регистрации </h1>
            <form id="registration">
                <div>
                    <label>Логин</label>
                    <input type="text"></input>
                </div>
                <div>
                    <label>Пароль</label>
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
