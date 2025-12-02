import { Component,ViewChild } from '@angular/core';
import { NavController, LoadingController, AlertController, ModalController, NavParams } from 'ionic-angular';


import { StProvider } from '../../providers/st/st';
import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx';
import {PrinterService} from '../../providers/print/print2';
// import {PrinterListModalPage} from '../printer-list-modal/printer-list-modal';
import { elementAt } from 'rxjs/operator/elementAt';
import { GlobalVars } from '../../providers/st/globalVariables';
// import { SMS } from '@ionic-native/sms/ngx';
import { AndroidPermissions } from '@ionic-native/android-permissions/ngx';
import { ArticulosSalidaPage } from '../articulosSalida/articulosSalida';
import { MenuPage } from '../menu/menu';
import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';

/**
 * Generated class for the DoctoPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-salida',
  templateUrl: 'salida.html'
})
export class SalidaPage {

  ready;
  total;
  page;
  meta;
  selectedPrinter:any=[];
  printerSelected;
  detalles:any=[];
  ticket:any={};
  index:any=0;
  scanAutomatico;
  scanning;
  ubicacion;
  empresa:any={};
  detallesAgrupado:any=[];
  articulo;
  documentos:any=[];
  sucursal;
  tipoDocto;
  @ViewChild('searchInput') sInput;
  @ViewChild('searchInput2') sInput2;
  constructor(public navCtrl: NavController, public navParams: NavParams, public proveedor: StProvider, public loadingCtrl: LoadingController,
    public alertCtrl: AlertController, public modalCtrl: ModalController, private print: PrinterService, 
    public global: GlobalVars,private barcodeScanner: BarcodeScanner,  private androidPermissions: AndroidPermissions) {
    this.ready = false;
    this.page = 0;
    debugger
    this.documentos = navParams.get('documentos');
    this.meta = {}
  }

  ionViewDidLoad() {
    debugger
    this.printerSelected = this.global.getMyGlobalVar('printer');
    this.sucursal = this.global.getMyGlobalVar('sucursal')

  }

  ionViewDidEnter() {
    debugger
    this.tipoDocto = this.global.getMyGlobalVar('tipoDocto');
    this.getDocumentosDetalles();
  }

  hasImage(foto) {
    if(foto !== null) {
      if (foto.trim() !== ''){
        return true;
      }
    }
    return false;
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

        // this.addArticulo();
      }
     }).catch(err => {
         console.log('Error', err);
     });
  }

  scanUbicacion(){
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
        this.ubicacion = barcodeData.text;
        this.setUbicacion();
        // this.addArticulo();
      }
     }).catch(err => {
         console.log('Error', err);
     });
  }

  setUbicacion(){
    
  }

  // doInfinite(infiniteScroll) {
  //   if(this.meta.last_page){
  //     if(this.page < this.meta.last_page){q1
  //       this.getArticulos();
  //     }
  //   }
  //   infiniteScroll.complete();
  // }



  hasDetalles(){
    return this.ticket.detalles.length > 0;
  }

  toMoney(n){
    if (n) {
      n= n.toString();
      return `$ ${n.toFixed(2).replace(/(\d)(?=(\d{3})+\.)/g, '$1,')}`;
    }
    return '';
  };

  asignar(articulo){
    console.log('asignar');
    console.log(this.detalles);
    console.log(this.detallesAgrupado);
    let modal = this.modalCtrl.create(ArticulosSalidaPage, { articulo: articulo });
    modal.onDidDismiss(data => {
      const index = this.detallesAgrupado.findIndex(item => item.idarticulo === data.idarticulo);
      this.detallesAgrupado.splice(index, 1, articulo);
    });
    modal.present();
  };

  getAsignados(articulo){
    let cantidad = 0;
    if (articulo.ubicacionesEx){
      articulo.ubicacionesEx.forEach(element => {
        cantidad += parseInt(element.cantidad);
      });
    }
    return cantidad;
  }

  finalizar(){
    let completados = true;
    this.detallesAgrupado.forEach(element => {
      if(parseInt(element.cantidad) != this.getAsignados(element)){
        completados = false;
      }
    });
    if(completados){
      this.terminar();
    }else{
      const alert = this.alertCtrl.create({
        title: 'Alerta',
        subTitle: 'No se han asignado todos los articulos, ¿desea continuar?',
        buttons: [{
          text: 'No'
        },
        {
          text:'Si',
          handler: data => {
            this.terminar();
          }
        }]
      });
      alert.present();

    }
  }

  terminar(){
    this.reorderArticulos();
    console.log('terminar');
    console.log(this.detalles)
    
    const data = {
      documentos: this.documentos,
      detalles: this.detalles
    }
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.postUbicacionesSalida(data)
      .subscribe((response: any) => {
        loading.dismiss(); 
        this.navCtrl.push(MenuPage);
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
    this.proveedor.getDocumentosDetallesByLote(this.documentos)
      .subscribe((response: any) => {
        console.log(response);
        this.detalles = response.data;
        this.groupArticulos();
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

  groupArticulos(){
    this.detalles.forEach(element => {
      this.checkifExist(element);
    });
    console.log('grouparticulos');
    console.log(this.detalles);
    console.log(this.detallesAgrupado);
  }

  reorderArticulos(){
    console.log('reorderarticulos');
    console.log(this.detalles);
    console.log(this.detallesAgrupado);
    var self = this;
    this.detalles.map(element => {
      console.log('reorderarticulosmap');
    console.log(this.detalles);
    console.log(this.detallesAgrupado);
      let porAsignar = element.cantidad;
      // element.ubicacionesEx = [];
      let indice = self.detallesAgrupado.findIndex(objeto => objeto.idarticulo === element.idarticulo);
      self.detallesAgrupado[indice].ubicacionesEx.map(el=>{
        if(porAsignar >= el.porAsignar && el.porAsignar > 0){
          element.ubicacionesEx.push(el);
          porAsignar = parseInt(porAsignar) - parseInt(el.porAsignar);
          el.porAsignar = 0;
        } else if(porAsignar < el.porAsignar){
          let ubi = {
            ubicacion: el.idUbicacion_cat,
            descripcion: el.descripcion,
            cantidad: el.porAsignar,
            almacen: el.almacen
          }
          el.porAsignar = parseInt(el.porAsignar) - parseInt(porAsignar);
          porAsignar = 0;
          element.ubicacionesEx.push(ubi);
        }
        if(porAsignar === 0){
          return;
        }
      })
    });
  }

  checkifExist(element){
    
    let indice = this.detallesAgrupado.findIndex(objeto => objeto.idarticulo === element.idarticulo);
    if(indice == -1){
      element.cantidad = parseInt(element.cantidad);
      element.ubicacionesEx = element.ubicacionesEx ? element.ubicacionesEx : [];
      this.detallesAgrupado.push(element);
      this.detallesAgrupado
      
    } else {
      this.detallesAgrupado[indice].cantidad += parseInt(element.cantidad);
    }
    console.log('chkifexist');
    console.log(this.detalles);
    console.log(this.detallesAgrupado);
  }

  goRoot(){
    this.navCtrl.popToRoot();
  }
  
  precio(articulo){
    let precio = 0;
    const ieps = articulo.p_ieps ? ( parseFloat(articulo.p_ieps) / 100) + 1 : 1;
    const iva = articulo.p_iva ? ( parseFloat(articulo.p_iva) / 100) + 1 : 1;  
    precio = (parseFloat(articulo.precio)) * (ieps) * (iva);
    return precio.toFixed(2);
  }

  //PRINT

  // connectDevice(){
	// 	this.print.connect(this.printerSelected).then(result => {
	// 		this.printTicket();
	// 	}).catch(err => {
	// 		this.openBluetoothLists();
	// 	});
  // }
  
  printTicket(){
    var self = this;
		var image = new Image();
		image.src = 'assets/imgs/reyBotanero.png';
		try{
		image.onload = function() {
			var canvas = document.createElement('canvas');
			canvas.height = 140;
			canvas.width = 360;
			var context = canvas.getContext('2d');
			context.drawImage(image, 0, 0);
			var imageData = canvas.toDataURL('image/png').replace(/^data:image\/(png|jpg|jpeg);base64,/, "");
			self.print.printImage(imageData, 360, 140, 1).then((result) => {
				var text = '{center}{h}' + self.empresa.nombre.trim() +'{/h}{br}' + self.empresa.RFC.trim() +'{br}' + self.empresa.direccion.trim() + ' ' + self.empresa.num_ext.trim();
        text+= '{br}' +  self.empresa.colonia.trim() +' {br} ' + self.empresa.poblacion.trim() + ', ' + self.empresa.entfed.trim() + '{br} ' + self.empresa.cp.trim() + '{br}{br}{br}{br}'
        text += '--------------------------------{br}'
        self.ticket.detalles.forEach(el => {
          text += '{left}' + el.descripcion.trim() + '{br}'
          text += 'cantidad: ' + el.cantidad  
          text += '            {right}$' + el.precioTotal + '{br}{br}'
        })


			
				text += '--------------------------------'
				text += '{br}{br}{br}{br}'
				text += '{right}{b}Total: $' + self.ticket.total +'{/b}{br}'
				text += '{right}Pagado: $' + self.ticket.SumaPagos +'{br}'
				text += '{right}Cambio: $' + self.ticket.CambioCliente + '{br}'
				text += '{br}{br}{br}{center}Gracias por su preferencia'
        text += '{br}{br}{br}{br}{br}'
        text += '{right}{i}SuperTicket.mx{/i}{br}{br}{br}{br}{br}'

				self.printText(text);
				// alert(JSON.stringify(result));
			}).catch(err => {
				alert(JSON.stringify(err));
			});	
		};
		} catch (err){
			alert(err);
		}
  }

  printText(text, charset = 'ISO-8859-1'){
		this.print.printText( text, charset).then(result => {
			alert(JSON.stringify(result));
		}).catch(err => {
			alert(JSON.stringify(err));
		});
  }

  // openBluetoothLists() {
  //   this.print.listBluetoothDevices().then(result => {
	// 		let modal = this.modalCtrl.create(PrinterListModalPage, { data: result });
  //       modal.onDidDismiss(data => {
  //       if (data) {
  //         this.printerSelected = data.address;
  //         this.global.setMyGlobalVar('printer', this.printerSelected);
  //         this.connectDevice();
  //       } else {
          
  //       }
  //     });
  //     modal.present();
	// 	}).catch(err => {
	// 		console.log("ERROR",err);
	// 		let mno=this.alertCtrl.create({
	// 		title:"ERROR "+err,
	// 		buttons:['Dismiss']
	// 		});
	// 		mno.present();
  //   });
    

    
  // }

}
