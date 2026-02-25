import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Tarjeta from './componentes/Tarjeta'
import img1 from '/img/img1.jpg'
import img2 from '/img/img2.jpg'
import img3 from '/img/img3.jpg'

function App() {

  return (
    <div className="App">
      <h1>Hola desde mi tarjetero</h1>
      <div className='row'>
        <Tarjeta color="primary" titulo="Welcome to London!" descr="Bienvenido al Londres, una ciudad única con una rica historia y cultura, capital del Fish and chips" imagen={img1}/>
        <Tarjeta color="success" titulo="Bonjour Paris" descr="Bienvenido a París, una ciudad llena de arte y cultura, capital del croissant" imagen={img2}/>
        <Tarjeta color="warning" titulo="Ciao Roma" descr="Bienvenido a Roma, la ciudad eterna. Una ciudad llena de historia y tradición, capital de la pasta!" imagen={img3}/>
      </div>      
    </div>   
  )
}

export default App
