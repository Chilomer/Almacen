import { Component, ViewChild } from '@angular/core';
import { NavController, ModalController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { UbicacionesPage } from '../ubicaciones/ubicaciones';
import { InventarioFormPage } from '../inventarioForm/inventarioForm';
import { AlertController, LoadingController } from 'ionic-angular';
import { ViewController, NavParams } from 'ionic-angular';
import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';


@Component({
  selector: 'page-inventario',
  templateUrl: 'inventario.html'
})
export class InventarioPage {
  search;
  ubicaciones;
  ubicacion;
  cantidad;
  ready;
  articulo;
  documento;
  inventario;
  scanAutomatico;
  scanning;
  inventarios;
  ubicacionesInv;
  ubicacionesAgrupado;
  folio;
  see;
  @ViewChild('searchInput') sInput;
  @ViewChild('searchInput2') sInput2;
  
  constructor(public navCtrl: NavController, public proveedor: StProvider, public alertCtrl: AlertController,
    public loadingCtrl: LoadingController,public modalCtrl: ModalController, public viewCtrl : ViewController,
    private barcodeScanner: BarcodeScanner, public navParams: NavParams) {
      debugger
    this.search = '';
    this.ready = false;
    this.cantidad = 0;
    this.inventario = {};
    this.see = false;
    this.scanAutomatico = false;
    this.scanning = false;
    this.inventarios = [];
    this.ubicacionesInv = [];
    
    this.folio = this.navParams.get('documento');
    
    this.getDocto();
    this.getUbicaciones();
    
  }

  ionViewDidLoad() {
    this.articulo = this.navParams.get('articulo');
    
  }

  changeSee(){
    this.see = !this.see;
  }

  agregar(){
    this.inventario.ubicacion = this.ubicacion.idinterno;
    this.inventarios.push(this.inventario);
    this.inventario = {
      ubicacion: this.ubicacion.idinterno,
      articulo: '',
      cantidad: 0,
    }
  }

  agruparUbicacion(){
    // Grouping the objects by "ubicacion"
    this.ubicacionesInv.map(el=>{
      el.clave_ubicacion = el.clave_ubicacion.trim();
    })
    this.ubicacionesAgrupado = this.ubicacionesInv.reduce((acc, obj) => {
      let existing = acc.find(item => item.ubicacion === obj.clave_ubicacion);
      if (existing) {
        existing.inventario.push(obj);
      } else {
        acc.push({
          ubicacion: obj.clave_ubicacion,
          inventario: [obj]
        });
      }
      return acc;
    }, []);
    console.log(this.ubicacionesAgrupado);
  }

  eventHandler(keyCode){
    if(keyCode == '13'){
      this.addArticulo();
    }
  }

  scan(){
    this.scanning = true;
    const options = {
      preferFrontCamera : false, // iOS and Android
      showFlipCameraButton : true, // iOS and Android
      showTorchButton : true, // iOS and Android
      torchOn: false, // Android, launch with the torch switched on (if available)
      saveHistory: true, // Android, save scan history (default false)
      prompt : "Coloca el codigo de barras adentro del cuadro de escaneo", // Android
      resultDisplayDuration: 200, // Android, display scanned text for X ms. 0 suppresses it entirely, default 1500
      // formats : "QR_CODE,PDF_417", // default: all but PDF_417 and RSS_EXPANDED
      orientation : "portrait", // Android only (portrait|landscape), default unset so it rotates with the device
      disableAnimations : true, // iOS
      disableSuccessBeep: false // iOS and Android
    }
    this.barcodeScanner.scan(options).then(barcodeData => {
      // alert(JSON.stringify(barcodeData));
      if(barcodeData.cancelled == true){
        return false;
      } else {
        this.scanning = false;
        this.articulo = barcodeData.text;
        this.addArticulo();
      }
     }).catch(err => {
         console.log('Error', err);
     });
  }
  
  addArticulo(){
    if(this.articulo.length > 50){
      this.articulo = '';
      const alert = this.alertCtrl.create({
        title: 'Error',
        subTitle: 'El ISBN o clave no puede ser mayor a 50 digitos',
        buttons: ['OK']
      });
      alert.present();
    } else{
      if(this.articulo !== ''){
        let alert = this.alertCtrl.create({
          title: 'Cantidad',
          inputs: [
            {
              name: 'cantidad',
              placeholder: 'Cantidad',
              type: 'number',
              value: ''
            },
          ],
          buttons: [
            {
              text: 'Agregar',
              handler: data => {
                const articulo = {
                  ubicacion: this.ubicacion.descripcion,
                  idubicacion: this.ubicacion.idinterno,
                  articulo: this.articulo,
                  cantidad: data.cantidad
                };
                this.articulo = '';
                this.inventarios.push(articulo);
                setTimeout(() => {
                  if(this.scanAutomatico){
                    this.scan();
                  }else{
                    this.sInput.setFocus();
                    this.scanning = false;
                  }
                }, 1000);
              }
            }
          ] 
        });
        
        alert.present();
      }
    }
  }

  delete(index){
    
    this.inventarios.splice(index, 1);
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

  getDocto() {
    debugger
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getDocumentoFolio(this.folio)
      .subscribe((response: any) => {
        loading.dismiss();
        this.documento = response.documento;
        this.ubicacionesInv = response.ubicaciones;
        this.agruparUbicacion();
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
    debugger
    
    let modal = this.modalCtrl.create(UbicacionesPage, { ubicaciones: this.ubicaciones });
    modal.onDidDismiss(data => {
      this.ubicacion= data;
      let modal = this.modalCtrl.create(InventarioFormPage, { ubicacion:data, documento: this.documento });
        modal.onDidDismiss(data => {
          this.getDocto();
        });
        modal.present();
      // this.navCtrl.push(InventarioFormPage, {ubicacion:data, documento: this.documento});
    });
    modal.present();
  };

  

  asignar() {
    this.viewCtrl.dismiss(this.articulo);
  }

  init() {

  }

  login() {
  }

}
