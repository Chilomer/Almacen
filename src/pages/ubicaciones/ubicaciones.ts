import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { TipoDocumentoPage } from '../tipoDocumento/tipoDocumento';
import { AlertController, LoadingController } from 'ionic-angular';
import { ViewController, NavParams } from 'ionic-angular';



@Component({
  selector: 'page-ubicaciones',
  templateUrl: 'ubicaciones.html'
})
export class UbicacionesPage {
  search;
  ubicaciones;
  ready;
  resultadoUbicaciones;
  ubicacion;
  constructor(public navCtrl: NavController, public proveedor: StProvider, public alertCtrl: AlertController,
    public loadingCtrl: LoadingController, public viewCtrl : ViewController, public navParams: NavParams) {
    this.search = '';
    
    this.ready = false;
  }

  ionViewDidLoad() {
    this.ubicaciones = this.navParams.get('ubicaciones');
    console.log(this.ubicaciones);
    // this.getUbicaciones();
  }

  getUbicaciones(){
    this.resultadoUbicaciones = this.ubicaciones.filter(objeto => objeto.descripcion.toLowerCase().includes(this.search.toLowerCase()));
    this.ready = true;
  }

  // getUbicaciones() {
  //   let loading = this.loadingCtrl.create({
  //     content: 'Cargando...'
  //   })
  //   loading.present();
  //   this.proveedor.getUbicaciones()
  //     .subscribe((response: any) => {
  //       this.Ubicaciones = response.data;
  //       loading.dismiss();
  //       this.ready = true 
  //     },
  //     error => {
  //       loading.dismiss();  
  //       const alert = this.alertCtrl.create({
  //         title: 'Error',
  //         subTitle: 'Ocurrio un error',
  //         buttons: ['OK']
  //       });
  //       alert.present();
  //     })
  // }

  setUbicacion(ubicacion) {
    let data = ubicacion;
    this.viewCtrl.dismiss(data);
  }

  eventHandler(event){
    // debugger;
    // const search = this.search + String.fromCharCode(event.keyCode);
    if(event.keyCode == '13'){
    }
    this.getUbicaciones();
    this.search.slice(0, -1);
  }

  init() {

  }

  login() {
  }

}
