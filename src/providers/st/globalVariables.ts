import {Injectable} from '@angular/core';

@Injectable()
export class GlobalVars {

  usuario;
  nuevoDocto;
  page;
  almacen;
  almacenes;
  sucursal;
  tae;
  servicio;
  comision;
  printer;
  constructor() {
    this.usuario = {};
    this.almacen = {};
    this.sucursal = {};
    this.nuevoDocto = true;
    this.page = 'home';
    this.tae = {};
    this.servicio = {};
    this.almacenes = [];
    this.comision = {};
    this.printer = '8C:DE:52:BA:B2:33';
  }

  setMyGlobalVar(variable, value) {
    this[variable] = value;
  }

  getMyGlobalVar(variable) {
    return this[variable];
  }

}