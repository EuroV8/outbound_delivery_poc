sap.ui.define([
	"sap/ui/core/mvc/Controller"
], function(
	Controller
) {
	"use strict";

	return Controller.extend("ui5.livraisons.controller.CodeGen", {
		generateCode(){
			//TODO: put oData communication here to generate and fetch the new number
			var handlingUnitNumber = "33213138";
			const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("itemList", {huNumber : handlingUnitNumber});
		},
		onGoBack(){
			const oRouter = this.getOwnerComponent().getRouter();
            oRouter.navTo("startPackingLaunchpad");
		}
	});
});