import { Component } from '@angular/core';
import { NavController, ModalController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { UbicacionesPage } from '../ubicaciones/ubicaciones';
import { TipoDocumentoPage } from '../tipoDocumento/tipoDocumento';
import { AlertController, LoadingController } from 'ionic-angular';
import { ViewController, NavParams } from 'ionic-angular';


@Component({
  selector: 'page-articulos',
  templateUrl: 'articulos.html'
})
export class ArticulosPage {
  search;
  ubicaciones;
  ubicacion;
  cantidad;
  ready;
  articulo;
  asignados;
  porAsignar;
  constructor(public navCtrl: NavController, public proveedor: StProvider, public alertCtrl: AlertController,
    public loadingCtrl: LoadingController,public modalCtrl: ModalController, public viewCtrl : ViewController, public navParams: NavParams) {
    this.search = '';
    this.ready = false;
    this.cantidad = 0;
    this.articulo = this.navParams.get('articulo');
    this.articulo.ubicacionesEx = this.articulo.ubicacionesEx ? this.articulo.ubicacionesEx : [];
    this.asignados = this.getAsignados();
    this.porAsignar = this.articulo.cantidad - this.asignados;
  }

  ionViewDidLoad() {
    this.articulo = this.navParams.get('articulo');
    console.log(this.articulo.articulo);
    this.getUbicaciones();
  }
  getAsignados(){
    let count = 0;
    this.articulo.ubicacionesEx.map(el => {
      count += parseInt(el.cantidad);
    })
    return count;
  }

  getUbicaciones() {
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getUbicaciones()
      .subscribe((response: any) => {
        this.ubicaciones = response.data;
        loading.dismiss();
        this.ready = true 
      },
      error => {
        loading.dismiss();  
        const alert = this.alertCtrl.create({
          title: 'Error',
          subTitle: 'Ocurrio un error',
          buttons: ['OK']
        });
        alert.present();
      })
  }
  
  openUbicaciones(){
    let modal = this.modalCtrl.create(UbicacionesPage, { ubicaciones: this.ubicaciones });
    modal.onDidDismiss(data => {
      this.ubicacion= data.idinterno;
    });
    modal.present();
  };

  agregar(){
    if(this.cantidad > this.porAsignar){
      const alert = this.alertCtrl.create({
        title: 'Error',
        subTitle: 'La cantidad ingresada es mayor a la cantidad por ingresar',
        buttons: ['OK']
      });
      alert.present();
    } else {
      let ubicacion = this.ubicaciones.find(ubicacion => ubicacion.idinterno === this.ubicacion);
      let ubicacionEx = {
        ubicacion: this.ubicacion,
        descripcion: ubicacion.descripcion,
        cantidad: this.cantidad,
        almacen: ubicacion.idAlmacen
      }
      this.articulo.ubicacionesEx.push(ubicacionEx);
      this.asignados = this.getAsignados();
      this.porAsignar= this.articulo.cantidad - this.asignados;
      this.cantidad = 0;
      this.ubicacion = '';

    }
  }

  asignar() {
    this.viewCtrl.dismiss(this.articulo);
  }

  init() {

  }

  login() {
  }

}
