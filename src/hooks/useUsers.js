import useLocalStorage from "./useLocalStorage.js"
import { addUser, setUsers } from "../store/slices/addUserSlice.js"
import { useDispatch } from 'react-redux'
import { useEffect } from "react"

function useUsers() {
    const dispatch = useDispatch()
    const [users, setUser] = useLocalStorage('users', [])
    useEffect(() => {
        dispatch(setUsers(users))
    }, [dispatch, users])

    const addUserFunc = name => {
        const user = {
			id: Math.random().toString(36).substring(2, 9),
			name: name,
            grades: [],
            average: 0
		}
		setUser(users => [...users, user])
        dispatch(addUser(user))
		return user
    }

    return { users, addUserFunc }
}

export default useUsers