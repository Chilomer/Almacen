import { Component } from '@angular/core';
import { NavController, LoadingController, AlertController, ModalController, NavParams } from 'ionic-angular';


import { StProvider } from '../../providers/st/st';
import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx';
import {PrinterService} from '../../providers/print/print2';
// import {PrinterListModalPage} from '../printer-list-modal/printer-list-modal';
import { elementAt } from 'rxjs/operator/elementAt';
import { GlobalVars } from '../../providers/st/globalVariables';
// import { SMS } from '@ionic-native/sms/ngx';
import { AndroidPermissions } from '@ionic-native/android-permissions/ngx';
import { ArticulosPage } from '../articulos/articulos';
import { MenuPage } from '../menu/menu';

/**
 * Generated class for the DoctoPage page.
 *
 * See https://ionicframework.com/docs/components/#navigation for more info on
 * Ionic pages and navigation.
 */

@Component({
  selector: 'page-entrada',
  templateUrl: 'entrada.html'
})
export class EntradaPage {

  ready;
  total;
  page;
  meta;
  selectedPrinter:any=[];
  printerSelected;
  detalles:any=[];
  ticket:any={};
  index:any=0;
  empresa:any={};
  documentos:any=[];
  sucursal;
  tipoDocto;
  constructor(public navCtrl: NavController, public navParams: NavParams, public proveedor: StProvider, public loadingCtrl: LoadingController,
    public alertCtrl: AlertController, public modalCtrl: ModalController, private print: PrinterService, 
    public global: GlobalVars,  private androidPermissions: AndroidPermissions) {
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

  // doInfinite(infiniteScroll) {
  //   if(this.meta.last_page){
  //     if(this.page < this.meta.last_page){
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
    let modal = this.modalCtrl.create(ArticulosPage, { articulo: articulo });
    modal.onDidDismiss(data => {
      const index = this.detalles.findIndex(item => item.idinterno === data.idinterno);
      this.detalles.splice(index, 1, articulo);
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
    this.detalles.forEach(element => {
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
    
    const data = {
      documentos: this.documentos.doctos,
      detalles: this.detalles
    }
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.postUbicaciones(data)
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
    this.proveedor.getDocumentosDetalles(this.documentos)
      .subscribe((response: any) => {
        console.log(response);
        this.detalles = response.data;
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
