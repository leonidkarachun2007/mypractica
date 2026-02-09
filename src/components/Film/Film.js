import './Film.css';

export function Film(props) {
    return <div id="main">
      <img src={props.image}/>
      <h1>{props.name}</h1>
      <h2>{props.director}</h2>
      <h3>{props.year}</h3>
      
  </div>
}


export function Groupfilm(props) {
  return <div>
      <Film image = "wd.jpg" name = "Парни со стволами"  director = "Тодд Филлипс" year = "2016 год"/>
       </div>
}

export default Film;
