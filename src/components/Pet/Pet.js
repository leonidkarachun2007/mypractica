import './Pet.css';

export function Pet(props) {
    return <div id="main">
      <img src={props.image}/>
      <h1>Имя: {props.name}</h1>
      <h2>Вид: {props.type}</h2>
      <h3>Возраст: {props.age}</h3>
      <h3>Пол: {props.sex}</h3>
      <h3>Еда: {props.food}</h3>
      <h3>Паспорт: {props.passport}</h3>
      
  </div>
}


export function Grouppet(props) {
  return <div>
      <Pet image = "cat.jpg" name = "Муська"  type = "Кот" age = "6 лет" sex = "мужской" food = "Кошачий корм" passport = "Украинский и Европейский" />
       </div>
}


export default Pet;
