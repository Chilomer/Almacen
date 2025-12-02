import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { GlobalVars } from '../../providers/st/globalVariables';
import { EntradaPage } from '../consulta/entrada';
import { TipoDocumentoPage } from '../tipoDocumento/tipoDocumento';
import { TipoDocumentoSalidaPage } from '../tipoDocumentoSalida/tipoDocumentoSalida';
import { AlertController, LoadingController } from 'ionic-angular';
import { AlmacenPage } from '../almacen/almacen';
import { DocinventarioPage } from '../docInventario/docinventario';

@Component({
  selector: 'page-menu',
  templateUrl: 'menu.html'
})
export class MenuPage {
  articulos:any={}
  constructor(public navCtrl: NavController, public proveedor: StProvider, public alertCtrl: AlertController,
    public loadingCtrl: LoadingController, public global: GlobalVars) {
    
  }
  
  ionViewDidLoad() {
    // this.navCtrl.setRoot(MenuPage);
  }
  goDocto(){
  }

  goConsulta(){
  }
  
  goInventario(){
    this.navCtrl.push(DocinventarioPage);
  }

  goDeposito(){
  }

  goCorte(){
  }

  goServicios(){
  }

  goTipoDocto(){
    this.navCtrl.push(TipoDocumentoPage);
  }

  goTipoDoctoSalida(){
    this.navCtrl.push(TipoDocumentoSalidaPage);
  }

  


}
