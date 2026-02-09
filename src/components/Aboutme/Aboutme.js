import './Aboutme.css';

export function Aboutme(props) {
    return <div id="main">
      <img src={props.image}/>
      <h1>{props.name}</h1>
      <p>Дата Рождение: {props.date}</p>
      <p>Образование: {props.education}</p>
      <p>Скиллы: {props.skills}</p>
      <p>Инструменты: {props.tools}</p>
      <a href="https://github.com/leonidkarachun2007">{props.portfolio}</a>
      
  </div>
}


export function Groupaboutme(props) {
  return <div id="container">
      <Aboutme image = "myphoto.jpg" name = "Karachun Leonid"  date = "09.03.26" education = "It Step College" skills = "Web Designer, Front-End Junior" tools = "photoshop, illustrator, figma, node.js, html, css, javascript,react" portfolio = "LOOK MY PORTFOLIO IN GITHUB"/>
       </div>
}

export default Aboutme;
