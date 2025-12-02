import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule } from '@angular/core';
import { IonicApp, IonicErrorHandler, IonicModule } from 'ionic-angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

import { HttpClientModule } from '@angular/common/http';
import { HTTP } from '@ionic-native/http/ngx';
import { ScreenOrientation } from '@ionic-native/screen-orientation/ngx';
import { Printer } from '@ionic-native/printer/ngx';
import { BluetoothSerial } from '@ionic-native/bluetooth-serial/ngx';
import { Base64 } from '@ionic-native/base64/ngx';
// import { SMS } from '@ionic-native/sms/ngx';
import { AndroidPermissions } from '@ionic-native/android-permissions/ngx';
import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';

import { MyApp } from './app.component';
import { HomePage } from '../pages/home/home';
import { InitPage } from '../pages/init/init';
import { TipoDocumentoPage } from '../pages/tipoDocumento/tipoDocumento';
import { TipoDocumentoSalidaPage } from '../pages/tipoDocumentoSalida/tipoDocumentoSalida';
import { ArticulosPage } from '../pages/articulos/articulos';
import { ArticulosSalidaPage } from '../pages/articulosSalida/articulosSalida';
import { EntradaPage } from '../pages/consulta/entrada';
import { SalidaPage } from '../pages/salida/salida';
import { DocinventarioPage } from '../pages/docInventario/docinventario';
import { InventarioPage } from '../pages/inventario/inventario';
import { InventarioFormPage } from '../pages/inventarioForm/inventarioForm';
import { MenuPage } from '../pages/menu/menu';
import { DocumentosPage } from '../pages/documentos/documentos';
import { UbicacionesPage } from '../pages/ubicaciones/ubicaciones';
import { StProvider } from '../providers/st/st';
import { GlobalVars } from '../providers/st/globalVariables';
import { PrintProvider } from '../providers/print/print';
import { PrinterService } from '../providers/print/print2';
// import { NgxXml2jsonService } from 'ngx-xml2json';
// import { Device } from '@ionic-native/device';

@NgModule({
  declarations: [
    MyApp,
    HomePage,
    InitPage,
    TipoDocumentoPage,
    TipoDocumentoSalidaPage,
    SalidaPage,
    ArticulosPage,
    MenuPage,
    EntradaPage,
    DocumentosPage,
    ArticulosSalidaPage,
    DocinventarioPage,
    InventarioPage,
    InventarioFormPage,
    UbicacionesPage

  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(MyApp),
    HttpClientModule
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    HomePage,
    InitPage,
    TipoDocumentoPage,
    TipoDocumentoSalidaPage,
    ArticulosPage,
    SalidaPage,
    MenuPage,
    EntradaPage,
    DocumentosPage,
    ArticulosSalidaPage,
    DocinventarioPage,
    InventarioPage,
    InventarioFormPage,
    UbicacionesPage
  ],
  providers: [
    StatusBar,
    {provide: ErrorHandler, useClass: IonicErrorHandler},
    SplashScreen,
    StProvider,
    ScreenOrientation,
    Printer,
    BluetoothSerial,
    PrintProvider,
    PrinterService,
    Base64,
    GlobalVars,
    AndroidPermissions,
    HTTP,
    BarcodeScanner
    // Device
    // NgxXml2jsonService
  ]
})
export class AppModule {}
