import { configureStore } from '@reduxjs/toolkit'
import usersReducer from './slices/addUserSlice.js'

const store = configureStore({
    reducer: {
        users: usersReducer
    },
})

export default store