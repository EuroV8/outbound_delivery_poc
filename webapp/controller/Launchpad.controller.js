sap.ui.define([
    /* ------ Modules ------ */
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
 ], (Controller,
	MessageToast) => {
    "use strict";
 
    return Controller.extend("ui5.livraisons.controller.Launchpad", {
        on_NEW_NavToDeliveryPreparation(){
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("deliveries_n_tos");
        },
        onNavToPacking(){
            const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("packingLaunchpad");
        }
    });
 });