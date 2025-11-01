import styles from './middle.module.css'
import { useSelector, useDispatch } from 'react-redux'
import { updateGrades } from '../../store/slices/addUserSlice'
import { useState, useEffect } from 'react'

function Middle() {
    const { users } = useSelector(state => state.users)
    const dispatch = useDispatch()

    const [gradesInput, setGradesInput] = useState({})

    useEffect(() => {
        const iGrades = {}
        users.forEach(user => {
            iGrades[user.id] = user.grades.join(', ')
        })
        setGradesInput(iGrades)
    }, [users])

    const OnChange = (userId, event) => {
        const value = event.target.value
        setGradesInput(prev => ({...prev, [userId]: value}))
    }

    const OnBlur = (userId) => {
        const inputValue = gradesInput[userId]
        const parsedGrades = inputValue.split(',')
            .map(grade => parseFloat(grade.trim()))
            .filter(grade => !isNaN(grade) && grade >= 0 && grade <= 10)
        if (parsedGrades.length > 0 || inputValue.trim() === '') {
            dispatch(updateGrades({ id: userId, gradesArray: parsedGrades }))
            setGradesInput(prev => ({...prev, [userId]: parsedGrades.join(', ')}))
        } else {
            alert('Введите корректные значения')
        }
    }

    return (
        <div className={styles.container}>
            <ul className={styles.list}>
                {users.map((u, index) => (
                    <li key={u.id} className={styles.user}>
                        <div className={styles.first}>
                        {index + 1}. {u.name}
                        </div>
                        <div className={styles.second}>
                        <input
                            type='text'
                            className={styles.input}
                            value={gradesInput[u.id] || ''}
                            onChange={(e) => OnChange(u.id, e)}
                            onBlur={() => OnBlur(u.id)}
                        />
                        {u.average}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Middle
