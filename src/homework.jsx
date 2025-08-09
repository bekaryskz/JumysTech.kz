import { usestate } from "react"

function Homework(){
    const[isRegister, setRegister] = usestate(false)
    const[islogin, setLogin] = usestate(false)
    return(
<div>
    isRegister ?
    <div className="register">
        <h1>Register Form</h1>
        <input type="text" name="" value=""/>
        <input type="text" name="" value=""/>
        <button type="" onClick={()=> setRegister(!isRegister)}>Register</button>
    </div> : islogin ?
    <div className="login">
        <h1>Бастапқы бетке қош келдідіңіз</h1>
        <button type="" onClick={()=> setLogin(!islogin)}>log out<button/>
    </div> :
    <div className="first_page">
        <h1>Жуйеге кіру қажет</h1>
    <button onClick={()=> setLogin(!islogin)}>login</button>
       <button onClick={()=> setRegister(!isRegister)}>login</button>
    </div>
    
</div>
    )
}
export default Homework