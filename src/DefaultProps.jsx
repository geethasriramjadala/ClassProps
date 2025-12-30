import { Component } from "react";
export default class DefaultProps extends Component{
    constructor(props){
        super(props)
    }
    static defaultProps={
        gender:"F",
        nickName:"Bondam"
    }
    render(){
        console.log(this.props);
        return (
            <>
            <h1>{this.props.name}</h1>
            <span>{this.props.mobileNumber}</span>
            <div>{this.props.gender}</div>
            <div>{this.props.nickName}</div>
            </>
        )
    }
}