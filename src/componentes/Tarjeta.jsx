import React from 'react'

function Tarjeta(props) {
  return (
            <div className={`card col-12 col-md-6 col-lg-4`}>
                <img src={props.imagen} className="card-img-top" alt="..."/>
                <div className="card-body">
                    <h5 className="card-title">{props.titulo}</h5>
                    <p className="card-text">{props.descr}</p>
                    <a href="https://www.visitrome.com" className={`btn btn-${props.color}`}>Visit {props.titulo}</a>
                </div>
            </div> 
  )
}

export default Tarjeta