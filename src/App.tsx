import { Ejercicio1 } from "./typescript/Ejercicio1";
import { Ejercicio2 } from "./typescript/Ejercicio2";
import { Ejercicio3 } from "./typescript/Ejercicio3";
import { Ejercicio4 } from "./typescript/Ejercicio4";
import { Ejercicio5 } from "./typescript/Ejercicio5";

//componente react -> rafc + enter
const App = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Ejercicios</h1>
      <Ejercicio1/>
      <Ejercicio2/>
      <Ejercicio3/>
      <Ejercicio4/>
      <Ejercicio5/>
    </div>
  )
}
export default App;


