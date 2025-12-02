import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TipoDocumentoSalidaPage } from './tipoDocumentoSalida';

@NgModule({
  declarations: [
    TipoDocumentoSalidaPage,
  ],
  imports: [
    IonicPageModule.forChild(TipoDocumentoSalidaPage),
  ],
})
export class DoctoPageModule {}
