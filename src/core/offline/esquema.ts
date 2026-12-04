import { Schema, Table, column } from '@powersync/common';

/**
 * Esquema local SQLite para PowerSync.
 *
 * IMPORTANTE:
 * - PowerSync agrega automáticamente la columna `id` (TEXT) como clave primaria.
 * - Este esquema inicial refleja las entidades base definidas para la Etapa 1 y 2.
 * - Conforme avancemos en los módulos (A-K), iremos agregando aquí las tablas
 *   sincronizables junto con las Sync Rules de PowerSync en el servidor.
 */

const perfilesUsuario = new Table(
  {
    usuario_auth_id: column.text,
    nombre_completo: column.text,
    correo: column.text,
    rol_codigo: column.text,
    activo: column.integer,
    actualizado_en: column.text,
  },
  {
    indexes: {
      por_auth: ['usuario_auth_id'],
      por_rol: ['rol_codigo'],
    },
  }
);

const ministerios = new Table(
  {
    nombre: column.text,
    descripcion: column.text,
    estado: column.text,
    actualizado_en: column.text,
  },
  {
    indexes: {
      por_nombre: ['nombre'],
    },
  }
);

const cultos = new Table(
  {
    titulo: column.text,
    fecha_hora: column.text,
    tipo_culto: column.text,
    estado: column.text,
    observaciones: column.text,
    creado_por: column.text,
    actualizado_en: column.text,
  },
  {
    indexes: {
      por_fecha: ['fecha_hora'],
    },
  }
);

export const EsquemaLocalPowerSync = new Schema({
  perfiles_usuario: perfilesUsuario,
  ministerios,
  cultos,
});

export type TiposBaseLocal = (typeof EsquemaLocalPowerSync)['types'];
