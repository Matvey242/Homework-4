import { createSlice } from "@reduxjs/toolkit"

const calculate = (grades) => {
    if (grades.length === 0) return ''
    const sum = grades.reduce((a, b) => a + b, 0)
    const res = sum / grades.length
    return res.toFixed(2)
}

const usersSlice = createSlice({
    name: 'users',
    initialState: {
        users: []
    },
    reducers: {
        addUser(state, action) {
            state.users.push(action.payload);
        },
        setUsers(state, action) {
            state.users = action.payload
        },
        updateGrades(state, action) {
            const { id, gradesArray } = action.payload
            const user = state.users.find(u => u.id === id)
            if (user) {
                user.grades = gradesArray
                user.average = calculate(user.grades)
            }
        }
    }
})

export const { addUser, setUsers, updateGrades } = usersSlice.actions
export default usersSlice.reducer
