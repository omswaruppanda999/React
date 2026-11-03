import { useEffect, useState } from "react"; 

function useCurrencyInfo(currencies){
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json`)
        .then((res) => res.json())
        .then((res) => setData(res[currencies]))
        console.log(data)
    }, [currencies])
    console.log(data)
    return data
}

export default useCurrencyInfo