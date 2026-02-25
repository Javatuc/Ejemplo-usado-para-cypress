import React, { useEffect, useState } from "react";
import { httpHelper } from "../Helpers/httphelper";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './CrudForm.css';
const initialForm = {
    id: "",
    name: "",
    cuit: "",
    email:"",
    dir:"",
    tipo_cuenta:"",
    telefono:"",
};

const CrudForm = ({ createData, updateData, dataToEdit, setDataToEdit }) => {
    const [form, setForm] = useState(initialForm);
   //Este se encarga de el editado del formulario
    useEffect(() => {
        if (dataToEdit) {
            setForm(dataToEdit);
        } else {
            setForm(initialForm);
        }
    }, [dataToEdit]);

    //Se encarga de agarrar los cambios que se hacen en el formulario
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    //Se encarga tanto de evitar que se suba el formulario si no se cumplen ciertas condiciones.
    const handleSubmit = async (e) => {
        e.preventDefault();
        //regex para evitar que se suban cuits invalidos
        const cuitRegex =/\b(20|23|24|27|30|33|34)(\D)?[0-9]{8}(\D)?[0-9]$/;
        //Uso el if este para evitar problemas al usar el de los || si no se repiten los mensajes
       if(!form.cuit){
        console.log("pase por aqui");
       }
       //Si se agrego algun valor al input va por este lado y verifica si el cuit es valido.
        else{
            if(!cuitRegex.test(form.cuit)){
            alert("Ingresa un CUIT valido");
            return;}
        }
          //regex para evitar que se suban emails invalidos
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          //Uso el if este para evitar problemas al usar el de los || si no se repiten los mensajes
        if(!form.email){
            console.log("pase por aqui");
        }
        //Si se agrego algun valor al input va por este lado y verifica si el email es valido con el regex.
        else{
             if (!emailRegex.test(form.email)) {
            alert("Ingresa un email valido");
            return;
        }
    }
    //Y un if general para evitar que se suba cualquier campo vacio.
        if (!form.name || !form.cuit || !form.dir || !form.email || !form.telefono || !form.tipo_cuenta) {
            alert('Datos Incompletos');
            return;
        }
        
    
        const api = httpHelper();
    //Se encarga de separar nuevos ingresos de los viejos, en caso de no tener id se agrega como un nuevo dato
    //Caso contrario si ya cuenta con id significa que se esta editando un ingreso anterior.
        try {
            let response;
            if (!form.id) {
                //Crea una id unica en formato string haciendo uso del horario.
                const newData = { ...form, id: `${Date.now()}` };
                response = await api.post("http://localhost:5000/users", { body: newData });
                createData(response);
            } else {
                response = await api.put(`http://localhost:5000/users/${form.id}`, { body: form });
                updateData(response);
            }
            //Se encarga de dejar vacio el formulario
            handleReset();
            //En caso de error con la db deja un mensaje de error.
        } catch (error) {
            console.error("Error al enviar los datos:", error);
        }
    };

    //Deja el formulario en su estado inicial (vacio)
    const handleReset = () => {
        setForm(initialForm);
        setDataToEdit(null);
    };

    //Esto es el formulario en si en formato html con bootstrap haciendo uso del
    //form-control y el mb-3 para el estilo del mismo
    //Tambien se hace uso del input-group y input-group-text para poner al lado los iconos de bootstrap-icons
    //Los botones usan el btn primary y secondary ademas el submit cambia segun se este por editar
    //o no un ingreso haciendo uso de algo similar al h3
    return (
        <div className="container">
            <h3>{form.id ? 'Editar' : 'Agregar'}</h3>
            <form onSubmit={handleSubmit}>
            <div className="mb-3 input-group">
                    <span className="input-group-text"><i className="bi bi-person"></i></span>
                    <input
                        type="text"
                        className="form-control"
                        name="name"
                        placeholder="Nombre"
                        onChange={handleChange}
                        value={form.name}
                    />
                </div>
                <div className="mb-3 input-group">
                    <span className="input-group-text"><i class="bi bi-person-vcard-fill"></i></span>
                    <input
                        type="text"
                        className="form-control"
                        name="cuit"
                        placeholder="Cuit del usuario"
                        onChange={handleChange}
                        value={form.cuit}
                    />
                </div>  
                <div className="mb-3 input-group">
                    <span className="input-group-text"><i class="bi bi-envelope"></i></span>
                    <input
                        type="text"
                        className="form-control"
                        name="email"
                        placeholder="Email del usuario"
                        onChange={handleChange}
                        value={form.email}
                    />
                </div>
                <div className="mb-3 input-group">
                   <span className="input-group-text"><i class="bi bi-house"></i></span>
                    <input
                        type="text"
                        className="form-control"
                        name="dir"
                        placeholder="Dirección del usuario"
                        onChange={handleChange}
                        value={form.dir}
                    />
                </div>
                <div className="mb-3 input-group">
                    <span className="input-group-text"><i class="bi bi-currency-dollar"></i></span>
                    <select
                        name="tipo_cuenta"
                        className="form-control"
                        value={form.tipo_cuenta}
                        onChange={handleChange}
                    >
                        <option value="">Seleccionar Tipo de Cuenta</option>
                        <option value="Cuenta Corriente">Cuenta Corriente</option>
                        <option value="Cuenta Sueldo">Cuenta Sueldo</option>
                        <option value="Caja de Ahorro">Caja de Ahorro</option>
                        <option value="Cuenta Unica">Cuenta Unica</option>
                    </select>
                </div>
                <div className="mb-3 input-group">
                    <span className="input-group-text"><i class="bi bi-telephone"></i></span>
                    <input
                        type="text"
                        className="form-control"
                        name="telefono"
                        placeholder="Telefono del usuario"
                        onChange={handleChange}
                        value={form.telefono}
                    />
                </div>
                <button type="submit" className="btn btn-primary mr-2">{form.id ? "Aceptar" : "Agregar"}</button>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>Limpiar</button>
            </form>
        </div>
    );
};

export default CrudForm;