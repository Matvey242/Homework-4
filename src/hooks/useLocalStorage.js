import { useEffect, useState } from "react"

function useLocalStorage(key, initialValue) {
    const [storedV, setStoredV] = useState(() => {
        try {
            const item = window.localStorage.getItem(key)
            return item ? JSON.parse(item) : initialValue
        } catch (err) {
            console.log(err)
            return initialValue
        }
    })

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(storedV))
        } catch (err) {
            console.log(err)
        }
    }, [key, storedV])

    return [storedV, setStoredV]
}

export default useLocalStorage
