

interface Alumno {
nombre:String;
edad: number;
calificacion: number;
}
const calcularPromedio = (alumnos: Alumno[]): number =>{
    const suma = alumnos.reduce((total,alumno) =>total+alumno.calificacion, 0);
    return suma/ alumnos.length;
};
export const Ejercicio4 = () => {
    const alumnos: Alumno[] = [
    {
    nombre: 'Viviana',
    edad: 19,
    calificacion: 10,
    },
    {
    nombre: 'Wendy',
    edad: 20,
    calificacion: 8,
    },
    {
    nombre: 'Gerson',
    edad: 18,
    calificacion: 9,
    }
    ];

    const promedio = calcularPromedio(alumnos);
    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-4 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center">Promedio de Calificaciones</h1>
        
        <div className="bg-gray-100 p-4 rounded">
        <p className="font-semibold mb-6"><strong>Lista de Alumnos</strong></p>
        {alumnos.map((alumno, index) => (
            <div key={index} className="bg-white p-3 rounded mb-2">
            <p><strong>Nombre:</strong> {alumno.nombre}</p>
            <p><strong>Edad:</strong> {alumno.edad} años</p>
            <p><strong>Calificación:</strong> {alumno.calificacion}</p>
            </div>
        ))}
        </div>

        <div className="bg-green-100 p-4 rounded text-center">
        <p className="font-semibold mb-2">Promedio General:</p>
        <p className="text-4xl font-bold text-green-600">
            {promedio.toFixed(2)}
        </p>
        </div>
    </div>
    </div>

    
    );
};
