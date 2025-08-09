import App from "./App"

function Exapmle(props) {
    return(
        <div className="box">
            <h1>My name: {props.name}</h1>
            <img src={props.img} alt=""></img>
            <p>bio: {props.bio}</p>
            
            
            
        </div>
    )
}
export default Exapmle