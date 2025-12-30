import { Component } from "react";
import { movieCards } from "../../Data";
export default class extends Component{
     constructor(props){
        super(props);
    }
    render(){
        console.log(movieCards)
        return (
            <div style={{width:"300px",height:"500px",border:"2px solid gray",padding:"10px",boxShadow:"0px 0px 5px gray,0px 0px 10px gray"}}>
                <h1>{this.props.title}</h1>
                <img src={this.props.src} alt={this.props.title} style={{width:"100%",height:"200px"}}/>
                <p>{this.props.desc}</p>
                <p>{this.props.duration}</p>
                <p>{this.props.gener}</p>
                <span>{this.props.rating}</span>
                <span>{this.props.releaseYr}</span>
            </div>
        )
    }
}