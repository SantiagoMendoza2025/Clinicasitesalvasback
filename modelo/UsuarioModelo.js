const db = require('./bd/Conexion');

class UsuarioModelo{
    constructor(idusuario, nombres, telefono, correo, direccion) {
        this.idusuario = idusuario;
        this.nombres = nombres;
        this.telefono = telefono;
        this.correo = correo;
        this.direccion = direccion;
    }
}

class UsuarioDAO {
    static async getAll() {
        try {
            const result = await db.query('SELECT * FROM usuario ORDER BY idusuario');
            return result.rows;
        } catch (error) {
            console.error('Error en getAll:', error);
            throw error;
        }
    }

    static async getById(id) {
    try {
        const result = await db.query('SELECT * FROM usuario WHERE idusuario = $1', [id]);
        return result.rows[0];
    } catch (error) {
        console.error('Error en getById:', error);
        throw error;
    }
}

async save() {
    const query = `
        INSERT INTO usuario (nombres, telefono, correo, direccion)
        VALUES ($1, $2, $3, $4)
        RETURNING idusuario
    `;
    const values = [this.nombres, this.telefono, this.correo, this.direccion];
    try {
        const result = await db.query(query, values);
        this.idusuario = result.rows[0].idusuario;
        return this;
    } catch (error) {
        console.error('Error en save:', error);
        throw error;
    }
}

static async update(id, datos) {
    const fields = Object.keys(datos);
    const values = Object.values(datos);

    if (fields.length === 0) {
        throw new Error('No hay campos para actualizar');
    }

    const setClause = fields.map((field, index) => ${field} = $${index + 1}).join(', ');
    const query = UPDATE usuario SET ${setClause} WHERE idusuario = $${fields.length + 1};
    values.push(id);

    try {
        await db.query(query, values);
        return { idusuario: id, ...datos };
    } catch (error) {
        console.error('Error en update:', error);
        throw error;
    }
}

static async delete(id) {
    try {
        const result = await db.query('DELETE FROM usuario WHERE idusuario = $1', [id]);
        return result.rowCount > 0;
    } catch (error) {
        console.error('Error en delete:', error);
        throw error;
    }
}

// Para usar el método:
// UsuarioDAO.getAll().then(usuarios => {...}).catch(error => {...});


}

module.exports = UsuarioModelo;