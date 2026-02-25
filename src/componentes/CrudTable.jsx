import React from "react";
import CrudTableRow from "./CrudTableRow";
import 'bootstrap/dist/css/bootstrap.min.css';

const CrudTable = ({ data, setDataToEdit, deleteData }) => {
    //Aqui mas que nada uso el mt-4 mb-4 para el espaciado de margins top y bottom
    //La clase table-responsive para el tema de el movimiento hacia el costado
    //En caso de no llegar con la resolucion para ver completo la tabla
    //Table-striped y table-bordered para el tema de las lineas separadoras en la tabla
    //thead-dark simplemente escribe en negrita los th de nombre, cuit, email, etc.
    return (
        <div className="container">
            <h3 className="mt-4 mb-4">Datos de Clientes</h3>
            <div className="table-responsive">
                <table className="table table-striped table-bordered">
                    <thead className="thead-dark">
                        <tr>
                            <th>Nombre y apellido</th>
                            <th>CUIT</th>
                            <th>Email</th>
                            <th>Dirección</th>
                            <th> Tipo de Cuenta</th>
                            <th>Teléfono</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.length === 0 ? (
                            <tr>
                                <td colSpan="7">Sin Datos</td>
                            </tr>
                        ) : (
                            data.map(el => (
                                <CrudTableRow key={el.id} el={el} setDataToEdit={setDataToEdit} deleteData={deleteData} />
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CrudTable;
