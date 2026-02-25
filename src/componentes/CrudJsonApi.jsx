import React, { useEffect, useState } from "react";
import { httpHelper } from "../Helpers/httphelper.jsx";
import CrudForm from "./CrudForm.jsx";
import CrudTable from "./CrudTable.jsx";

const CrudJsonApi = () => {
    const [db, setDb] = useState([]);
    const [dataToEdit, setDataToEdit] = useState(null); 

    let api = httpHelper();
    let url = "http://localhost:5000/users";

    useEffect(() => {
        api.get(url).then(res => {
            if (!res.err) { 
                setDb(res); 
            }
        }).catch(err => {
            console.error("Error al conectar con la base de datos", err);
        });
    }, []);

    //Se encarga de la creacion de nuevos items en la base de datos 
    const createData = (data) => {
        data.id = Date.now();
        setDb([...db, data]);
    }
//Se encarga de actualizar un item en la base de datos
    const updateData = (data) => {
        let newData = db.map((el) => el.id === data.id ? data : el);
        setDb(newData);
    }
//Se encarga de borrar un item de la base de datos
    const deleteData = async (id) => {
        const isDelete = window.confirm(`¿Estás seguro de eliminar el usuario con ID ${id}?`);
        if (isDelete) {
            try {
                //uso del await para evitar problemas en la busqueda
                await api.del(`http://localhost:5000/users/${id}`); 
                const newData = db.filter(el => el.id !== id);
                setDb(newData);
            } catch (error) {
                console.error("Error al eliminar:", error);
            }
        }
    };

    return (
        <div>
            <h1>Administracion Banco Imaginario 3158</h1>
            <CrudForm createData={createData} updateData={updateData} dataToEdit={dataToEdit} setDataToEdit={setDataToEdit} />
            <CrudTable data={db} setDataToEdit={setDataToEdit} deleteData={deleteData} />
        </div>
    );
}

export default CrudJsonApi;