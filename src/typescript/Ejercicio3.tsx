
const dividir = (arreglo: number[]): number[] =>{
    return arreglo.map(numero => numero/5);
}
export const Ejercicio3 = () => {
    const arregloInicial =[5,10,15,20,25,30,35,40,45,50];
    const arregloResultado = dividir(arregloInicial);
    return(
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-4 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">Dividir Arreglo para 5</h1>
    
        <div className="space-y-4">
        <div className="bg-gray-100 p-4 rounded">
        <p className="font-semibold mb-2">Arreglo Inicial:</p>
        <p className="text-lg">[{arregloInicial.join(', ')}]</p>
        </div>

        <div className="bg-blue-100 p-4 rounded">
        <p className="font-semibold mb-2">Arreglo Dividido para 5:</p>
        <p className="text-lg font-bold text-blue-600">
            [{arregloResultado.join(', ')}]
        </p>
        </div>
        </div>
    </div>
    </div>
    );
};
