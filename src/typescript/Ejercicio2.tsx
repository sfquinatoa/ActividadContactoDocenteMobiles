import { useState } from 'react';

const sumaArreglo = (numeros:number[]): number =>{
    return numeros.reduce((suma, numero) => suma + numero, 0);
};
export const Ejercicio2 = () => {

    const [numeros, setNumeros] = useState('1, 2, 3, 4, 5');
    const arreglo = numeros.split(',').map(n => Number(n.trim())).filter(n => !isNaN(n));
    const suma = sumaArreglo(arreglo);

    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-4 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">Suma de Arreglo</h1>
        
    <input
        type="text"
        value={numeros}
        onChange={(e) => setNumeros(e.target.value)}
        placeholder="1, 2, 3, 4, 5"
        className="border p-2 rounded w-full mb-4"
        />

        <div className="bg-blue-100 p-4 rounded">
        <p className="text-2xl font-bold mt-2">Suma: {suma}</p>
        </div>
    </div>
    </div>
    );
};


