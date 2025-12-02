import { Component } from '@angular/core';
import { NavController, LoadingController, AlertController, ModalController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { ArticulosPage } from '../articulos/articulos';
import { GlobalVars } from '../../providers/st/globalVariables';
import { EntradaPage } from '../consulta/entrada';
import { DocumentosPage } from '../documentos/documentos';

@Component({
  selector: 'page-tipo-documento',
  templateUrl: 'TipoDocumento.html'
})
export class TipoDocumentoPage {
  tiposDocumento:any=[];
  tipoDocumento:any='';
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
  }

  ionViewDidLoad() {
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getTiposDocumento()
      .subscribe((response: any) => {
        this.tiposDocumento = response.data;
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

  getDocumentos(){
    debugger
    if(this.tipoDocumento !== ''){
      this.global.setMyGlobalVar('tipoDocto', this.tipoDocumento);
      let loading = this.loadingCtrl.create({
        content: 'Cargando...'
      })
      loading.present();
      this.proveedor.getDocumentosCompra(this.tipoDocumento)
        .subscribe((response: any) => {
          this.documentos = response.documentos;
          loading.dismiss();
          this.documentosReady = true 
          this.goDocumentos();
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
  }

  goDocumentos(){
    let alert = this.alertCtrl.create();
    alert.setTitle('Selecciona los documentos');

    this.documentos.forEach(element => {
      alert.addInput({
        type: 'checkbox',
        label: element.FOLIO +' - ' + element.fecha,
        value: element.idinterno,
        checked: false
      });
    });

    alert.addButton('Cancel');
    alert.addButton({
      text: 'Ok',
      handler: data => {
        console.log('Checkbox data:', data);
        this.selectedDoctos = {
          doctos: data
        };
        this.navCtrl.push(EntradaPage, {documentos:this.selectedDoctos});
      }
    });
    alert.present();
  
  }

  getDocumentosDetalles() {
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getDocumentosDetalles(this.selectedDoctos)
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
    if(this.tipoDocumento === ''){
      const alert = this.alertCtrl.create({
        title: 'Atención',
        subTitle: 'Debe Seleccionar un tipo de documento',
        buttons: ['OK']
      });
      alert.present();
      return;
    }
    this.global.setMyGlobalVar('tipoDocto', this.tipoDocumento);
    var documentos = this.selectedDoctos
    debugger
    this.navCtrl.push(EntradaPage, {documentos});
  }

  presentModal() {
    const modal = this.modalCtrl.create(ArticulosPage);
    modal.present();
  }

}
