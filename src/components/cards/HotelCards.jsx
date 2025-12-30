import { Component } from "react";
import { hotelCards} from "../../Data";
export default class HotelCards extends Component{
    constructor(props){
        super(props);
    }   
    render(){
        console.log(hotelCards);
        
        return (
            <>
            <div style={{width:"300px",height:"500px",border:"2px solid gray",padding:"10px",boxShadow:"0px 0px 5px gray,0px 0px 10px gray"}}>
                <h1>{this.props.title}</h1>
               <img src={this.props.src} alt={this.props.title} style={{width:"100%",height:"200px"}}/>
                <p>{this.props.description}</p>
                <span>📍{this.props.location}</span>
                <strong>₹{this.props.price}</strong>
                <p>Rating<span>{this.props.rating}</span></p>
                <p>amenities {this.props.amenities.join(",")}</p>
            </div>
            </>
            
        )
    }
}