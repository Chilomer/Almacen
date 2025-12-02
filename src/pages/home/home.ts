import { Component,ViewChild } from '@angular/core';
import { NavController } from 'ionic-angular';
import { StProvider } from '../../providers/st/st';
import { GlobalVars } from '../../providers/st/globalVariables';
import { MenuPage } from '../menu/menu';
import { AlertController, LoadingController } from 'ionic-angular';
// import { Uid } from '@ionic-native/uid/ngx';
// import { AndroidPermissions } from '@ionic-native/android-permissions/ngx';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {
  user;
  password;
  usuario;
  articulos;
  ready;
  @ViewChild('usuarioInput') usuarioInput;
  constructor(public navCtrl: NavController, public proveedor: StProvider, public alertCtrl: AlertController,
    public loadingCtrl: LoadingController, public global: GlobalVars) {
      this.ready=false;
      
  }
  
  ionViewDidLoad() {
    console.log(this.global.getMyGlobalVar('page'));
    this.global.setMyGlobalVar('page', 'home');
    console.log(this.global.getMyGlobalVar('page'));
    setTimeout(() => {
      this.ready = true;
    this.usuarioInput.setFocus();
    }, 10000);
  }

  ionViewDidEnter(){
    // this.usuarioInput.setFocus();
  }

  login() {
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.login({user: this.user, password: this.password})
      .subscribe((response: any) => {
        this.usuario = response;
        this.global.setMyGlobalVar('usuario', response.usuario);
        this.global.setMyGlobalVar('almacen', response.almacen);
        this.global.setMyGlobalVar('almacenes', response.almacenes);
        this.global.setMyGlobalVar('sucursal', response.sucursal);
        // this.getArticuloServicioTA();
        this.navCtrl.setRoot(MenuPage);

        loading.dismiss();
      },
      (error) => {
        loading.dismiss();
        const alert = this.alertCtrl.create({
          title: 'Error',
          subTitle: 'El Usuario o Contraseña es incorrecto',
          buttons: ['OK']
        });
        alert.present();
      }
    )
  }

  getArticuloServicioTA(){
    let loading = this.loadingCtrl.create({
      content: 'Cargando...'
    })
    loading.present();
    this.proveedor.getArticuloTaeServ()
      .subscribe((response: any) => {
        this.articulos = response;
        this.global.setMyGlobalVar('tae', this.articulos.tae)
        this.global.setMyGlobalVar('servicio', this.articulos.servicio)
        this.global.setMyGlobalVar('comision', this.articulos.comision)
        loading.dismiss();
        this.navCtrl.setRoot(MenuPage);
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
