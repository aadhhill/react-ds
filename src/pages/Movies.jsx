// import React from 'react'
import maintitle from"../assets/titlesalar.png"
import plus from"../assets/add-circle-line.svg"
import thumb from"../assets/thumb-up-line.svg"
import'./movies.css'
import Moviecard from"../components/MovieCard"


function Movies() {
  return (
    <div className="m-section">
      <div className="m-hero">
      <img src={maintitle} alt="" />
      <div className="m-hero-button">
        <button className="ply">play</button>
        <div className="special">
          <button><img src={plus} alt="" /></button>
          <button><img src={thumb} alt="" /></button>

        </div>

      </div>
      </div>
      <div className="content">
        <div className="side1">Ceasefire is a 2023 Indian Telugu-language epic action thriller film directed by Prashanth Neel and produced by Vijay Kiragandur under Hombale Films. The film stars Prabhas and Prithviraj Sukumaran alongside Shruti Haasan, Jagapathi Babu.</div>
      <div className="side2">
       <div className="cast">
        <h1>cast : </h1><p> Prabhas as Deva (Salaar), Prithviraj Sukumaran as Varadha Raja Mannar, Shruti Haasan as Aadhya, Jagapathi Babu as Raja Mannar, Bobby Simha as Bhaarava.</p>
        </div> 
        <div className="genre">
          <h1>genre</h1><p>action, Thriller, Crime, and Drama, with elements of political action and violence.</p>
        </div>
      </div>
      </div>
    <Moviecard/>
    </div>
  )
}

export default Movies