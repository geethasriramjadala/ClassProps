// import { Component } from "react";
// export default class Cards extends Component{
//     constructor(props)
//     {
//         super(props)
//     }
//     render(){
//         <div>
//              <img src={this.props.imgSrc} alt="{this.props.altName}" style={{width:"200px"}}/>
//             <h1>{this.props.title}</h1>
//             <p>{this.props.description}</p>
//         </div>
        
//     }
// }
import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import { hotelCards,movieCards,productCards,foodCards } from "./Data";
import MovieCards from "./components/cards/MovieCards";
import ProductCards from "./components/cards/ProductCards";
import FoodCards  from "./components/cards/FoodCards";
export default class Cards extends Component{
    constructor(props)
    {
        super(props);
    }
    render(){
        console.log(hotelCards,movieCards,productCards,foodCards);
        return<>
            <div style={{display:"flex",flexWrap:"wrap",gap:"50px",border:"2px dashed black",padding:"20px"}}>
                {hotelCards.map(hotelCard=>{
                    return <HotelCards title={hotelCard.title} src={hotelCard.imgSrc} description={hotelCard.description} price={hotelCard.pricePerNight} rating={hotelCard.rating} location={hotelCard.location} amenities={hotelCard.amenities}></HotelCards>
                })}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"50px",border:"2px dashed black",padding:"20px"}}>
                {movieCards.map(movieCard=>{
                    return <MovieCards title={movieCard.title} src={movieCard.imgSrc} desc={movieCard.description} gener={movieCard.genre} rating={movieCard.rating} duration={movieCard.duration} releaseYr={movieCard.releaseYear}></MovieCards>
                })}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"50px",border:"2px dashed black",padding:"20px"}}>
                {productCards.map(productCard=>{
                    return <ProductCards title={productCard.title} src={productCard.imgSrc} rating={productCard.rating} price={productCard.price} inStock={productCard.inStock}></ProductCards>
                })}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"50px",border:"2px dashed black",padding:"20px"}}>
                {foodCards.map(foodCard=>{
                    return <FoodCards title={foodCard.title} src={foodCard.imgSrc} rating={foodCard.rating} price={foodCard.price} inStock={foodCard.inStock} desc={foodCard.description} category={foodCard.category} isVeg={foodCard.isVeg}></FoodCards>
                })}
            </div>
        </>
        
    }
}