
import { useEffect, useState } from "react";

function UseEffect(){

    const[plus, setplus] = useState(0)
    const[minus, setminus] = useState(0)
    const[data, setData] = useState([])
    useEffect(()=> {
        alert('Count мәні азайды' + minus)
    }, [minus])
    useEffect(()=> {
        alert('Count мәні жоғарлады' + plus)
    }, [plus])


function get_data(){

    fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(response => response.json())
    .then(data => {
        console.log(data)
        setData(data)})
    .catch(err=> alert("Деректер жүктелуде"))
}


useEffect(()=> {
    alert('Деректер жаңарды')
}, [data])
return(
    <div>
        <button onClick={()=> setplus(plus+1)}>+</button>
        <button onClick={()=> setminus(minus-1)}>-</button>
        <p>{plus}</p>
        <p>{minus}</p>
        <button onClick={get_data}>Деректерді алу</button>
    </div>
)


}

export default UseEffect