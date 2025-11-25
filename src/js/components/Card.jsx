import React from 'react';





function Card(props) {
    return (
       
            
              
                <div className="col-md-4">
                    <div className="card">
                        <img src={props.img} className="card-img-top" alt="Card" />
                        <div className="card-body">
                            <h5 className="card-title">{props.title}</h5>
                            <p className="card-text">
                               {props.text}
                            </p>
                        </div>
                        <div className="card-footer bg-dark">
                            <button className="btn btn-primary btn-sm">Inventory</button>
                        </div>
                    </div>
                </div>

    
    );
}

export default Card;