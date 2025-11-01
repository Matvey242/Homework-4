import styles from './main.module.css'
import { useState } from 'react'
import Middle from '../components/middle/MiddleBlock.jsx'
import Form from '../components/form/Form.jsx'

function Main() {
    const [isActive, setActive] = useState(false)
    const setOpen = () => setActive(!isActive)

    return (
        <div className={styles.container}>
            <Form isActive={isActive}/>
            <div className={styles.header}>
                <h1 className={styles.h1}>Оценки учащихся</h1>
            </div>
            <Middle />
            <div className={styles.btnBlock}>
                <button onClick={setOpen} className={styles.btn}>(+) Добавить нового учащегося</button>
            </div>
        </div>
    )
}

export default Main