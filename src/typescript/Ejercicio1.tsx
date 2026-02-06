import { useState } from 'react';


const calcularAreaCuadrado = (lado: number): number => {
  return lado * lado;
};

export const Ejercicio1 = () => {
    const [lado, setLado] = useState(5);
    const area = calcularAreaCuadrado(lado);

    return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-lg shadow-lg p-4 max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Calcular el area de un cuadrado
        </h1>
        <br></br>
        <br></br>
        <div className="space-y-4">
        <div style={{display:"flex", gap: "1rem"}}>
            <label className="block text-gray-700 mb-2">
            Lado del cuadrado:
            </label>
            <input
            type="number"
            value={lado}
            onChange={(e) => setLado(Number(e.target.value))}
            className="w-full px-4 py-2 border rounded-lg"
            />
            </div>
            <br></br>
            <div style={{display:"flex", gap: "1rem"}}>
            <label className="block text-gray-700 mb-2">
            Area:
            </label>
            <input
            type= ""
            value= {area}
            className="w-full px-4 py-2 border rounded-lg"
            />
            
            </div>
        </div>
    </div>
    </div>
    );
};



