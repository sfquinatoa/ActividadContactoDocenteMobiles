import {useState} from 'react'; 
export const Ejercicio5 = () => {
    const[contador, setContador]= useState(0);
    const incrementar = () =>{
        setContador (contador +5);
    };
    const disminuir = () =>{
        setContador(contador -5);
    };
    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-4 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">Acumulador de 5</h1>
        <div className="bg-gray-100 p-8 rounded text-center">
        <p className="text-6xl font-bold text-black mb-6">
            <input
            type= ""
            value= {contador}
            className="w-full px-4 py-2 border rounded-lg"/>
        </p>
        <div className="flex gap-4 justify-center">
        <button
            onClick={disminuir}
            className="bg-red-500 text-black px-6 py-3 rounded font-semibold hover:bg-red-600">
            Disminuir (-5)
        </button>
        <button
            onClick={incrementar}
            className="bg-green-500 text-black px-6 py-3 rounded font-semibold hover:bg-green-600">
            Incrementar (+5)
            </button>
        </div>
        </div>
        </div>
    </div>
    )
}
