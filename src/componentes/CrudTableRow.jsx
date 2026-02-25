import React from "react";

const CrudTableRow = ({ el, setDataToEdit, deleteData }) => {
    const { name, cuit, email, dir, tipo_cuenta, telefono, id } = el;
 //Uso de btn-group, el btn-primary y btn-danger para el color y el estilo de los botones.
    return (
        <tr>
            <td>{name}</td>
            <td>{cuit}</td>
            <td>{email}</td>
            <td>{dir}</td>
            <td>{tipo_cuenta}</td>
            <td>{telefono}</td>
            <td>
                <div className="btn-group" role="group">
                    <button type="button" className="btn btn-primary" onClick={() => setDataToEdit(el)}>Editar</button>
                    <button type="button" className="btn btn-danger" onClick={() => deleteData(id)}>Eliminar</button>
                </div>
            </td>
        </tr>
    );
};

export default CrudTableRow;