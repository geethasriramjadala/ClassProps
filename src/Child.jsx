import { Component } from "react";
export default class Child extends Component{
            constructor(props)
            {
                super(props)
            }
            render(){
                console.log(this.props);
                return (
                    <div>
                        {/*<p>my name is {this.props.ename} and my age is {this.props.age}</p> */}
                        {/* <p>my name is{this.props.ename}and my age is{this.props.age}and i am living in {this.props.empaddress.street} skills are{this.props.skills[1]} {this.props.empData()}</p> */}
                    </div>
                )
            }
}