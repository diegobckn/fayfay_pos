import StorageSesion from '../Helpers/StorageSesion.ts';
import IProduct from '../Types/IProduct.ts';
import Model from './Model';
import BaseConfig from "../definitions/BaseConfig.ts";
import IPagoBoleta, { IProductoPagoBoleta, ITransferencia } from '../Types/IPagoBoleta.ts';
import axios from 'axios';
import ModelConfig from './ModelConfig.ts';
import EndPoint from './EndPoint.ts';
import MetodosPago from '../definitions/MetodosPago.ts';
import System from '../Helpers/System.ts';
import ModelSingleton from './ModelSingleton.ts';
import dayjs from 'dayjs';


class PasarelaPagoMP extends ModelSingleton {

  // static urlBase = "https://api-uat-getnet-posintegrado.ione.cl/api/postxs"
  // static isProduction = false

  static urlBase = "https://softus.com.ar/easypos/mp-point"
  static isProduction = false

  // static urlBase = "https://api-gcp2-getnet-posintegrado.ione.cl/api/postxs"
  // static isProduction = true



  static getLinkVinculacion(callbackOk: any, callbackError: any) {
    var endpoint = this.urlBase + "/get-link-vinculacion"
    EndPoint.sendPost(endpoint, {
      "licencia": ModelConfig.get("licencia"),
      "sucursal": ModelConfig.get("sucursal"),
      "caja": ModelConfig.get("puntoVenta"),
    }, (response: any) => {
      if (response.status === true) {
        var link = response.link
        var vinculado = response.linked
        callbackOk(link, response, vinculado)
      } else {
        callbackError("Error al obtener el link de vinculación")
      }
    }, (error: any) => {
      callbackError("Error al obtener el link de vinculación")
    })
  }
  
  static tieneVinculacion(callbackOk: any, callbackError: any) {
    var endpoint = this.urlBase + "/has-vinculacion"
    EndPoint.sendPost(endpoint, {
      "licencia": ModelConfig.get("licencia"),
      "sucursal": ModelConfig.get("sucursal"),
      "caja": ModelConfig.get("puntoVenta"),
    }, (response: any) => {
      if (response.status === true) {
        callbackOk(response)
      } else {
        callbackError("no tiene vinculación")
      }
    }, (error: any) => {
      callbackError("Error al obtener el link de vinculación")
    })
  }
  
  static getSucursales(callbackOk: any, callbackError: any) {
    var endpoint = this.urlBase + "/get-sucursales"
    EndPoint.sendPost(endpoint, {
      "licencia": ModelConfig.get("licencia"),
      "sucursal": ModelConfig.get("sucursal"),
      "caja": ModelConfig.get("puntoVenta"),
    }, (response: any) => {
      if (response.status === true) {
        callbackOk(response)
      } else {
        callbackError("no tiene vinculación")
      }
    }, (error: any) => {
      callbackError("Error al obtener el link de vinculación")
    })
  }

  static getCajas(idSucursal:string,callbackOk: any, callbackError: any) {
    var endpoint = this.urlBase + "/get-cajas"
    EndPoint.sendPost(endpoint, {
      "idSucursal": idSucursal,
      "licencia": ModelConfig.get("licencia"),
      "sucursal": ModelConfig.get("sucursal"),
      "caja": ModelConfig.get("puntoVenta"),
    }, (response: any) => {
      if (response.status === true) {
        callbackOk(response)
      } else {
        callbackError("no tiene vinculación")
      }
    }, (error: any) => {
      callbackError("Error al obtener el link de vinculación")
    })
  }
};

export default PasarelaPagoMP;