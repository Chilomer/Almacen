import { Component } from '@angular/core';
import { NavController, LoadingController, AlertController, ModalController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { ArticulosPage } from '../articulos/articulos';
import { GlobalVars } from '../../providers/st/globalVariables';
import { SalidaPage } from '../salida/salida';
import { InventarioPage } from '../inventario/inventario';
import { DocumentosPage } from '../documentos/documentos';

@Component({
  selector: 'page-docinventario',
  templateUrl: 'docinventario.html'
})
export class DocinventarioPage {
  almacenes:any=[];
  almacen:any='';
  documentos:any=[];
  selectedDoctos:any=[];
  ready;
  documento;
  documentosReady;
  articulosVenta;
  constructor(public navCtrl: NavController, public proveedor: StProvider, public loadingCtrl: LoadingController,
    public alertCtrl: AlertController, public modalCtrl: ModalController, public global: GlobalVars) {
      this.ready = 'false';
      this.documentosReady='false';
      this.articulosVenta = [];
      // this.almacenes = this.global.getMyGlobalVar('almacenes')
  }

  ionViewDidLoad() {
    this.getDocumentos()
  }

  

  goInventario(){
    this.navCtrl.push(InventarioPage, {documento:this.documento});
  }

  getDocumentos(){
      this.global.setMyGlobalVar('tipoDocto', 'FISICO');
      let loading = this.loadingCtrl.create({
        content: 'Cargando...'
      })
      loading.present();
      this.proveedor.getDocumentos('FISICO')
        .subscribe((response: any) => {
          this.documentos = response.documentos;
          loading.dismiss();
          this.documentosReady = true 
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



  

  // goDocumento() {
  //   if(this.documento === ''){
  //     const alert = this.alertCtrl.create({
  //       title: 'Atención',
  //       subTitle: 'Debe Seleccionar un tipo de documento',
  //       buttons: ['OK']
  //     });
  //     alert.present();
  //     return;
  //   }
  //   this.global.setMyGlobalVar('tipoDocto', this.almacen);
  //   var documentos = this.selectedDoctos
  //   debugger
  //   this.navCtrl.push(SalidaPage, {documentos});
  // }

  presentModal() {
    const modal = this.modalCtrl.create(ArticulosPage);
    modal.present();
  }

}
