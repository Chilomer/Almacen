import { HttpClient, HttpHeaders } from '@angular/common/http';
import { LoadingController} from 'ionic-angular';
import { Injectable } from '@angular/core';
import { HTTP } from '@ionic-native/http/ngx';
import { Headers } from '@angular/http';

/*
  Generated class for the StProvider provider.

  See https://angular.io/guide/dependency-injection for more info on providers
  and Angular DI.
*/
@Injectable()
export class StProvider {
  url;
  token;

  constructor(private http: HttpClient, public loadingCtrl: LoadingController, private https: HTTP) {
    this.url = 'https://ubuntu1.stshop.club:93/'
    //BOTANERO
    // this.url = 'https://ubuntu1.stshop.club:83/'
      // this.url = 'http://127.0.0.1:8000/'
    // this.init();
  }
  
  init() {
    // let loading = this.loadingCtrl.create({
    //   content: 'Cargando...'
    // })
    // loading.present();
    // this.http.post(this.url + 'api/auth/login', {email: 'stshop@compart.com.mx', password: 'Compart33461'})
    //   .subscribe((response) => {
    //       this.token = response;
    //       loading.dismiss();
    //     },
    //     error => {
    //       loading.dismiss();
    //     } 
    //   )
  }

  login(data){
    let headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json');
    headers.append('Access-Control-Allow-Origin',  'true');
    headers.append('Authorization', 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ');

    let httpOptions = {
        headers: headers
    }
    console.log('aaaa')
    return this.http.post(this.url + 'api/v1/personal/loginRuta', data, httpOptions);
  }

  getTiposDocumento() {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/tipos_documento/compra', httpOptions);
  }

  getTiposDocumentoVenta() {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/tipos_documento/todos', httpOptions);
  }

  getDocumentos(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/pedidos/documentos?tipoDocto='+data, httpOptions);
  }

  getDocumentoFolio(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/pedidos/documento/'+data, httpOptions);
  }

  getDocumentosCompra(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/pedidos/documentoCompra?tipoDocto='+data, httpOptions);
  }

  getDocumentosSalida(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/pedidos/documentosByLote?tipoDocto='+data, httpOptions);
  }

  
  getDocumentosDetalles(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/pedidos/documentos/detalles', data);
  }

  getDocumentosDetallesByLote(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/pedidos/documentos/detallesbyLote', data);
  }



  getUbicaciones() {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/Ubicaciones', httpOptions);
  }

  getArticulos(bySubstring = '', page = 1) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/articulos?with=iva,ieps,moneda&page='+ page + '&filtros=struta:1&bySubstring=' + bySubstring, httpOptions);
  }
  getClientes(bySubstring = '') {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/clientes?bySubstring=' + bySubstring, httpOptions);
  }

  getImage() {
    let httpOptions = {
      responseType: 'arraybuffer',
      headers: new HttpHeaders({
        'Content-Type':  'image/png',
        'Access-Control-Allow-Origin':  'true'
      })
      
    }
    var headers = new HttpHeaders({
      'Content-Type':  'image/png',
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT'
    })
    return this.http.get('assets/imgs/logo.png',{headers, responseType: 'arraybuffer'});
  }

  getImagebmp() {
    let httpOptions = {
      responseType: 'arraybuffer',
      headers: new HttpHeaders({
        'Content-Type':  'image/png',
        'Access-Control-Allow-Origin':  'true'
      })
      
    }
    var headers = new HttpHeaders({
      'Content-Type':  'image/png',
      'Access-Control-Allow-Origin':  '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT'
    })
    return this.http.get('assets/imgs/reyBotanero.bmp',{headers, responseType: 'arraybuffer'});
  }

  postTicket(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/pedidos/ticket', data);
  }

  postPago(data, idinterno) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/pedidos/' + idinterno + '/pagos', data);
  }

  postUbicaciones(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/pedidos/ubicaciones', data);
  }

  postUbicacionesInventario(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/pedidos/ubicacionesInventario', data);
  }

  postUbicacionesSalida(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/pedidos/ubicacionesSalida', data);
  }

  getTickets(tipodocto, sucursal) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/pedidos/documento?tipoDocto=' + tipodocto + '&sucursal=' + sucursal, httpOptions);
  }

  getInventario(sucursal = '') {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/articulos/inventario?struta=1&sucursal='+ sucursal, httpOptions);
  }

  postMovimiento(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/Corte/movimiento', data);
  }
  
  postCorte(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.post(this.url + 'api/v1/Corte/corteTurno', data);
  }

  getServicios() {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'text/plain',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      }),
      responseType: 'text' as 'text'
    }
    return this.http.get(this.url + 'api/v1/articulos/servicios', httpOptions)
    // return this.http.get('http://www.celjava.com:9092/service.asmx/pos_prices_products?jrquest={"User":"6144135400","Password":"Prueba$$"}', httpOptions)
  }

  postServicios(data) {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      }),
      responseType: 'text' as 'text'
    }
    return this.http.post(this.url + 'api/v1/articulos/servicios', data, httpOptions);
    // return this.http.get('http://www.celjava.com:9092/service.asmx/pos_prices_products?jrquest={"User":"6144135400","Password":"Prueba$$"}', httpOptions)
  }

  getArticuloTaeServ() {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      })
    }
    return this.http.get(this.url + 'api/v1/articulos/servtae', httpOptions)
    // return this.http.get('http://www.celjava.com:9092/service.asmx/pos_prices_products?jrquest={"User":"6144135400","Password":"Prueba$$"}', httpOptions)
  }

  getBalance() {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'Access-Control-Allow-Origin':  'true',
        'Authorization':  'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL3VidW50dTEuc3RzaG9wLmNsdWIvYXBpL2F1dGgvbG9naW4iLCJpYXQiOjE1NzA0NzIwMzYsImV4cCI6MTU3MDU1ODQzNiwibmJmIjoxNTcwNDcyMDM2LCJqdGkiOiI5cERPeXk5Y2FvNjZlUzNPIiwic3ViIjo1LCJwcnYiOiI4N2UwYWYxZWY5ZmQxNTgxMmZkZWM5NzE1M2ExNGUwYjA0NzU0NmFhIn0.gKS3y86Bg-E2LmxcMily00G2QqUbiOsyNyoApxPpQbQ'
      }),
      responseType: 'text' as 'text'
    }
    return this.http.get(this.url + 'api/v1/articulos/balance', httpOptions)
    // return this.http.get('http://www.celjava.com:9092/service.asmx/pos_prices_products?jrquest={"User":"6144135400","Password":"Prueba$$"}', httpOptions)
  }
}
