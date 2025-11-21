import { useState, useEffect } from 'react'
import './styles.css'

export function Example() {
    const [names, setNames] = useState([])

    const fetchNames = async () => {
        try {
            const response = await fetch("http://localhost:3333/")
            if (!response.ok) {
                throw new Error('Erro ao buscar Nomes')
            }

            const data = await response.json()
            setNames(data.message)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchNames()
    }, [])

    return(
        <div>
            <h1>Olá, Mundo!</h1>
            <ul>
                {names.map((name)=>(
                    <li key={name.id}>
                        <p>Nome: {name.name}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}