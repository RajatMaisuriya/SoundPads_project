import './App.css'

export default function pads(props){
        console.log(props.on)
    return (
        <button className={props.on ? "on" : undefined}  style={{backgroundColor:props.color}}></button>
    )
};