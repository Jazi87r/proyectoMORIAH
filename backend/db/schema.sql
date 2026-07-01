CREATE TABLE celula (
	id SERIAL PRIMARY KEY,
	lider VARCHAR(50),
	personas SMALLINT,
	direccion VARCHAR(50),
	anfitrion VARCHAR(50)
);

CREATE TABLE persona (
	id VARCHAR(20) PRIMARY KEY,
	nombre VARCHAR(50),
	fecha_nacimiento DATE,
	celular VARCHAR(20),
	direccion VARCHAR(50),
	celula_id INTEGER REFERENCES celula(id)
);
