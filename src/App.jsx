
import './User.css';

function App(){
  return (
    <div className="wrapper">
      <h1>Back ground color changer</h1>
      <input type="color" onChange={(e)=>{
        document.body.style.background =e.target.value 
      }} />


    </div>
  )
}
export default App