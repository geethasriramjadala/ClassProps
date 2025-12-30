import { Component } from "react";
import { productCards } from "../../Data";
export default class extends Component{
        constructor(props){
        super(props)
        }
        render(){
    console.log(productCards)
    return (
        <div  style={{width:"300px",height:"400px",border:"2px solid gray",padding:"10px",boxShadow:"0px 0px 5px gray,0px 0px 10px gray"}}>
            <h1>{this.props.title}</h1>
           <img src={this.props.src} alt={this.props.title} style={{width:"100%",height:"200px"}}/>
            <p>{this.props.price}</p>
            <p>{this.props.inStock}</p>
            <span>{this.props.rating}</span>
        </div>
    )
    }
}