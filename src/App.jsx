import { Component } from "react";
// import cardDetails from "./Data";
// import Child from "./Child";
import Cards from "./Cards";
import DefaultProps from "./DefaultProps";
export default class App extends Component{
  render(){
    // console.log(cardDetails);
    return <>
    {/* <Child ename="geetha" age={21}></Child>
    <Child ename="sri" age={23}></Child>
    <Child ename="ram" age={25}></Child> */}
    {/* <Cards imgSrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png" 
    altName="card-1" title="CompTIA" description="Cloud,Networking,CyberSecurity"> </Cards> */}
    {/* <Child ename="geetha"
    age={21}
    present={true}
    otheDetails={null}
    skills={["java","python","WebDevelopment"]}
    empaddress={{area:"kphb",street:"templeRoad"}}
    empData={function() {console.log("hello")}}
    ></Child> */}
    {/* {cardDetails.map(res=>
      <Cards imgSrc={res.altName} altName={res.altName} title={res.title} description={res.description}></Cards>
    )} */}
    <Cards></Cards>
    <DefaultProps mobileNumber={9989969339} name="geethasriram"></DefaultProps>
    </>
  }
}
