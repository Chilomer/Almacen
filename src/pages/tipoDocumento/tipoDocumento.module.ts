import { NgModule } from '@angular/core';
import { IonicPageModule } from 'ionic-angular';
import { TipoDocumentoPage } from './tipoDocumento';

@NgModule({
  declarations: [
    TipoDocumentoPage,
  ],
  imports: [
    IonicPageModule.forChild(TipoDocumentoPage),
  ],
})
export class DoctoPageModule {}
