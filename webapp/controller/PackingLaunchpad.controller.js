sap.ui.define([
	"sap/ui/core/mvc/Controller",
], function(
	Controller
) {
	"use strict";

	return Controller.extend("ui5.livraisons.controller.PackingLaunchpad",{
		onInit(){
			const oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("packingLaunchpad").attachPatternMatched(this.onObjectMatched, this);
		},
		onObjectMatched(oEvent) {
            this._onPopState = this.onGoBack.bind(this);
    		window.addEventListener("popstate", this._onPopState);
        },
		onGoBack(){
			window.removeEventListener("popstate", this._onPopState);
			const oRouter = this.getOwnerComponent().getRouter();
			oRouter.navTo("launchpad", {});
		},
		onStartPacking(){
			window.removeEventListener("popstate", this._onPopState);
			const oRouter = this.getOwnerComponent().getRouter();
			oRouter.navTo("startPackingLaunchpad", {});
		},
		//TODO: implement logic for when you want to continue an existing packing operation
		onContinuePacking(){
			window.removeEventListener("popstate", this._onPopState);
		}
	});
});