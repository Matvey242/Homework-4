import styles from './form.module.css'
import { useRef } from 'react'
import cn from 'classnames'
import useUsers from '../../hooks/useUsers.js'

function Form({isActive}) {
    const inputRef = useRef()
    const { users, addUserFunc } = useUsers()

    const form = cn(styles['form'], {
        [styles.active]: isActive
    })

    const handleSubmit = e => {
		e.preventDefault()
		const enteredValue = inputRef.current.value

		if (enteredValue.trim()) {
			addUserFunc(enteredValue)
			inputRef.current.value = ''
		} else {
			alert('Ошибка в handleSubmit')
		}
	}

    return (
        <div className={form}>
            <input ref={inputRef} type='text' placeholder='Имя ученика' className={styles.input}></input>
            <button onClick={handleSubmit} className={styles.addUserBtn}>Добавить</button>          
        </div>
    )
}

export default Form