import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { TipoDocumentoPage } from '../tipoDocumento/tipoDocumento';
import { AlertController, LoadingController } from 'ionic-angular';
import { ViewController, NavParams } from 'ionic-angular';


@Component({
  selector: 'page-documentos',
  templateUrl: 'documentos.html'
})
export class DocumentosPage {
  search;
  documentos;
  ready;
  documento;
  constructor(public navCtrl: NavController, public proveedor: StProvider, public alertCtrl: AlertController,
    public loadingCtrl: LoadingController, public viewCtrl : ViewController, public navParams: NavParams) {
    this.search = '';
    this.ready = false;
  }

  ionViewDidLoad() {
    this.documento = this.navParams.get('documento');
    console.log(this.documento);
    this.getDocumentos();
  }

  

  getDocumentos() {
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getDocumentos(this.documento)
      .subscribe((response: any) => {
        this.documentos = response.documentos;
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
      }
    )
  }

  getDocumentosDetalles() {
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getDocumentosDetalles(this.documento)
      .subscribe((response: any) => {
        this.documentos = response.documentos;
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
      }
    )
  }

  setCliente(client) {
    let data = client;
    this.viewCtrl.dismiss(data);
  }

  init() {

  }

  login() {
  }

}
