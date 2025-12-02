import { Component } from '@angular/core';
import { NavController, LoadingController, AlertController, ModalController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { ArticulosPage } from '../articulos/articulos';
import { GlobalVars } from '../../providers/st/globalVariables';
import { SalidaPage } from '../salida/salida';
import { InventarioPage } from '../inventario/inventario';
import { DocumentosPage } from '../documentos/documentos';

@Component({
  selector: 'page-almacen',
  templateUrl: 'almacen.html'
})
export class AlmacenPage {
  almacenes:any=[];
  almacen:any='';
  documentos:any=[];
  selectedDoctos:any=[];
  ready;
  documentosReady;
  articulosVenta;
  constructor(public navCtrl: NavController, public proveedor: StProvider, public loadingCtrl: LoadingController,
    public alertCtrl: AlertController, public modalCtrl: ModalController, public global: GlobalVars) {
      this.ready = 'false';
      this.documentosReady='false';
      this.articulosVenta = [];
      this.almacenes = this.global.getMyGlobalVar('almacenes')
  }

  ionViewDidLoad() {
  }

  

  goInventario(){
    this.navCtrl.push(InventarioPage, {documentos:this.selectedDoctos});
  }

  getDocumentosDetalles() {
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getDocumentosDetallesByLote(this.selectedDoctos)
      .subscribe((response: any) => {
        console.log(response);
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



  login() {
    let modal = this.modalCtrl.create(ArticulosPage, { articulosVenta: this.articulosVenta });
    modal.onDidDismiss(data => {
      data.articulosVenta.forEach((el) => {
        this.articulosVenta.push(el);
      })
    });
    modal.present();
  }

  goDocumento() {
    if(this.almacen === ''){
      const alert = this.alertCtrl.create({
        title: 'Atención',
        subTitle: 'Debe Seleccionar un tipo de documento',
        buttons: ['OK']
      });
      alert.present();
      return;
    }
    this.global.setMyGlobalVar('tipoDocto', this.almacen);
    var documentos = this.selectedDoctos
    debugger
    this.navCtrl.push(SalidaPage, {documentos});
  }

  presentModal() {
    const modal = this.modalCtrl.create(ArticulosPage);
    modal.present();
  }

}
